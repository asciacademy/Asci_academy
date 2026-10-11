/**
 * ASCI Opportunity Verification Engine
 *
 * Implements multi-signal confidence scoring, circuit breakers, automated publication
 * decisions (Publish / Admin Review / Hold), and non-destructive expiration sweeps.
 */

import type {
  Opportunity,
  OpportunityStatus,
  VerificationStatus,
  PostGenerationResult,
  NotificationDispatchResult,
} from "@/types/opportunities"
import { OpportunityPostGenerator } from "../posts/post-generator"
import { OpportunityNotificationEngine } from "../notifications/notification-engine"
import type { StudentRecommendationProfile } from "../recommendation/types"
import {
  VerificationResult,
  VerificationContext,
  VerificationSignalScores,
  VerificationCheckItem,
  PublicationDecision,
  DEFAULT_VERIFICATION_CONFIG,
  ExpirationSweepResult,
} from "./types"
import {
  evaluateSourceReliability,
  evaluateUrlAccessibility,
  evaluateFreshness,
  evaluateFieldCompleteness,
  evaluateDeadlineAndDates,
  evaluateCrossSourceAgreement,
  evaluateDuplicateConfidence,
  evaluateSpamSafety,
} from "./signals"

export class OpportunityVerificationEngine {
  /**
   * Evaluates an opportunity candidate across all 8 verification dimensions.
   */
  static async verifyOpportunity(
    opportunity: Partial<Opportunity>,
    context?: VerificationContext
  ): Promise<VerificationResult> {
    const config = {
      ...DEFAULT_VERIFICATION_CONFIG,
      ...context?.config,
      signalWeights: {
        ...DEFAULT_VERIFICATION_CONFIG.signalWeights,
        ...context?.config?.signalWeights,
      },
    }

    const now = context?.currentTime ? new Date(context.currentTime) : new Date()
    const nowIso = now.toISOString()
    const failureReasons: string[] = []
    const allChecks: VerificationCheckItem[] = []

    // 1. Evaluate Source Reliability
    const sourceRes = evaluateSourceReliability(opportunity, context)
    allChecks.push(sourceRes.check)
    if (!sourceRes.check.passed) {
      failureReasons.push(sourceRes.check.message)
    }

    // 2. Evaluate URL Accessibility & Authenticity
    const urlRes = await evaluateUrlAccessibility(opportunity, context)
    allChecks.push(...urlRes.checks)
    urlRes.checks.forEach((c) => {
      if (!c.passed) failureReasons.push(c.message)
    })

    // 3. Evaluate Freshness
    const freshRes = evaluateFreshness(opportunity, context)
    allChecks.push(freshRes.check)

    // 4. Evaluate Field Completeness
    const completeRes = evaluateFieldCompleteness(opportunity)
    allChecks.push(completeRes.check)
    if (!completeRes.check.passed) {
      failureReasons.push(completeRes.check.message)
    }

    // 5. Evaluate Deadline & Dates
    const deadlineRes = evaluateDeadlineAndDates(opportunity, context)
    allChecks.push(...deadlineRes.checks)
    deadlineRes.checks.forEach((c) => {
      if (!c.passed) failureReasons.push(c.message)
    })

    // 6. Evaluate Cross-Source Agreement
    const crossRes = evaluateCrossSourceAgreement(opportunity, context)
    allChecks.push(crossRes.check)
    if (!crossRes.check.passed) {
      failureReasons.push(crossRes.check.message)
    }

    // 7. Evaluate Duplicate Confidence
    const dupRes = evaluateDuplicateConfidence(opportunity, context)
    allChecks.push(dupRes.check)
    if (!dupRes.check.passed) {
      failureReasons.push(dupRes.check.message)
    }

    // 8. Evaluate Spam & Security Safety
    const spamRes = evaluateSpamSafety(opportunity)
    allChecks.push(spamRes.check)
    if (!spamRes.check.passed) {
      failureReasons.push(spamRes.check.message)
    }

    // Compile signal scores
    const signals: VerificationSignalScores = {
      sourceReliability: sourceRes.score,
      urlAccessibility: urlRes.score,
      freshness: freshRes.score,
      fieldCompleteness: completeRes.score,
      crossSourceAgreement: crossRes.score,
      deadlineValidity: deadlineRes.score,
      duplicateConfidence: dupRes.score,
      spamSafety: spamRes.score,
    }

    // Compute Weighted Composite Confidence Score
    const weights = config.signalWeights
    const totalWeight =
      weights.sourceReliability +
      weights.urlAccessibility +
      weights.deadlineValidity +
      weights.fieldCompleteness +
      weights.spamSafety +
      weights.duplicateConfidence +
      weights.freshness +
      weights.crossSourceAgreement

    let compositeScore =
      (signals.sourceReliability * weights.sourceReliability +
        signals.urlAccessibility * weights.urlAccessibility +
        signals.deadlineValidity * weights.deadlineValidity +
        signals.fieldCompleteness * weights.fieldCompleteness +
        signals.spamSafety * weights.spamSafety +
        signals.duplicateConfidence * weights.duplicateConfidence +
        signals.freshness * weights.freshness +
        signals.crossSourceAgreement * weights.crossSourceAgreement) /
      totalWeight

    compositeScore = Math.round(compositeScore * 1000) / 1000

    // Circuit Breakers: Hard limits for critical failures
    let decision: PublicationDecision = "hold"
    let suggestedStatus: OpportunityStatus = "discovered"
    let suggestedVerificationStatus: VerificationStatus = "unverified"

    // Circuit Breaker A: Obvious spam / scam
    if (spamRes.isSpam) {
      compositeScore = Math.min(compositeScore, 0.15)
      decision = "hold"
      suggestedStatus = "rejected"
      suggestedVerificationStatus = "rejected"
    }
    // Circuit Breaker B: Dead or Fake Source URL or critical URL failure
    else if (signals.urlAccessibility < 0.25 || urlRes.checks.some((c) => c.critical && !c.passed)) {
      compositeScore = Math.min(compositeScore, 0.35)
      decision = "hold"
      suggestedStatus = "rejected"
      suggestedVerificationStatus = "rejected"
    }
    // Circuit Breaker C: Expired Deadline
    else if (deadlineRes.isExpired) {
      compositeScore = Math.min(compositeScore, 0.40)
      decision = "hold"
      suggestedStatus = "expired"
      suggestedVerificationStatus = "unverified"
    }
    // Circuit Breaker D: Unresolved Duplicate Collision
    else if (dupRes.isDuplicate) {
      compositeScore = Math.min(compositeScore, 0.50)
      decision = "review"
      suggestedStatus = "pending_review"
      suggestedVerificationStatus = "pending_review"
    }
    // Circuit Breaker E: Severe missing critical fields
    else if (completeRes.score < 0.50 || (completeRes.check.critical && !completeRes.check.passed)) {
      compositeScore = Math.min(compositeScore, 0.45)
      decision = "hold"
      suggestedStatus = "discovered"
      suggestedVerificationStatus = "unverified"
    }
    // Decision based on Configurable Confidence Thresholds
    else if (compositeScore >= config.autoPublishThreshold) {
      // High Confidence -> Automatic Publication
      decision = "publish"
      suggestedStatus = "published"
      suggestedVerificationStatus = "verified"
    } else if (compositeScore >= config.adminReviewThreshold) {
      // Medium Confidence -> Admin Review
      decision = "review"
      suggestedStatus = "pending_review"
      suggestedVerificationStatus = "pending_review"
    } else {
      // Low Confidence -> Hold
      decision = "hold"
      suggestedStatus = "discovered"
      suggestedVerificationStatus = "unverified"
    }

    const sourceName =
      opportunity.source?.name ||
      (opportunity.source_url ? new URL(opportunity.source_url).hostname : "Direct Web")

    return {
      opportunityId: opportunity.id,
      passed: decision === "publish",
      confidenceScore: compositeScore,
      decision,
      suggestedStatus,
      suggestedVerificationStatus,
      signals,
      checks: allChecks,
      failureReasons,
      isExpired: deadlineRes.isExpired,
      isSpam: spamRes.isSpam,
      isDuplicate: dupRes.isDuplicate,
      verifiedAt: nowIso,
      lastVerifiedAt: nowIso,
      verifiedBy: context?.adminUserId || "system_verification_engine",
      sourceName,
      sourceUrl: opportunity.source_url || null,
      registrationUrl: opportunity.registration_url || null,
    }
  }

