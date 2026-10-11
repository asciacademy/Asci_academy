import {
  normalizeUrlForComparison,
  calculateTitleSimilarity,
  calculateOrganizerSimilarity,
  calculateDateSimilarity,
  calculateLocationSimilarity,
  calculatePrizeSimilarity,
  cleanAndTokenize,
  jaccardSimilarity,
} from "./similarity"
import type {
  CandidateOpportunityInput,
  DeduplicationMatchResult,
  DeduplicationSignalScores,
  MatchLevel,
} from "./types"

/**
 * Opportunity Deduplication Matcher.
 *
 * Compares an incoming candidate opportunity against existing records using multiple signals:
 * - Canonical & Registration URLs
 * - Source External IDs
 * - Title Fuzzy & Token Similarity
 * - Organizer & Company Names
 * - Dates (Start, End, Deadline)
 * - Location & Mode (Online vs In-Person cities)
 * - Prize Pool & Currency
 * - Description Shingle Similarity
 */
export class OpportunityDeduplicationMatcher {
  /**
   * Evaluate multi-signal match between two opportunity records.
   */
  public static compareOpportunities(
    candidate: CandidateOpportunityInput,
    existing: any
  ): DeduplicationMatchResult {
    const reasons: string[] = []

    // 1. URL Matching (Canonical & Registration)
    const normCandUrl = normalizeUrlForComparison(candidate.sourceUrl)
    const normExistUrl = normalizeUrlForComparison(existing.source_url || existing.sourceUrl)
    const urlScore = normCandUrl && normExistUrl && normCandUrl === normExistUrl ? 1.0 : 0.0
    if (urlScore === 1.0) {
      reasons.push("Exact canonical URL match")
    }

    const normCandReg = normalizeUrlForComparison(candidate.registrationUrl)
    const normExistReg = normalizeUrlForComparison(existing.registration_url || existing.registrationUrl)
    const registrationUrlScore = normCandReg && normExistReg && normCandReg === normExistReg ? 1.0 : 0.0
    if (registrationUrlScore === 1.0) {
      reasons.push("Exact registration URL match")
    }

    // 2. Source ID & Content Hash Matching
    let sourceIdScore = 0.0
    const candExtId = candidate.externalId
    const existExtId = existing.external_id || existing.externalId
    const candSource = candidate.sourceId || candidate.sourceName
    const existSource = existing.source_id || existing.source
    if (candExtId && existExtId && candSource && existSource && candSource === existSource && candExtId === existExtId) {
      sourceIdScore = 1.0
      reasons.push("Matching source platform external ID")
    }

    const contentHashMatch =
      candidate.contentHash &&
      existing.content_hash &&
      candidate.contentHash === existing.content_hash

    if (contentHashMatch) {
      reasons.push("Identical content hash")
    }

    // Check for immediate EXACT MATCH shortcut
    if (urlScore === 1.0 || registrationUrlScore === 1.0 || sourceIdScore === 1.0 || contentHashMatch) {
      const signals: DeduplicationSignalScores = {
        urlScore,
        registrationUrlScore,
        sourceIdScore,
        titleScore: 1.0,
        organizerScore: 1.0,
        datesScore: 1.0,
        locationScore: 1.0,
        prizeScore: 1.0,
        descriptionScore: 1.0,
      }

      return {
        matchedOpportunityId: existing.id || null,
        matchedOpportunity: existing,
        matchLevel: "exact",
        compositeScore: 1.0,
        signalScores: signals,
        matchReasons: reasons,
        requiresReview: false,
      }
    }

    // 3. Title Similarity (Token Jaccard + N-Gram + Edit distance)
    const existingTitle = existing.title || ""
    const titleScore = calculateTitleSimilarity(candidate.title, existingTitle)
    if (titleScore > 0.8) {
      reasons.push(`High title similarity (${Math.round(titleScore * 100)}%)`)
    }

    // 4. Organizer Similarity
    const existingOrganizer = existing.organizerName || existing.organizer?.name || existing.company?.name || null
    const organizerScore = calculateOrganizerSimilarity(candidate.organizerName, existingOrganizer)
    if (organizerScore >= 0.8) {
      reasons.push("Matching organizer")
    }

    // 5. Dates & Deadlines Similarity
    const candStartDate = candidate.startDate || candidate.registrationDeadline
    const existStartDate = existing.start_date || existing.startDate || existing.registration_deadline
    const datesScore = calculateDateSimilarity(candStartDate, existStartDate)

    // 6. Location & Mode
    const locationScore = calculateLocationSimilarity(
      candidate.mode,
      existing.mode,
      candidate.city,
      existing.city
    )

    // 7. Prize Pool Similarity
    const prizeScore = calculatePrizeSimilarity(
      candidate.prizePool,
      existing.prize_pool !== undefined ? existing.prize_pool : existing.prizePool,
      candidate.prizePoolCurrency || "INR",
      existing.prize_pool_currency || existing.prizePoolCurrency || "INR"
    )

    // 8. Description Shingle Similarity
    const tokensCandDesc = cleanAndTokenize(candidate.description)
    const tokensExistDesc = cleanAndTokenize(existing.description)
    const descriptionScore = jaccardSimilarity(tokensCandDesc, tokensExistDesc)

    const signalScores: DeduplicationSignalScores = {
      urlScore,
      registrationUrlScore,
      sourceIdScore,
      titleScore,
      organizerScore,
      datesScore,
      locationScore,
      prizeScore,
      descriptionScore,
    }

    // HARD CONFLICT OVERRIDE:
    // If dates are in completely different calendar years, they cannot be the same recurring edition.
    if (candStartDate && existStartDate) {
      const yearA = new Date(candStartDate).getFullYear()
      const yearB = new Date(existStartDate).getFullYear()
      if (!isNaN(yearA) && !isNaN(yearB) && yearA !== yearB) {
        return {
          matchedOpportunityId: null,
          matchedOpportunity: null,
          matchLevel: "different",
          compositeScore: 0.15,
          signalScores,
          matchReasons: ["Different calendar years - distinct event editions"],
          requiresReview: false,
        }
      }
    }

    // Composite Weighted Calculation
    // Title (35%), Organizer (20%), Dates (15%), Location (10%), Prize (10%), Description (10%)
    const compositeScore = Math.round(
      (titleScore * 0.35 +
        organizerScore * 0.20 +
        datesScore * 0.15 +
        locationScore * 0.10 +
        prizeScore * 0.10 +
        descriptionScore * 0.10) *
        1000
    ) / 1000

    // Determine Matching Level based on configured thresholds
    let matchLevel: MatchLevel = "different"
    let requiresReview = false

    if (compositeScore >= 0.78) {
      matchLevel = "strong"
      requiresReview = false
      reasons.push("Strong multi-signal convergence")
    } else if (compositeScore >= 0.48) {
      matchLevel = "possible"
      // CRITICAL REQUIREMENT: "Possible matches should go to admin review rather than being automatically merged."
      requiresReview = true
      reasons.push("Possible duplicate: requires manual admin review")
    } else {
      matchLevel = "different"
      requiresReview = false
    }

    return {
      matchedOpportunityId: matchLevel !== "different" ? (existing.id || null) : null,
      matchedOpportunity: matchLevel !== "different" ? existing : null,
      matchLevel,
      compositeScore,
      signalScores,
      matchReasons: reasons,
      requiresReview,
    }
  }

