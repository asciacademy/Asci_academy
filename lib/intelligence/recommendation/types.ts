import type { Opportunity, OpportunityType } from "@/types/opportunities"

/**
 * Normalized student learning & career profile used by the recommendation engine.
 * Captures all 12 key inputs connecting Career Intelligence with Opportunity Intelligence.
 */
export interface StudentRecommendationProfile {
  userId?: string
  name?: string
  // 1. Target Role
  targetRoles: string[]
  // 2. Skills
  skills: string[]
  // 3. Education
  education?: {
    degree?: string
    field?: string
    graduationYear?: number
    college?: string
    cgpa?: string
  } | null
  // 4. Experience
  experience?: Array<{
    company?: string
    role?: string
    responsibilities?: string[]
    technologies?: string[]
  }>
  // 5. Technologies
  technologies: string[]
  // 6. Location
  location?: {
    city?: string
    country?: string
    preferredLocations?: string[]
  } | null
  // 7. Work mode
  preferredWorkModes: string[] // e.g. "remote", "hybrid", "in-office"
  // 8. Career interests
  careerInterests: string[]
  // 9. Opportunity type
  preferredTypes: OpportunityType[]
  // 10. Eligibility
  eligibility?: {
    minDegree?: string
    graduationYears?: number[]
    minCgpa?: number
  }
  // 11. Resume evidence
  resumeEvidence?: {
    skills: string[]
    projects: Array<{ title: string; technologies: string[]; impact?: string }>
    certifications: string[]
  }
  // 12. Learning progress
  courseProgress: Array<{
    courseSlug: string
    title: string
    category?: string
    progressPercent: number
    brand?: string
  }>
  // Additional affinities
  targetCompanies: string[]
  learningPaths: string[]
  interests: string[]
  previousBookmarks: string[]
  previousApplications: string[]
  careerGoals: string[]
}

/**
 * Individual transparent rule contribution
 */
export type MatchRuleType =
  | "target_role"
  | "skill_match"
  | "technology_match"
  | "experience_proof"
  | "learning_match"
  | "career_interest"
  | "eligibility"
  | "location"
  | "work_mode"
  | "company_affinity"
  | "opportunity_type"
  | "deadline_proximity"

export interface RuleMatchDetail {
  rule: MatchRuleType
  score: number
  maxScore: number
  matchedItems: string[]
  reason: string
}

/**
 * Human-interpretable match labels (strictly no fake precision like "97.43%")
 */
export type MatchLabel =
  | "Strong match"
  | "Good match"
  | "Some requirements missing"
  | "Needs improvement"
  | "Matches your skills"
  | "Based on your learning"

export interface MatchExplanation {
  primary: string // e.g. "Recommended because you are targeting AI Engineering and have Python + Machine Learning experience."
  label: MatchLabel
  matchedSkills: string[]
  missingSkills: string[] // Gaps: asked in listing, but not demonstrated in profile
  matchedTechnologies: string[]
  matchedCourses: string[]
  targetRoleMatch?: string
  gapWarning?: string // e.g. "This role matches your target career, but the listing asks for PyTorch, which is not currently demonstrated in your profile."
  details: string[]
}

/**
 * Scored & explained recommendation
 */
export interface OpportunityRecommendation {
  opportunity: Opportunity
  score: number
  matchLabel: MatchLabel
  explanation: string
  matchDetails: MatchExplanation
  ruleContributions: Record<MatchRuleType, number>
  isBookmarked: boolean
  isApplied: boolean
}

/**
 * Structured feed sections for student opportunity discovery and dashboard
 */
export interface OpportunityFeedSections {
  recommendedForYou: OpportunityRecommendation[]
  bestRoleMatches: OpportunityRecommendation[]
  internships: OpportunityRecommendation[]
  closingSoon: Opportunity[]
  basedOnYourSkills: OpportunityRecommendation[]
  basedOnYourLearning: OpportunityRecommendation[]
  companiesOfInterest: OpportunityRecommendation[]
  newOpportunities?: Opportunity[]
  popular?: Opportunity[]
}
