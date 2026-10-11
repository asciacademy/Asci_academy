"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"
import {
  OpportunityChangeDetector,
  OpportunityContinuousUpdater,
  OpportunityExpirationService,
} from "@/lib/intelligence/change-detection"
import type {
  OpportunityDiffResult,
  UpdatePipelineResult,
  ChangeDetectionSweepResult,
} from "@/lib/intelligence/change-detection"
import type { Opportunity, OpportunityVersion } from "@/types/opportunities"
import { getOpportunityVersions } from "@/lib/intelligence/db"

/**
 * Server Action: Detect and apply verified changes to an existing opportunity.
 * Follows the mandatory pipeline:
 * Detect ──> Validate ──> Update Opportunity ──> Create Version ──> Record Change
 */
export async function detectAndApplyOpportunityUpdateAction(
  opportunityId: string,
  incomingData: Partial<Opportunity>,
  options: { changeSource?: string; changedBy?: string } = {}
): Promise<{ success: boolean; result?: UpdatePipelineResult; error?: string }> {
  try {
    const supabase = await createClient()

    // 1. Fetch current published opportunity
    const { data: currentOpp, error } = await supabase
      .from("opportunities")
      .select("*")
      .eq("id", opportunityId)
      .single()

    if (error || !currentOpp) {
      return { success: false, error: error?.message || "Opportunity not found" }
    }

    // 2. Execute update pipeline
    const pipelineResult = await OpportunityContinuousUpdater.processIncomingUpdate(
      currentOpp as Opportunity,
      incomingData,
      {
        supabase,
        changeSource: options.changeSource || "verified_source_crawler",
        changedBy: options.changedBy || null,
      }
    )

    if (!pipelineResult.success) {
      return {
        success: false,
        error: pipelineResult.errors?.join("; ") || "Validation failed on update",
      }
    }

    // Revalidate paths for instant frontend reflection
    revalidatePath("/opportunities")
    if (currentOpp.slug) {
      revalidatePath(`/opportunities/${currentOpp.slug}`)
    }

    return { success: true, result: pipelineResult }
  } catch (err: any) {
    console.error(`[Action:detectAndApplyOpportunityUpdateAction] Error for ${opportunityId}:`, err)
    return { success: false, error: err.message || "Failed to process opportunity update" }
  }
}

/**
 * Server Action: Compare two opportunities or candidate updates without persisting.
 */
export async function previewOpportunityDiffAction(
  opportunityId: string,
  incomingData: Partial<Opportunity>
): Promise<{ success: boolean; diff?: OpportunityDiffResult; error?: string }> {
  try {
    const supabase = await createClient()

    const { data: currentOpp, error } = await supabase
      .from("opportunities")
      .select("*")
      .eq("id", opportunityId)
      .single()

    if (error || !currentOpp) {
      return { success: false, error: error?.message || "Opportunity not found" }
    }

    const diff = OpportunityChangeDetector.detectDiff(currentOpp as Opportunity, incomingData)
    return { success: true, diff }
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to preview diff" }
  }
}

/**
 * Server Action: Sweep and expire opportunities whose deadlines have passed.
 * Non-destructive: sets status = 'expired' and is_expired = true while retaining records.
 */
export async function sweepOpportunityExpirationsAction(): Promise<{
  success: boolean
  result?: ChangeDetectionSweepResult
  error?: string
}> {
  try {
    const supabase = await createClient()

    // Query active non-expired opportunities
    const { data: opportunities, error } = await supabase
      .from("opportunities")
      .select("*")
      .neq("status", "expired")
      .neq("status", "rejected")

    if (error) {
      return { success: false, error: error.message }
    }

    const sweepResult = await OpportunityExpirationService.sweepAllExpired(
      (opportunities || []) as Opportunity[],
      { supabase }
    )

    revalidatePath("/opportunities")
    revalidatePath("/admin/opportunities")

    return { success: true, result: sweepResult }
  } catch (err: any) {
    console.error("[Action:sweepOpportunityExpirationsAction] Error:", err)
    return { success: false, error: err.message || "Failed to sweep expired opportunities" }
  }
}

/**
 * Server Action: Fetch version history for an opportunity.
 */
export async function getOpportunityVersionHistoryAction(
  opportunityId: string
): Promise<{ success: boolean; versions: OpportunityVersion[]; error?: string }> {
  try {
    const versions = await getOpportunityVersions(opportunityId)
    return { success: true, versions }
  } catch (err: any) {
    return { success: false, versions: [], error: err.message }
  }
}
