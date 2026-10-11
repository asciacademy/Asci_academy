/**
 * Recommendation Types
 * Decision-support models ranked by (Impact × Relevance × Confidence) / Effort.
 */

export type RecommendationPriority = "HIGH IMPACT" | "MEDIUM" | "POLISH"
export type EffortRating = "Low" | "Medium" | "High"
export type ImpactRating = "High" | "Medium" | "Low"
export type ConfidenceRating = "High" | "Very High" | "Moderate"

export interface PrioritizedRecommendation {
  id: string
  rank: number
  title: string
  priority: RecommendationPriority
  impact: ImpactRating
  effort: EffortRating
  confidence: ConfidenceRating
  scoreValue: number // Calculated rank weight: Impact * Relevance * Confidence / Effort
  category:
    | "Quantified Impact"
    | "Distributed Systems Depth"
    | "Testing & Reliability"
    | "ATS Formatting Risk"
    | "Keyword Alignment"
    | "Summary Clarity"
  problem: string
  whyItMatters: string
  evidence: string
  suggestedAction: string
  expectedEffect: string
  targetSection?: string
  targetItemId?: string
  targetBulletId?: string
  quickActionLabel: "Fix Now" | "Review" | "Add Metric" | "Apply Rewrite"
  suggestedBulletRewrite?: {
    original: string
    suggested: string
    rationale: string
    missingProofPrompt?: string
  }
}
