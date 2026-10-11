import { createClient } from "@/utils/supabase/server"
import { OpportunityMergeExecutor } from "./merge-executor"
import type {
  CandidateOpportunityInput,
  DeduplicationMatchResult,
  MergeReviewRecord,
  OpportunityMergeResult,
} from "./types"

// In-memory review store for testing and offline execution
const inMemoryReviewStore = new Map<string, MergeReviewRecord>()

export function resetInMemoryMergeReviews(): void {
  inMemoryReviewStore.clear()
}

export function getInMemoryMergeReviews(): MergeReviewRecord[] {
  return Array.from(inMemoryReviewStore.values())
}

export class MergeReviewStore {
  /**
   * Enqueue a possible duplicate candidate into the manual admin review queue.
   */
  public static async createMergeReview(
    primaryOpportunity: any,
    candidate: CandidateOpportunityInput,
    matchResult: DeduplicationMatchResult,
    options: { supabase?: any } = {}
  ): Promise<MergeReviewRecord> {
    const id = `review-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`
    const now = new Date().toISOString()

    const reviewRecord: MergeReviewRecord = {
      id,
      primaryOpportunityId: primaryOpportunity.id,
      primaryOpportunityTitle: primaryOpportunity.title,
      candidateOpportunityId: candidate.id || null,
      candidateSourceUrl: candidate.sourceUrl || candidate.registrationUrl || "N/A",
      candidateTitle: candidate.title,
      candidatePayload: (candidate.rawPayload as any) || { ...candidate },
      matchLevel: matchResult.matchLevel,
      similarityScore: matchResult.compositeScore,
      signalScores: matchResult.signalScores,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    }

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
        await supabase.from("opportunity_merge_reviews").insert({
          id: reviewRecord.id,
          primary_opportunity_id: reviewRecord.primaryOpportunityId,
          candidate_opportunity_id: reviewRecord.candidateOpportunityId,
          candidate_source_url: reviewRecord.candidateSourceUrl,
          candidate_title: reviewRecord.candidateTitle,
          candidate_payload: reviewRecord.candidatePayload,
          match_level: reviewRecord.matchLevel,
          similarity_score: reviewRecord.similarityScore,
          signal_scores: reviewRecord.signalScores,
          status: reviewRecord.status,
          created_at: now,
          updated_at: now,
        })
      } catch (err: any) {
        console.warn("[MergeReviewStore] Supabase insert failed, retained in memory:", err.message)
      }
    }

    inMemoryReviewStore.set(id, reviewRecord)
    return reviewRecord
  }

  /**
   * Fetch pending merge review tasks for admin evaluation.
   */
  public static async getPendingReviews(
    limit: number = 20,
    options: { supabase?: any } = {}
  ): Promise<MergeReviewRecord[]> {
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
        const { data, error } = await supabase
          .from("opportunity_merge_reviews")
          .select("*")
          .eq("status", "pending")
          .order("similarity_score", { ascending: false })
          .limit(limit)

        if (!error && data && data.length > 0) {
          return data.map((row: any) => ({
            id: row.id,
            primaryOpportunityId: row.primary_opportunity_id,
            primaryOpportunityTitle: row.candidate_title, // or join
            candidateOpportunityId: row.candidate_opportunity_id,
            candidateSourceUrl: row.candidate_source_url,
            candidateTitle: row.candidate_title,
            candidatePayload: row.candidate_payload,
            matchLevel: row.match_level,
            similarityScore: Number(row.similarity_score),
            signalScores: row.signal_scores,
            status: row.status,
            createdAt: row.created_at,
            updatedAt: row.updated_at,
          }))
        }
      } catch {
        // Fallback to memory
      }
    }

    return Array.from(inMemoryReviewStore.values())
      .filter((r) => r.status === "pending")
      .sort((a, b) => b.similarityScore - a.similarityScore)
      .slice(0, limit)
  }

  /**
   * Resolve a manual review task with a decision:
   * - 'merge': executes merge, maps source, creates version snapshot
   * - 'keep_separate': marks review as resolved, keeps candidate as distinct opportunity
   * - 'review_later': marks review as deferred
   */
  public static async resolveReview(
    reviewId: string,
    decision: "merge" | "keep_separate" | "review_later",
    options: {
      primaryOpportunity?: any
      reviewedBy?: string | null
      notes?: string | null
      supabase?: any
    } = {}
  ): Promise<{
    success: boolean
    decision: string
    mergeResult?: OpportunityMergeResult
    error?: string
  }> {
    const now = new Date().toISOString()
    const memoryRecord = inMemoryReviewStore.get(reviewId)

    let primaryOpp = options.primaryOpportunity
    let candidatePayload = memoryRecord?.candidatePayload

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase && (!primaryOpp || !candidatePayload)) {
      try {
        const { data } = await supabase
          .from("opportunity_merge_reviews")
          .select("*")
          .eq("id", reviewId)
          .single()

        if (data) {
          candidatePayload = data.candidate_payload
          if (!primaryOpp) {
            const { data: oppData } = await supabase
              .from("opportunities")
              .select("*")
              .eq("id", data.primary_opportunity_id)
              .single()
            primaryOpp = oppData
          }
        }
      } catch {
        // Ignore
      }
    }

    if (decision === "merge") {
      if (!primaryOpp || !candidatePayload) {
        // Mock fallback if primary not found in DB
        primaryOpp = primaryOpp || {
          id: memoryRecord?.primaryOpportunityId || "mock-primary-id",
          title: memoryRecord?.primaryOpportunityTitle || "Mock Primary Opportunity",
          skills: [],
          technologies: [],
          categories: [],
        }
      }

      const safeCandidate: CandidateOpportunityInput = (candidatePayload as unknown as CandidateOpportunityInput) || {
        title: memoryRecord?.candidateTitle || "Unknown Candidate",
        sourceUrl: memoryRecord?.candidateSourceUrl || undefined,
      }

      const mergeResult = await OpportunityMergeExecutor.mergeCandidateIntoCanonical(
        primaryOpp,
        safeCandidate,
        {
          supabase,
          changedBy: options.reviewedBy,
          changeSource: "manual_admin_merge_review",
        }
      )

      if (memoryRecord) {
        memoryRecord.status = "merged"
        memoryRecord.reviewedBy = options.reviewedBy || null
        memoryRecord.reviewedAt = now
        memoryRecord.notes = options.notes || null
        memoryRecord.updatedAt = now
      }

      if (supabase) {
        await supabase
          .from("opportunity_merge_reviews")
          .update({
            status: "merged",
            reviewed_by: options.reviewedBy || null,
            reviewed_at: now,
            notes: options.notes || null,
            updated_at: now,
          })
          .eq("id", reviewId)
          .catch(() => null)
      }

      return {
        success: true,
        decision: "merged",
        mergeResult,
      }
    }

    if (decision === "keep_separate") {
      if (memoryRecord) {
        memoryRecord.status = "kept_separate"
        memoryRecord.reviewedBy = options.reviewedBy || null
        memoryRecord.reviewedAt = now
        memoryRecord.notes = options.notes || null
        memoryRecord.updatedAt = now
      }

      if (supabase) {
        await supabase
          .from("opportunity_merge_reviews")
          .update({
            status: "kept_separate",
            reviewed_by: options.reviewedBy || null,
            reviewed_at: now,
            notes: options.notes || null,
            updated_at: now,
          })
          .eq("id", reviewId)
          .catch(() => null)
      }

      return {
        success: true,
        decision: "kept_separate",
      }
    }

    // 'review_later'
    if (memoryRecord) {
      memoryRecord.status = "review_later"
      memoryRecord.notes = options.notes || memoryRecord.notes
      memoryRecord.updatedAt = now
    }

    if (supabase) {
      await supabase
        .from("opportunity_merge_reviews")
        .update({
          status: "review_later",
          notes: options.notes || null,
          updated_at: now,
        })
        .eq("id", reviewId)
        .catch(() => null)
    }

    return {
      success: true,
      decision: "review_later",
    }
  }
}