  /**
   * Sweeps opportunities and detects expired deadlines without deleting records.
   * "Do not immediately delete expired records. Keep them for historical analytics."
   */
  static async sweepAndExpireOpportunities(
    opportunities: Opportunity[],
    options?: {
      currentTime?: Date | string
      supabase?: any
    }
  ): Promise<ExpirationSweepResult> {
    const now = options?.currentTime ? new Date(options.currentTime).getTime() : Date.now()
    const nowIso = new Date(now).toISOString()

    const expiredOpportunities = opportunities.filter((opp) => {
      // Only process active/published/verified items
      if (opp.status === "expired" || opp.status === "rejected") {
        return false
      }

      if (!opp.registration_deadline) {
        return false
      }

      const deadline = new Date(opp.registration_deadline).getTime()
      return !isNaN(deadline) && deadline < now
    })

    const updatedIds = expiredOpportunities.map((o) => o.id)

    // Non-destructive update: update status in-place for active in-memory list
    expiredOpportunities.forEach((opp) => {
      opp.status = "expired"
      opp.is_expired = true
      opp.updated_at = nowIso
    })

    // If Supabase client provided, persist state changes to database
    if (options?.supabase && updatedIds.length > 0) {
      try {
        await options.supabase
          .from("opportunities")
          .update({
            status: "expired",
            is_expired: true,
            updated_at: nowIso,
          })
          .in("id", updatedIds)
      } catch (err) {
        console.error("Failed to persist expired opportunity sweep to database:", err)
      }
    }

    return {
      totalChecked: opportunities.length,
      expiredCount: updatedIds.length,
      updatedIds,
      retainedForAnalyticsCount: updatedIds.length,
      sweptAt: nowIso,
    }
  }

