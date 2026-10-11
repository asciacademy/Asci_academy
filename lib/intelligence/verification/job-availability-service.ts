import { createClient } from "@/utils/supabase/server"
import type { Opportunity, OpportunityVersion } from "@/types/opportunities"
import { OpportunityExpirationService } from "../change-detection/expiration-service"
import { validateUrlSafeForFetch } from "../security/ssrf-protection"

export interface JobAvailabilityCheckResult {
  opportunityId: string
  title: string
  type: string
  previousStatus: string
  currentStatus: string
  availability: "active" | "closed" | "expired" | "error"
  reason?: string
  versionRecord?: OpportunityVersion
}

export interface JobSweepTelemetry {
  checked: number
  markedClosed: number
  markedExpired: number
  stillActive: number
  durationMs: number
  timestamp: string
  details: JobAvailabilityCheckResult[]
}

/**
 * ASCI Job & Internship Lifecycle Verification Service.
 *
 * Implements strict lifecycle state transitions:
 * discovered -> verified -> published -> updated -> closed / expired.
 *
 * CRITICAL RULE:
 * A job or internship that disappears from its source is marked 'closed', NEVER deleted.
 * All historical data is preserved for student application histories, bookmarking, and analytics.
 */
export class JobAvailabilityService {
  /**
   * Probes whether an opportunity's application or source URL is still reachable and active.
   */
  public static async probeUrlAvailability(
    url?: string | null,
    timeoutMs: number = 8000
  ): Promise<{ alive: boolean; status: number; reason?: string }> {
    if (!url) {
      return { alive: false, status: 0, reason: "No application or source URL provided" }
    }

    // SSRF Validation
    const validation = validateUrlSafeForFetch(url)
    if (!validation.valid || !validation.sanitizedUrl) {
      return { alive: false, status: 0, reason: `SSRF validation rejected URL: ${validation.reason}` }
    }
    const safeUrl = validation.sanitizedUrl

    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), timeoutMs)

      // Use HEAD request to minimize bandwidth, fallback to GET if disallowed
      let response: Response
      try {
        response = await fetch(safeUrl, {
          method: "HEAD",
          signal: controller.signal,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
          },
        })
      } catch {
        response = await fetch(safeUrl, {
          method: "GET",
          signal: controller.signal,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
          },
        })
      } finally {
        clearTimeout(timer)
      }

      // HTTP 404 (Not Found) or 410 (Gone) indicates the job posting was removed
      if (response.status === 404 || response.status === 410) {
        return {
          alive: false,
          status: response.status,
          reason: `Job posting removed from employer site (HTTP ${response.status})`,
        }
      }

      // Check if redirect points to a generic "jobs closed" or search page
      if (response.redirected) {
        const dest = response.url.toLowerCase()
        if (
          dest.includes("/closed") ||
          dest.includes("/expired") ||
          dest.includes("/not-found") ||
          dest.includes("/careers-closed")
        ) {
          return {
            alive: false,
            status: response.status,
            reason: `Redirected to position closed URL: ${response.url}`,
          }
        }
      }

      // Client errors (403/401) might be anti-bot; do not mark closed on anti-bot
      if (response.status === 401 || response.status === 403) {
        return {
          alive: true,
          status: response.status,
          reason: "Access restricted (retaining status)",
        }
      }

      return { alive: response.status < 400, status: response.status }
    } catch (err: any) {
      if (err.name === "AbortError") {
        return { alive: true, status: 408, reason: "Probe timeout (retaining active status)" }
      }
      return { alive: true, status: 0, reason: `Network error: ${err.message}` }
    }
  }

  /**
   * Verifies the availability of a single Job or Internship.
   * If the posting has disappeared or elapsed, marks it 'closed' or 'expired'.
   * NEVER deletes the opportunity record.
   */
  public static async verifySingleJob(
    opportunityOrId: Opportunity | string,
    options: { nowMs?: number; supabaseClient?: any } = {}
  ): Promise<JobAvailabilityCheckResult> {
    const nowMs = options.nowMs ?? Date.now()
    const nowIso = new Date(nowMs).toISOString()

    let supabase = options.supabaseClient
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        // Fallback for background environments or unit tests without cookies
        supabase = null
      }
    }

    let opportunity: Opportunity
    if (typeof opportunityOrId === "string") {
      if (supabase) {
        const { data, error } = await supabase
          .from("opportunities")
          .select("*")
          .eq("id", opportunityOrId)
          .single()
        if (error || !data) {
          throw new Error(`Opportunity not found: ${opportunityOrId}`)
        }
        opportunity = data
      } else {
        throw new Error(`Cannot fetch opportunity ${opportunityOrId} without active Supabase client`)
      }
    } else {
      opportunity = opportunityOrId
    }

    // 1. Check if already in terminal state
    if (opportunity.status === "closed" || opportunity.status === "expired" || opportunity.status === "rejected") {
      return {
        opportunityId: opportunity.id,
        title: opportunity.title,
        type: opportunity.type,
        previousStatus: opportunity.status,
        currentStatus: opportunity.status,
        availability: opportunity.status === "closed" ? "closed" : "expired",
      }
    }

    // 2. Check if deadline has elapsed -> 'expired'
    if (OpportunityExpirationService.isExpired(opportunity, nowMs)) {
      const { updatedOpportunity, versionRecord } =
        await OpportunityExpirationService.checkAndExpireSingle(opportunity, {
          nowTimestamp: nowMs,
          supabase,
        })

      // Persist status change in DB
      if (supabase) {
        await supabase
          .from("opportunities")
          .update({
            status: "expired",
            is_expired: true,
            version_number: updatedOpportunity.version_number,
            latest_change_type: "status_changed",
            latest_change_summary: "Application deadline elapsed (Marked Expired)",
            latest_change_at: nowIso,
            updated_at: nowIso,
          })
          .eq("id", opportunity.id)
      }

      return {
        opportunityId: opportunity.id,
        title: opportunity.title,
        type: opportunity.type,
        previousStatus: opportunity.status,
        currentStatus: "expired",
        availability: "expired",
        reason: "Registration deadline has elapsed",
        versionRecord,
      }
    }

    // 3. Probe Application URL for Job Reachability
    const targetUrl = opportunity.registration_url || opportunity.source_url
    const probe = await this.probeUrlAvailability(targetUrl)

    if (!probe.alive && (probe.status === 404 || probe.status === 410 || probe.reason?.includes("closed"))) {
      // The job has disappeared from the official source -> Mark 'closed' (NOT deleted)
      const previousVer = opportunity.version_number ?? 1
      const newVer = previousVer + 1

      const versionRecord: OpportunityVersion = {
        id: `ver-${nowMs}-${Math.random().toString(36).substring(2, 7)}`,
        opportunity_id: opportunity.id,
        version_number: newVer,
        changed_fields: ["status", "is_expired"],
        diff_summary: {
          status: { before: opportunity.status, after: "closed" },
          availability: { before: "active", after: "closed" },
        },
        snapshot: { ...opportunity },
        changed_by: null,
        change_source: "job_availability_monitor",
        change_reason: probe.reason || "Job posting no longer listed on employer career portal",
        created_at: nowIso,
      }

      // Persist status transition to 'closed'
      if (supabase) {
        await supabase
          .from("opportunities")
          .update({
            status: "closed",
            is_expired: true,
            version_number: newVer,
            latest_change_type: "status_changed",
            latest_change_summary: "Position filled / closed by employer on career portal",
            latest_change_at: nowIso,
            last_verified_at: nowIso,
            updated_at: nowIso,
          })
          .eq("id", opportunity.id)

        // Record version entry
        await supabase.from("opportunity_versions").insert({
          opportunity_id: opportunity.id,
          version_number: newVer,
          changed_fields: versionRecord.changed_fields,
          diff_summary: versionRecord.diff_summary,
          snapshot: versionRecord.snapshot,
          change_reason: versionRecord.change_reason,
          created_at: nowIso,
        })
      }

      return {
        opportunityId: opportunity.id,
        title: opportunity.title,
        type: opportunity.type,
        previousStatus: opportunity.status,
        currentStatus: "closed",
        availability: "closed",
        reason: probe.reason || "Position closed by employer",
        versionRecord,
      }
    }

    // 4. Job is still active -> update last_verified_at timestamp
    if (supabase) {
      await supabase
        .from("opportunities")
        .update({
          last_verified_at: nowIso,
          verification_status: "verified",
        })
        .eq("id", opportunity.id)
    }

    return {
      opportunityId: opportunity.id,
      title: opportunity.title,
      type: opportunity.type,
      previousStatus: opportunity.status,
      currentStatus: opportunity.status,
      availability: "active",
    }
  }

  /**
   * Sweeps active jobs and internships across the database, marking disappeared ones 'closed'.
   */
  public static async sweepActiveJobs(options: {
    limit?: number
    types?: ("job" | "internship")[]
    nowMs?: number
  } = {}): Promise<JobSweepTelemetry> {
    const startTime = Date.now()
    const nowMs = options.nowMs ?? startTime
    const limit = options.limit ?? 50
    const targetTypes = options.types ?? ["job", "internship"]

    const supabase = await createClient()

    // Fetch published jobs/internships
    const { data: records, error } = await supabase
      .from("opportunities")
      .select("*, company:opportunity_companies!company_id(*)")
      .in("type", targetTypes)
      .in("status", ["published", "updated"])
      .order("last_verified_at", { ascending: true, nullsFirst: true })
      .limit(limit)

    if (error || !records) {
      return {
        checked: 0,
        markedClosed: 0,
        markedExpired: 0,
        stillActive: 0,
        durationMs: Date.now() - startTime,
        timestamp: new Date().toISOString(),
        details: [],
      }
    }

    const details: JobAvailabilityCheckResult[] = []
    let markedClosed = 0
    let markedExpired = 0
    let stillActive = 0

    for (const record of records as Opportunity[]) {
      try {
        const result = await this.verifySingleJob(record, { nowMs, supabaseClient: supabase })
        details.push(result)

        if (result.currentStatus === "closed") {
          markedClosed++
        } else if (result.currentStatus === "expired") {
          markedExpired++
        } else {
          stillActive++
        }
      } catch (err: any) {
        details.push({
          opportunityId: record.id,
          title: record.title,
          type: record.type,
          previousStatus: record.status,
          currentStatus: record.status,
          availability: "error",
          reason: err.message,
        })
      }
    }

    return {
      checked: records.length,
      markedClosed,
      markedExpired,
      stillActive,
      durationMs: Date.now() - startTime,
      timestamp: new Date().toISOString(),
      details,
    }
  }
}
