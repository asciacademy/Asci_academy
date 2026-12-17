"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import { requireRole, requireUser } from "@/lib/auth"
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

const IdSchema = z.string().trim().min(1).max(200)

/**
 * Server Action: Detect and apply verified changes to an existing opportunity (Admin only).
 */
export async function detectAndApplyOpportunityUpdateAction(
  opportunityId: string,
  incomingData: Partial<Opportunity>,
  options: { changeSource?: string; changedBy?: string } = {}
): Promise<{ success: boolean; result?: UpdatePipelineResult; error?: string }> {
  try {
    const auth = await requireRole("admin", { mode: "throw" })
    const validId = IdSchema.parse(opportunityId)
    const supabase = auth.supabase

    const { data: currentOpp, error } = await supabase
      .from("opportunities")
      .select("*")
      .eq("id", validId)
      .single()

    if (error || !currentOpp) {
      return { success: false, error: error?.message || "Opportunity not found" }
    }

    const pipelineResult = await OpportunityContinuousUpdater.processIncomingUpdate(
      currentOpp as Opportunity,
      incomingData,
      {
        supabase,
        changeSource: options.changeSource || "verified_source_crawler",
        changedBy: options.changedBy || auth.email || auth.userId,
      }
    )

    if (!pipelineResult.success) {
      return {
        success: false,
        error: pipelineResult.errors?.join("; ") || "Validation failed on update",
      }
    }

    revalidatePath("/opportunities")
    if (currentOpp.slug) {
      revalidatePath(`/opportunities/${currentOpp.slug}`)
    }

    return { success: true, result: pipelineResult }
  } catch (err: any) {
    console.error(`[Action:detectAndApplyOpportunityUpdateAction] Error for ${opportunityId}:`, err)
    return { success: false, error: err?.message || "Unauthorized" }
  }
}

/**
 * Server Action: Compare two opportunities or candidate updates without persisting (Admin only).
 */
export async function previewOpportunityDiffAction(
  opportunityId: string,
  incomingData: Partial<Opportunity>
): Promise<{ success: boolean; diff?: OpportunityDiffResult; error?: string }> {
  try {
    const auth = await requireRole("admin", { mode: "throw" })
    const validId = IdSchema.parse(opportunityId)

    const { data: currentOpp, error } = await auth.supabase
      .from("opportunities")
      .select("*")
      .eq("id", validId)
      .single()

    if (error || !currentOpp) {
      return { success: false, error: error?.message || "Opportunity not found" }
    }

    const diff = OpportunityChangeDetector.detectDiff(currentOpp as Opportunity, incomingData)
    return { success: true, diff }
  } catch (err: any) {
    return { success: false, error: err?.message || "Unauthorized" }
  }
}

/**
 * Server Action: Sweep and expire opportunities whose deadlines have passed (Admin only).
 */
export async function sweepOpportunityExpirationsAction(): Promise<{
  success: boolean
  result?: ChangeDetectionSweepResult
  error?: string
}> {
  try {
    const auth = await requireRole("admin", { mode: "throw" })
    const supabase = auth.supabase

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
    return { success: false, error: err?.message || "Unauthorized" }
  }
}

/**
 * Server Action: Fetch version history for an opportunity (Authenticated users).
 */
export async function getOpportunityVersionHistoryAction(
  opportunityId: string
): Promise<{ success: boolean; versions: OpportunityVersion[]; error?: string }> {
  try {
    await requireUser({ mode: "throw", fetchProfile: false })
    const validId = IdSchema.parse(opportunityId)
    const versions = await getOpportunityVersions(validId)
    return { success: true, versions }
  } catch (err: any) {
    return { success: false, versions: [], error: err?.message || "Unauthorized" }
  }
}
