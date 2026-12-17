"use server"

import { getPublishedOpportunities } from "@/lib/intelligence/db"
import { JobAvailabilityService } from "@/lib/intelligence/verification/job-availability-service"
import type { OpportunityQueryOptions, OpportunityPaginatedResult } from "@/lib/intelligence/types"
import { z } from "zod"
import { requireRole } from "@/lib/auth"

/**
 * Server Action: Query Engineering Jobs using the unified Opportunity Intelligence Engine.
 */
export async function queryJobsAction(
  options: Omit<OpportunityQueryOptions, "type"> = {}
): Promise<OpportunityPaginatedResult> {
  return await getPublishedOpportunities({
    ...options,
    type: "job",
    excludeExpired: true,
  })
}

/**
 * Server Action: Query Tech Internships using the unified Opportunity Intelligence Engine.
 */
export async function queryInternshipsAction(
  options: Omit<OpportunityQueryOptions, "type"> = {}
): Promise<OpportunityPaginatedResult> {
  return await getPublishedOpportunities({
    ...options,
    type: "internship",
    excludeExpired: true,
  })
}

/**
 * Server Action: Verify whether a specific job or internship is still available on its official source.
 * If removed from employer site, marks it 'closed', NEVER deleted.
 */
export async function verifyJobAvailabilityAction(jobId: string) {
  try {
    const validJobId = z.string().trim().min(1).max(200).parse(jobId)
    const auth = await requireRole("admin", { mode: "throw" })

    const { data: job, error } = await auth.supabase
      .from("opportunities")
      .select("*, company:opportunity_companies!company_id(*)")
      .eq("id", validJobId)
      .single()

    if (error || !job) {
      return { success: false, error: "Opportunity not found" }
    }

    const result = await JobAvailabilityService.verifySingleJob(job)
    return { success: true, result }
  } catch (err: any) {
    return { success: false, error: err?.message || "Unauthorized" }
  }
}

/**
 * Server Action: Automated sweep across published jobs/internships to update availability (Admin only).
 */
export async function sweepCareerAvailabilityAction() {
  try {
    await requireRole("admin", { mode: "throw" })
    const telemetry = await JobAvailabilityService.sweepActiveJobs({ limit: 50 })
    return { success: true, telemetry }
  } catch (err: any) {
    return { success: false, error: err?.message || "Unauthorized" }
  }
}