  /**
   * Find the best matching opportunity from a list of existing opportunities.
   */
  public static findBestMatch(
    candidate: CandidateOpportunityInput,
    existingOpportunities: any[]
  ): DeduplicationMatchResult {
    if (!existingOpportunities || existingOpportunities.length === 0) {
      return {
        matchedOpportunityId: null,
        matchLevel: "different",
        compositeScore: 0.0,
        signalScores: {
          urlScore: 0,
          registrationUrlScore: 0,
          sourceIdScore: 0,
          titleScore: 0,
          organizerScore: 0,
          datesScore: 0,
          locationScore: 0,
          prizeScore: 0,
          descriptionScore: 0,
        },
        matchReasons: ["No existing opportunities to compare"],
        requiresReview: false,
      }
    }

    let bestMatch: DeduplicationMatchResult | null = null

    for (const existing of existingOpportunities) {
      const match = OpportunityDeduplicationMatcher.compareOpportunities(candidate, existing)

      // Immediate return on exact match
      if (match.matchLevel === "exact") {
        return match
      }

      if (!bestMatch || match.compositeScore > bestMatch.compositeScore) {
        bestMatch = match
      }
    }

    return (
      bestMatch || {
        matchedOpportunityId: null,
        matchLevel: "different",
        compositeScore: 0.0,
        signalScores: {
          urlScore: 0,
          registrationUrlScore: 0,
          sourceIdScore: 0,
          titleScore: 0,
          organizerScore: 0,
          datesScore: 0,
          locationScore: 0,
          prizeScore: 0,
          descriptionScore: 0,
        },
        matchReasons: ["No match found"],
        requiresReview: false,
      }
    )
  }
}
