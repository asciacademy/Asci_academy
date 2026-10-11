import type { Opportunity } from "@/types/opportunities"
import { OpportunityMatchingEngine } from "./matching-engine"
import type {
  OpportunityFeedSections,
  OpportunityRecommendation,
  StudentRecommendationProfile,
} from "./types"

export interface FeedBuilderOptions {
  sectionLimit?: number
}

/**
 * Builds structured, personalized opportunity feed sections for student discovery.
 * Ensures the student is never overwhelmed with dozens of cards by strictly prioritizing relevance.
 */
export class OpportunityFeedBuilder {
  /**
   * Partition and organize opportunities into the personalized sections:
   * 1. Best role matches
   * 2. Internships
   * 3. Closing soon
   * 4. Based on your skills
   * 5. Based on your learning
   * 6. Companies you may be interested in
   */
  public static buildFeed(
    student: StudentRecommendationProfile,
    allOpportunities: Opportunity[],
    options: FeedBuilderOptions = {}
  ): OpportunityFeedSections {
    const limit = options.sectionLimit ?? 4
    const nowMs = Date.now()

    // Filter active non-expired opportunities
    const activeOpps = allOpportunities.filter((opp) => {
      if (opp.status === "expired" || opp.is_expired) return false
      if (opp.registration_deadline) {
        const d = new Date(opp.registration_deadline).getTime()
        if (!isNaN(d) && d < nowMs) return false
      }
      return true
    })

    // Score all opportunities through explainable matching engine
    const rankedRecommendations: OpportunityRecommendation[] =
      OpportunityMatchingEngine.rankOpportunities(student, activeOpps, {
        minScore: 10,
        limit: 50,
      })

    // -------------------------------------------------------------------------
    // 1. BEST ROLE MATCHES (Direct alignment with student's target roles)
    // -------------------------------------------------------------------------
    const bestRoleMatches = rankedRecommendations
      .filter((rec) => rec.ruleContributions.target_role > 0 || rec.matchDetails.targetRoleMatch)
      .slice(0, limit)

    // -------------------------------------------------------------------------
    // 2. INTERNSHIPS (Personalized internship cohorts)
    // -------------------------------------------------------------------------
    const internships = rankedRecommendations
      .filter((rec) => rec.opportunity.type === "internship")
      .slice(0, limit)

    // -------------------------------------------------------------------------
    // 3. CLOSING SOON (Imminent deadlines in next 7-14 days, sorted ascending)
    // -------------------------------------------------------------------------
    const closingSoon = activeOpps
      .filter((opp) => {
        if (!opp.registration_deadline) return false
        const d = new Date(opp.registration_deadline).getTime()
        const diff = d - nowMs
        return diff > 0 && diff <= 14 * 24 * 60 * 60 * 1000
      })
      .sort((a, b) => {
        const da = new Date(a.registration_deadline!).getTime()
        const db = new Date(b.registration_deadline!).getTime()
        return da - db
      })
      .slice(0, limit)

    // Fallback if none in 14 days: take closest upcoming deadlines
    if (closingSoon.length === 0) {
      const upcoming = activeOpps
        .filter((opp) => opp.registration_deadline && new Date(opp.registration_deadline).getTime() > nowMs)
        .sort((a, b) => new Date(a.registration_deadline!).getTime() - new Date(b.registration_deadline!).getTime())
        .slice(0, limit)
      closingSoon.push(...upcoming)
    }

    // -------------------------------------------------------------------------
    // 4. BASED ON YOUR SKILLS (Driven by core programming languages and frameworks)
    // -------------------------------------------------------------------------
    const basedOnYourSkills = rankedRecommendations
      .filter((rec) => rec.ruleContributions.skill_match >= 14 || rec.matchDetails.matchedSkills.length >= 2)
      .slice(0, limit)

    // -------------------------------------------------------------------------
    // 5. BASED ON YOUR LEARNING (Directly tied to enrolled/completed curriculum courses)
    // -------------------------------------------------------------------------
    const basedOnYourLearning = rankedRecommendations
      .filter((rec) => rec.ruleContributions.learning_match > 0 || rec.matchDetails.matchedCourses.length > 0)
      .slice(0, limit)

    // -------------------------------------------------------------------------
    // 6. COMPANIES YOU MAY BE INTERESTED IN (At Google, Razorpay, Zerodha, etc.)
    // -------------------------------------------------------------------------
    const companiesOfInterest = rankedRecommendations
      .filter((rec) => rec.ruleContributions.company_affinity > 0)
      .slice(0, limit)

    // Fallback for companies of interest if student has no target company matches yet:
    if (companiesOfInterest.length === 0) {
      const topCompanyOpps = rankedRecommendations
        .filter((rec) => rec.opportunity.company?.name || rec.opportunity.organizer?.name)
        .slice(0, limit)
      companiesOfInterest.push(...topCompanyOpps)
    }

    // Overall Top Recommendations
    const recommendedForYou = rankedRecommendations.slice(0, limit)

    // Newest Opportunities (sorted by publication timestamp)
    const newOpportunities = [...activeOpps]
      .sort((a, b) => {
        const da = new Date(a.published_at || a.discovered_at || 0).getTime()
        const db = new Date(b.published_at || b.discovered_at || 0).getTime()
        return db - da
      })
      .slice(0, limit)

    // Popular Opportunities (sorted by engagement score)
    const popular = [...activeOpps]
      .sort((a, b) => {
        const scoreA = (a.views_count || 0) + (a.saves_count || 0) * 3 + (a.applicants_count || 0) * 5
        const scoreB = (b.views_count || 0) + (b.saves_count || 0) * 3 + (b.applicants_count || 0) * 5
        return scoreB - scoreA
      })
      .slice(0, limit)

    return {
      recommendedForYou,
      bestRoleMatches,
      internships,
      closingSoon,
      basedOnYourSkills,
      basedOnYourLearning,
      companiesOfInterest,
      newOpportunities,
      popular,
    }
  }
}
