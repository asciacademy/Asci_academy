/**
 * Target Job & Keyword Taxonomy Types
 * Structured definition of jobs, categorized requirements, and evidence levels.
 */

export type KeywordPriority = "Required" | "Preferred" | "Domain" | "Behavioral" | "Technical Concept"

export type EvidenceStatus = "Matched" | "Weak Evidence" | "Missing"

export interface CategorizedKeyword {
  id: string
  name: string
  category: KeywordPriority
  evidence: EvidenceStatus
  contextFound?: string
  importance: "High" | "Medium" | "Low"
  recommendation: string
  actionableStep?: string
}

export interface JobTarget {
  id: string
  title: string
  company: string
  location: string
  tier: "Tier 1 Tech" | "Top Fintech" | "Unicorn" | "High Growth Startup"
  experienceLevel: "Internship" | "New Grad" | "Mid-Level" | "Senior"
  description: string
  requiredSkills: string[]
  preferredSkills: string[]
  domainTerms: string[]
  behavioralSignals: string[]
  technicalConcepts: string[]
  responsibilities: string[]
}

export interface JobMatchReport {
  targetJob: JobTarget
  matchScore: number // 0-100
  overallAssessment: "Strong Match" | "Moderate Match" | "Gaps Detected"
  matchedKeywords: CategorizedKeyword[]
  missingKeywords: CategorizedKeyword[]
  weakEvidenceKeywords: CategorizedKeyword[]
  requiredSkillsMatchPercent: number
  preferredSkillsMatchPercent: number
  technicalConceptsMatchPercent: number
  keyRecommendations: string[]
}
