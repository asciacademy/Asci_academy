import { createClient } from "@/utils/supabase/server"
import type { Opportunity, OpportunityVersion } from "@/types/opportunities"
import type { ChangeDetectionSweepResult } from "./types"

export interface ExpirationSweepOptions {
  supabase?: any
  nowTimestamp?: number
}

/**
 * ASCI Continuous Expiration Service.
 *
 * Automatically detects when an opportunity's registration deadline or event end date has elapsed,
 * and cleanly transitions status to 'expired' while strictly retaining all records in the database
 * for historical analytics, student bookmarks, and audit integrity.
 */
export class OpportunityExpirationService {
  /**
   * Determine if an opportunity has expired according to its deadline or end date.
   */
  public static isExpired(opp: Partial<Opportunity>, nowMs: number = Date.now()): boolean {
    if (opp.is_expired) return true
    if (opp.status === "expired") return true

    // Check registration deadline first
    if (opp.registration_deadline) {
      const deadline = new Date(opp.registration_deadline).getTime()
      if (!isNaN(deadline) && deadline < nowMs) {
        return true
      }
    }

    // Check explicit expires_at if set
    if (opp.expires_at) {
      const expiry = new Date(opp.expires_at).getTime()
      if (!isNaN(expiry) && expiry < nowMs) {
        return true
      }
    }

    // Check event end date if no deadline
    if (!opp.registration_deadline && opp.end_date) {
      const end = new Date(opp.end_date).getTime()
      if (!isNaN(end) && end < nowMs) {
        return true
      }
    }

    return false
  }

  /**
   * Check and transition a single opportunity to 'expired' if its deadline has elapsed.
   */
  public static async checkAndExpireSingle(
    opportunity: Opportunity,
    options: ExpirationSweepOptions = {}
  ): Promise<{
    expired: boolean
    updatedOpportunity: Opportunity
    versionRecord?: OpportunityVersion
  }> {
    const nowMs = options.nowTimestamp ?? Date.now()
    const nowIso = new Date(nowMs).toISOString()

    // If already marked expired or rejected, no state change required
    if (opportunity.status === "expired" || opportunity.status === "rejected") {
      return { expired: false, updatedOpportunity: opportunity }
    }

    const hasPassed = this.isExpired(opportunity, nowMs)
    if (!hasPassed) {
      return { expired: false, updatedOpportunity: opportunity }
    }

    const previousVerNum = opportunity.version_number ?? 1
    const newVerNum = previousVerNum + 1

    const updatedOpportunity: Opportunity = {
      ...opportunity,
      status: "expired",
      is_expired: true,
      version_number: newVerNum,
      latest_change_type: "status_changed",
      latest_change_summary: "Registration deadline elapsed (Auto-expired)",
      latest_change_at: nowIso,
      updated_at: nowIso,
    }

    const versionRecord: OpportunityVersion = {
      id: `ver-${nowMs}-${Math.random().toString(36).substring(2, 7)}`,
      opportunity_id: opportunity.id,
      version_number: newVerNum,
      changed_fields: ["status", "is_expired"],
      diff_summary: {
        status: { before: opportunity.status, after: "expired" },
        is_expired: { before: opportunity.is_expired ?? false, after: true },
      },
      snapshot: { ...opportunity },
      changed_by: null,
      change_source: "automatic_expiration_service",
      created_at: nowIso,
    }

    // Persist to Supabase if client available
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
        await supabase.from("opportunity_versions").insert({
          opportunity_id: versionRecord.opportunity_id,
          version_number: versionRecord.version_number,
          changed_fields: versionRecord.changed_fields,
          diff_summary: versionRecord.diff_summary,
          snapshot: versionRecord.snapshot,
          change_source: versionRecord.change_source,
          created_at: versionRecord.created_at,
        })

        await supabase
          .from("opportunities")
          .update({
            status: "expired",
            is_expired: true,
            version_number: newVerNum,
            latest_change_type: "status_changed",
            latest_change_summary: "Registration deadline elapsed (Auto-expired)",
            latest_change_at: nowIso,
            updated_at: nowIso,
          })
          .eq("id", opportunity.id)
      } catch (err) {
        console.error(`Failed to persist expiry transition for opportunity ${opportunity.id}:`, err)
      }
    }

    return {
      expired: true,
      updatedOpportunity,
      versionRecord,
    }
  }

  /**
   * Batch sweep an array of opportunities and expire those with elapsed deadlines.
   * Strictly never removes any record from the database.
   */
  public static async sweepAllExpired(
    opportunities: Opportunity[],
    options: ExpirationSweepOptions = {}
  ): Promise<ChangeDetectionSweepResult> {
    const nowMs = options.nowTimestamp ?? Date.now()
    const nowIso = new Date(nowMs).toISOString()
    const expiredIds: string[] = []

    for (const opp of opportunities) {
      if (opp.status !== "expired" && opp.status !== "rejected" && this.isExpired(opp, nowMs)) {
        opp.status = "expired"
        opp.is_expired = true
        opp.updated_at = nowIso
        expiredIds.push(opp.id)
      }
    }

    // Persist batch update to Supabase
    let supabase = options.supabase
    if (!supabase && expiredIds.length > 0) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase && expiredIds.length > 0) {
      try {
        await supabase
          .from("opportunities")
          .update({
            status: "expired",
            is_expired: true,
            updated_at: nowIso,
          })
          .in("id", expiredIds)
      } catch (err) {
        console.error("Failed to batch update expired opportunities in database:", err)
      }
    }

    return {
      totalChecked: opportunities.length,
      expiredCount: expiredIds.length,
      expiredIds,
      retainedCount: opportunities.length, // All records retained
      timestamp: nowIso,
    }
  }
}
