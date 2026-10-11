"use server"

import { revalidatePath } from "next/cache"
import { MergeReviewStore } from "@/lib/intelligence/deduplication/review-store"
import { OpportunityDeduplicationMatcher } from "@/lib/intelligence/deduplication/matcher"
import { createClient } from "@/utils/supabase/server"
import { verifyAdminAccess } from "./admin-opportunities"
import type { CandidateOpportunityInput, MergeReviewRecord } from "@/lib/intelligence/deduplication/types"

/**
 * Fetch pending duplicate merge reviews for admin triage.
 */
export async function getPendingMergeReviewsAction(
  limit: number = 20
): Promise<MergeReviewRecord[]> {
  if (!(await verifyAdminAccess()).isAdmin) throw new Error("Unauthorized: Admin privileges required")
  try {
    return await MergeReviewStore.getPendingReviews(limit)
  } catch (err: any) {
    console.error("[Action:getPendingMergeReviews] Error:", err)
    return []
  }
}

/**
 * Resolve an admin merge review decision:
 * [Merge] | [Keep Separate] | [Review Later]
 */
export async function resolveMergeReviewAction(
  reviewId: string,
  decision: "merge" | "keep_separate" | "review_later",
  notes?: string
): Promise<{ success: boolean; message: string; decision: string }> {
  try {
    const auth = await verifyAdminAccess()
    if (!auth.isAdmin) return { success: false, message: "Unauthorized: Admin privileges required", decision }

    const result = await MergeReviewStore.resolveReview(reviewId, decision, {
      reviewedBy: auth.email || "admin-operator",
      notes,
    })

    revalidatePath("/admin/intelligence")
    revalidatePath("/admin/opportunities")

    let message = ""
    if (decision === "merge") {
      message = "Opportunities successfully merged into canonical record with version snapshot."
    } else if (decision === "keep_separate") {
      message = "Opportunities resolved and confirmed as separate standalone events."
    } else {
      message = "Review deferred for later evaluation."
    }

    return {
      success: result.success,
      message,
      decision,
    }
  } catch (err: any) {
    return {
      success: false,
      message: `Failed to resolve merge review: ${err.message}`,
      decision,
    }
  }
}

/**
 * Perform on-demand deduplication check for an incoming opportunity candidate.
 */
export async function checkOpportunityDuplicateAction(
  candidate: CandidateOpportunityInput
) {
  try {
    if (!(await verifyAdminAccess()).isAdmin) return { success: false, error: "Unauthorized: Admin privileges required" }
    const supabase = await createClient()
    const { data: existingOpportunities } = await supabase
      .from("opportunities")
      .select("id, title, slug, source_url, registration_url, start_date, end_date, registration_deadline, mode, city, country, prize_pool, prize_pool_currency, skills, technologies, categories, description, content_hash")
      .limit(100)

    const match = OpportunityDeduplicationMatcher.findBestMatch(
      candidate,
      existingOpportunities || []
    )

    if (match.matchLevel === "possible" && match.matchedOpportunity) {
      // Auto-enqueue to review queue
      await MergeReviewStore.createMergeReview(match.matchedOpportunity, candidate, match)
    }

    return {
      success: true,
      match,
    }
  } catch (err: any) {
    return {
      success: false,
      error: err.message,
    }
  }
}
