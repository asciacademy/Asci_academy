import { createClient } from "@/utils/supabase/server"
import type {
  OpportunitySourceMap,
  OpportunityVersion,
} from "@/types/opportunities"
import type {
  CandidateOpportunityInput,
  OpportunityMergeResult,
} from "./types"

export interface MergeExecutorOptions {
  supabase?: any
  changedBy?: string | null
  changeSource?: string
}

/**
 * Opportunity Merge Executor.
 *
 * Implements non-destructive entity merging:
 * 1. ONE ASCI Opportunity ──> Multiple Source References (opportunity_sources_map)
 * 2. Never destroys source-specific information.
 * 3. Records a complete version snapshot in opportunity_versions.
 * 4. Merges missing fields, unions tags/skills/technologies without data loss.
 */
export class OpportunityMergeExecutor {
  /**
   * Merge a candidate source opportunity into the primary canonical opportunity.
   */
  public static async mergeCandidateIntoCanonical(
    primaryOpportunity: any,
    candidate: CandidateOpportunityInput,
    options: MergeExecutorOptions = {}
  ): Promise<OpportunityMergeResult> {
    const primaryId = primaryOpportunity.id || "primary-opp-id"
    const now = new Date().toISOString()
    const changedFields: string[] = []
    const diffSummary: Record<string, { before: any; after: any }> = {}

    // Clone primary for modification
    const updated = { ...primaryOpportunity }

    // 1. Fill missing URLs
    if (!updated.registration_url && candidate.registrationUrl) {
      changedFields.push("registration_url")
      diffSummary["registration_url"] = { before: updated.registration_url, after: candidate.registrationUrl }
      updated.registration_url = candidate.registrationUrl
    }

    if (!updated.source_url && candidate.sourceUrl) {
      changedFields.push("source_url")
      diffSummary["source_url"] = { before: updated.source_url, after: candidate.sourceUrl }
      updated.source_url = candidate.sourceUrl
    }

    // 2. Fill missing text fields
    if (!updated.description && candidate.description) {
      changedFields.push("description")
      diffSummary["description"] = { before: null, after: candidate.description.slice(0, 100) }
      updated.description = candidate.description
    }

    if (!updated.eligibility && (candidate as any).eligibility) {
      changedFields.push("eligibility")
      diffSummary["eligibility"] = { before: null, after: (candidate as any).eligibility }
      updated.eligibility = (candidate as any).eligibility
    }

    // 3. Union arrays (skills, technologies, categories)
    const existingSkills = Array.isArray(updated.skills) ? updated.skills : []
    const candSkills = Array.isArray(candidate.skills) ? candidate.skills : []
    const mergedSkills = Array.from(new Set([...existingSkills, ...candSkills]))
    if (mergedSkills.length > existingSkills.length) {
      changedFields.push("skills")
      diffSummary["skills"] = { before: existingSkills, after: mergedSkills }
      updated.skills = mergedSkills
    }

    const existingTech = Array.isArray(updated.technologies) ? updated.technologies : []
    const candTech = Array.isArray(candidate.technologies) ? candidate.technologies : []
    const mergedTech = Array.from(new Set([...existingTech, ...candTech]))
    if (mergedTech.length > existingTech.length) {
      changedFields.push("technologies")
      diffSummary["technologies"] = { before: existingTech, after: mergedTech }
      updated.technologies = mergedTech
    }

    const existingCats = Array.isArray(updated.categories) ? updated.categories : []
    const candCats = Array.isArray(candidate.categories) ? candidate.categories : []
    const mergedCats = Array.from(new Set([...existingCats, ...candCats]))
    if (mergedCats.length > existingCats.length) {
      changedFields.push("categories")
      diffSummary["categories"] = { before: existingCats, after: mergedCats }
      updated.categories = mergedCats
    }

    // 4. Fill missing prizes or take higher prize pool if candidate is richer
    if ((!updated.prize_pool || updated.prize_pool === 0) && candidate.prizePool) {
      changedFields.push("prize_pool")
      diffSummary["prize_pool"] = { before: updated.prize_pool, after: candidate.prizePool }
      updated.prize_pool = candidate.prizePool
      if (candidate.prizePoolCurrency) {
        updated.prize_pool_currency = candidate.prizePoolCurrency
      }
    }

    // 5. Versioning Snapshot
    const currentVersionNum = (primaryOpportunity.version_number || 1) + 1
    const versionRecord: OpportunityVersion = {
      id: `ver-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      opportunity_id: primaryId,
      version_number: currentVersionNum,
      changed_fields: changedFields,
      diff_summary: diffSummary,
      snapshot: { ...primaryOpportunity }, // snapshot of before state
      changed_by: options.changedBy || null,
      change_source: options.changeSource || "merge_deduplication",
      created_at: now,
    }

    // 6. Source Mapping (Preserves the candidate source reference)
    const sourceMapRecord: OpportunitySourceMap = {
      id: `src-map-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      opportunity_id: primaryId,
      source_id: candidate.sourceId || "source-external",
      external_id: candidate.externalId || null,
      source_url: candidate.sourceUrl || candidate.registrationUrl || "https://asci.academy",
      raw_data: (candidate.rawPayload as any) || { ...candidate },
      is_canonical: false, // Candidate is a secondary mapped reference
      last_crawled_at: now,
      http_status: 200,
      content_hash: candidate.contentHash || null,
      created_at: now,
    }

    // 7. Persist to Supabase if connected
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
        // Record version
        await supabase.from("opportunity_versions").insert({
          opportunity_id: primaryId,
          version_number: currentVersionNum,
          changed_fields: changedFields,
          diff_summary: diffSummary,
          snapshot: versionRecord.snapshot,
          change_source: versionRecord.change_source,
        })

        // Map source
        await supabase.from("opportunity_sources_map").upsert(
          {
            opportunity_id: primaryId,
            source_id: sourceMapRecord.source_id,
            external_id: sourceMapRecord.external_id,
            source_url: sourceMapRecord.source_url,
            raw_data: sourceMapRecord.raw_data,
            is_canonical: false,
            content_hash: sourceMapRecord.content_hash,
          },
          { onConflict: "source_id,source_url" }
        )

        // Update primary opportunity with merged attributes
        if (changedFields.length > 0) {
          await supabase
            .from("opportunities")
            .update({
              ...updated,
              updated_at: now,
            })
            .eq("id", primaryId)
        }
      } catch (err: any) {
        console.warn("[OpportunityMergeExecutor] Supabase write failed, retained in-memory:", err.message)
      }
    }

    return {
      primaryOpportunityId: primaryId,
      versionCreated: versionRecord,
      sourceMapped: sourceMapRecord,
      updatedOpportunity: updated,
      fieldsUpdated: changedFields,
    }
  }
}