  /**
   * Final publication step of the verification pipeline:
   * Verified opportunity ──> Post generator ──> ASCI feed ──> Relevant users
   */
  static async publishVerifiedOpportunity(
    opportunity: Opportunity,
    options?: {
      supabase?: any
      candidateProfiles?: StudentRecommendationProfile[]
      persist?: boolean
    }
  ): Promise<{
    published: boolean
    postResult?: PostGenerationResult
    notificationResult?: NotificationDispatchResult
  }> {
    const nowIso = new Date().toISOString()
    opportunity.status = "published"
    opportunity.verification_status = "verified"
    opportunity.verified_at = nowIso
    opportunity.published_at = nowIso

    let postResult: PostGenerationResult | undefined
    let notificationResult: NotificationDispatchResult | undefined

    try {
      postResult = await OpportunityPostGenerator.generatePostForOpportunity(
        opportunity,
        { supabase: options?.supabase, persist: options?.persist }
      )
    } catch (err) {
      console.warn(`[OpportunityVerificationEngine] Failed to generate automatic post:`, err)
    }

    if (options?.candidateProfiles && options.candidateProfiles.length > 0) {
      try {
        notificationResult = await OpportunityNotificationEngine.notifyRelevantUsersForNewOpportunity(
          opportunity,
          options.candidateProfiles,
          { supabase: options?.supabase, persist: options?.persist }
        )
      } catch (err) {
        console.warn(`[OpportunityVerificationEngine] Failed to notify relevant users:`, err)
      }
    }

    return {
      published: true,
      postResult,
      notificationResult,
    }
  }
}
