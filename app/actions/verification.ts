"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"
import { OpportunityVerificationEngine } from "@/lib/intelligence/verification/engine"
import { verifyAdminAccess } from "./admin-opportunities"
import type { VerificationResult, ExpirationSweepResult } from "@/lib/intelligence/verification/types"
import type { Opportunity } from "@/types/opportunities"

/**
 * Executes the ASCI automated verification pipeline on a specific opportunity.
 */
export async function verifyOpportunityAction(
  opportunityId: string
): Promise<{ success: boolean; result?: VerificationResult; error?: string }> {
  try {
    const { isAdmin } = await verifyAdminAccess()
    if (!isAdmin) {
      return { success: false, error: "Unauthorized: Admin privileges required." }
    }
    const supabase = await createClient()

    // 1. Fetch opportunity record with company and source relationships
    const { data: opp, error } = await supabase
      .from("opportunities")
      .select(
        `
        *,
        company:opportunity_companies!company_id (*),
        organizer:opportunity_companies!organizer_id (*),
        source:opportunity_sources!source_id (*)
      `
      )
      .eq("id", opportunityId)
      .single()

    if (error || !opp) {
      return { success: false, error: error?.message || "Opportunity not found" }
    }

    // 2. Fetch existing multi-source records to verify cross-source corroboration
    const { data: sourcesMap } = await supabase
      .from("opportunity_sources_map")
      .select("*, source:opportunity_sources(*)")
      .eq("opportunity_id", opportunityId)

    const existingSources = (sourcesMap || []).map((s: any) => ({
      sourceName: s.source?.name || "Direct Source",
      sourceUrl: s.source_url,
      isCanonical: s.is_canonical,
      discoveredAt: s.created_at,
    }))

    // 3. Run verification engine
    const verificationResult = await OpportunityVerificationEngine.verifyOpportunity(
      opp as Opportunity,
      { existingSources }
    )

    // 4. Persist updated status and verification attributes
    const { error: updateError } = await supabase
      .from("opportunities")
      .update({
        status: verificationResult.suggestedStatus,
        verification_status: verificationResult.suggestedVerificationStatus,
        verification_confidence: verificationResult.confidenceScore,
        verified_at: verificationResult.decision === "publish" ? verificationResult.verifiedAt : null,
        last_verified_at: verificationResult.lastVerifiedAt,
        verification_notes:
          verificationResult.failureReasons.length > 0
            ? verificationResult.failureReasons.join("; ")
            : "Verified authentic by ASCI Intelligence Engine",
        updated_at: new Date().toISOString(),
      })
      .eq("id", opportunityId)

    if (updateError) {
      console.warn("Failed to update opportunity verification in DB:", updateError)
    }

    // 5. Append immutable audit log
    try {
      await supabase.from("opportunity_verification_logs").insert({
        opportunity_id: opportunityId,
        decision: verificationResult.decision,
        confidence_score: verificationResult.confidenceScore,
        signal_scores: verificationResult.signals,
        checks: verificationResult.checks,
        failure_reasons: verificationResult.failureReasons,
        is_expired: verificationResult.isExpired,
        is_spam: verificationResult.isSpam,
        is_duplicate: verificationResult.isDuplicate,
        verified_by: "system_verification_engine",
        verified_at: verificationResult.verifiedAt,
      })
    } catch {
      // Table may not yet be migrated in dev environment
    }

    revalidatePath("/admin/opportunities")
    revalidatePath("/opportunities")

    return { success: true, result: verificationResult }
  } catch (err: any) {
    console.error("[Action:verifyOpportunityAction] Error:", err)
    return { success: false, error: err.message || "Failed to execute opportunity verification" }
  }
}

/**
 * Scans active opportunities and automatically marks expired ones.
 * "Do not immediately delete expired records. Keep them for historical analytics."
 */
export async function runExpiredOpportunitiesSweepAction(): Promise<{
  success: boolean
  result?: ExpirationSweepResult
  error?: string
}> {
  try {
    const { isAdmin } = await verifyAdminAccess()
    if (!isAdmin) {
      return { success: false, error: "Unauthorized: Admin privileges required." }
    }
    const supabase = await createClient()

    // Query opportunities with deadlines that are currently active
    const { data: activeOpportunities, error } = await supabase
      .from("opportunities")
      .select("*")
      .in("status", ["published", "verified", "processing", "pending_review"])
      .not("registration_deadline", "is", null)

    if (error) {
      return { success: false, error: error.message }
    }

    const sweepResult = await OpportunityVerificationEngine.sweepAndExpireOpportunities(
      (activeOpportunities || []) as Opportunity[],
      { supabase }
    )

    revalidatePath("/opportunities")
    revalidatePath("/admin/opportunities")

    return { success: true, result: sweepResult }
  } catch (err: any) {
    console.error("[Action:runExpiredOpportunitiesSweepAction] Error:", err)
    return { success: false, error: err.message || "Failed to run expiration sweep" }
  }
}

/**
 * Admin manual verification approval.
 */
export async function manualApproveOpportunityAction(
  opportunityId: string,
  notes?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const { isAdmin, email } = await verifyAdminAccess()
    if (!isAdmin) {
      return { success: false, error: "Unauthorized: Admin privileges required." }
    }
    const supabase = await createClient()
    const reviewer = email || "admin-operator"

    const nowIso = new Date().toISOString()
    const { error } = await supabase
      .from("opportunities")
      .update({
        status: "published",
        verification_status: "verified",
        verification_confidence: 1.0,
        verified_at: nowIso,
        last_verified_at: nowIso,
        verification_notes: notes || "Manually approved by ASCI editorial admin",
        updated_at: nowIso,
      })
      .eq("id", opportunityId)

    if (error) {
      return { success: false, error: error.message }
    }

    revalidatePath("/admin/opportunities")
    revalidatePath("/opportunities")

    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}
