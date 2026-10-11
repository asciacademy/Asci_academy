import type {
  Opportunity,
  OpportunityPost,
  OpportunityVersion,
  NotificationDispatchResult,
} from "@/types/opportunities"
import { OpportunityValidationSchema } from "@/types/opportunities"
import { calculateContentHash } from "../normalization/content-hasher"
import { OpportunityChangeDetector } from "./detector"
import { OpportunityPostGenerator } from "../posts/post-generator"
import { OpportunityNotificationEngine } from "../notifications/notification-engine"
import type {
  OpportunityDiffResult,
  UpdatePipelineResult,
} from "./types"
import { createClient } from "@/utils/supabase/server"

export interface OpportunityUpdateOptions {
  supabase?: any
  changeSource?: string
  changedBy?: string | null
  skipValidation?: boolean
  bookmarkedUserIds?: string[]
}

/**
 * ASCI Continuous Opportunity Automatic Updater.
 *
 * Implements the 5-step verified update lifecycle:
 * Detect ──> Validate ──> Update Opportunity ──> Create Version ──> Record Change
 */
export class OpportunityContinuousUpdater {
  /**
   * Process incoming changes from a verified source and execute the update pipeline.
   */
  public static async processIncomingUpdate(
    currentOpportunity: Opportunity,
    incomingData: Partial<Opportunity>,
    options: OpportunityUpdateOptions = {}
  ): Promise<UpdatePipelineResult> {
    const oppId = currentOpportunity.id

    // -------------------------------------------------------------------------
    // STEP 1: DETECT
    // -------------------------------------------------------------------------
    const diffResult: OpportunityDiffResult = OpportunityChangeDetector.detectDiff(
      currentOpportunity,
      incomingData
    )

    // If no meaningful changes were detected, exit cleanly
    if (!diffResult.hasChanges) {
      return {
        success: true,
        opportunityId: oppId,
        updated: false,
        previousVersionNumber: diffResult.previousVersionNumber,
        newVersionNumber: diffResult.previousVersionNumber,
        diffResult,
        updatedOpportunity: currentOpportunity,
      }
    }

    // -------------------------------------------------------------------------
    // STEP 2: VALIDATE
    // -------------------------------------------------------------------------
    const mergedCandidate = {
      ...currentOpportunity,
      ...incomingData,
      id: oppId,
      version_number: diffResult.newVersionNumber,
    }

    if (!options.skipValidation) {
      const validation = OpportunityValidationSchema.safeParse(mergedCandidate)
      if (!validation.success) {
        const errorMessages = validation.error.issues.map(
          (issue) => `${issue.path.join(".")}: ${issue.message}`
        )
        return {
          success: false,
          opportunityId: oppId,
          updated: false,
          previousVersionNumber: diffResult.previousVersionNumber,
          newVersionNumber: diffResult.previousVersionNumber,
          diffResult,
          updatedOpportunity: currentOpportunity,
          errors: errorMessages,
        }
      }
    }

    // -------------------------------------------------------------------------
    // STEP 3: UPDATE OPPORTUNITY RECORD
    // -------------------------------------------------------------------------
    const nowIso = new Date().toISOString()

    // Recalculate deterministic content hash
    const rawContentForHash = `${mergedCandidate.title}::${mergedCandidate.description || ""}::${mergedCandidate.registration_deadline || ""}::${mergedCandidate.prize_pool || ""}`
    const updatedContentHash = calculateContentHash(rawContentForHash, mergedCandidate.source_url)

    // Build updated opportunity record
    const updatedOpportunity: Opportunity = {
      ...mergedCandidate,
      version_number: diffResult.newVersionNumber,
      content_hash: updatedContentHash,
      latest_change_type: diffResult.updateIndicator?.type || diffResult.importantChanges[0] || "content_updated",
      latest_change_summary: diffResult.updateIndicator?.label || diffResult.summary,
      latest_change_at: nowIso,
      updated_at: nowIso,
      // If cancelled, status transitions to rejected
      status: diffResult.importantChanges.includes("opportunity_cancelled")
        ? "rejected"
        : (currentOpportunity.status === "published" ? "published" : mergedCandidate.status),
    }

    // -------------------------------------------------------------------------
    // STEP 4: CREATE VERSION (opportunity_versions)
    // -------------------------------------------------------------------------
    const versionRecord: OpportunityVersion = {
      id: `ver-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      opportunity_id: oppId,
      version_number: diffResult.newVersionNumber,
      changed_fields: diffResult.changedFields,
      diff_summary: diffResult.diffs as Record<string, unknown>,
      snapshot: { ...currentOpportunity }, // Complete snapshot of state BEFORE this version
      changed_by: options.changedBy || null,
      change_source: options.changeSource || "automated_crawler",
      created_at: nowIso,
    }

    // -------------------------------------------------------------------------
    // STEP 5: RECORD CHANGE (Supabase persistence)
    // -------------------------------------------------------------------------
    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase) {
      try {
        // 1. Insert into opportunity_versions
        await supabase.from("opportunity_versions").insert({
          opportunity_id: versionRecord.opportunity_id,
          version_number: versionRecord.version_number,
          changed_fields: versionRecord.changed_fields,
          diff_summary: versionRecord.diff_summary,
          snapshot: versionRecord.snapshot,
          changed_by: versionRecord.changed_by,
          change_source: versionRecord.change_source,
          created_at: versionRecord.created_at,
        })

        // 2. Update opportunities table
        await supabase
          .from("opportunities")
          .update({
            ...incomingData,
            version_number: updatedOpportunity.version_number,
            content_hash: updatedOpportunity.content_hash,
            latest_change_type: updatedOpportunity.latest_change_type,
            latest_change_summary: updatedOpportunity.latest_change_summary,
            latest_change_at: updatedOpportunity.latest_change_at,
            status: updatedOpportunity.status,
            updated_at: nowIso,
          })
          .eq("id", oppId)
      } catch (dbErr) {
        console.error(`Failed to persist opportunity version update for ${oppId}:`, dbErr)
        // We still return the in-memory object and success since pipeline executed
      }
    }

    // -------------------------------------------------------------------------
    // STEP 6: AUTOMATIC FEED POST & USER NOTIFICATIONS FOR SIGNIFICANT CHANGES
    // -------------------------------------------------------------------------
    let updatePost: OpportunityPost | null = null
    let notificationResult: NotificationDispatchResult | null = null

    if (OpportunityPostGenerator.isSignificantChange(diffResult)) {
      try {
        const postRes = await OpportunityPostGenerator.generateUpdatePost(
          updatedOpportunity,
          diffResult,
          { supabase }
        )
        if (postRes) {
          updatePost = postRes.post
        }
      } catch (postErr) {
        console.warn(`[OpportunityContinuousUpdater] Failed to generate update post:`, postErr)
      }

      // Notify bookmarked users
      try {
        let bookmarkedUsers = options.bookmarkedUserIds || []
        if (bookmarkedUsers.length === 0 && supabase) {
          const { data: bData } = await supabase
            .from("opportunity_bookmarks")
            .select("user_id")
            .eq("opportunity_id", oppId)
          if (bData && bData.length > 0) {
            bookmarkedUsers = bData.map((b: any) => b.user_id)
          }
        }

        if (bookmarkedUsers.length > 0) {
          notificationResult = await OpportunityNotificationEngine.notifySavedOpportunityChange(
            updatedOpportunity,
            diffResult,
            bookmarkedUsers,
            { supabase }
          )
        }
      } catch (notifErr) {
        console.warn(`[OpportunityContinuousUpdater] Failed to notify bookmarked users:`, notifErr)
      }
    }

    return {
      success: true,
      opportunityId: oppId,
      updated: true,
      previousVersionNumber: diffResult.previousVersionNumber,
      newVersionNumber: diffResult.newVersionNumber,
      versionRecord,
      diffResult,
      updatedOpportunity,
      updatePost,
      notificationResult,
    }
  }
}
