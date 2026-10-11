import type {
  Opportunity,
  OpportunitySourceMap,
  OpportunityVersion,
} from "@/types/opportunities"
import type { NormalizedOpportunityData } from "../normalization/types"

export type MatchLevel = "exact" | "strong" | "possible" | "different"

export interface DeduplicationSignalScores {
  urlScore: number // 0.00 to 1.00 (canonical URL match)
  registrationUrlScore: number // 0.00 to 1.00
  sourceIdScore: number // 0.00 to 1.00 (external platform ID)
  titleScore: number // 0.00 to 1.00 (fuzzy & token similarity)
  organizerScore: number // 0.00 to 1.00
  datesScore: number // 0.00 to 1.00
  locationScore: number // 0.00 to 1.00
  prizeScore: number // 0.00 to 1.00
  descriptionScore: number // 0.00 to 1.00
}

export interface DeduplicationMatchResult {
  matchedOpportunityId: string | null
  matchedOpportunity?: Opportunity | NormalizedOpportunityData | null
  matchLevel: MatchLevel
  compositeScore: number // 0.00 to 1.00
  signalScores: DeduplicationSignalScores
  matchReasons: string[]
  requiresReview: boolean // true if "possible" match level
}

export interface CandidateOpportunityInput {
  id?: string
  sourceId?: string
  sourceName?: string
  sourceUrl?: string | null
  registrationUrl?: string | null
  externalId?: string | null
  title: string
  organizerName?: string | null
  description?: string | null
  startDate?: string | null
  endDate?: string | null
  registrationDeadline?: string | null
  location?: string | null
  city?: string | null
  country?: string | null
  mode?: string | null
  prizePool?: number | null
  prizePoolCurrency?: string | null
  skills?: string[]
  technologies?: string[]
  categories?: string[]
  contentHash?: string | null
  rawPayload?: Record<string, unknown>
}

export interface MergeReviewRecord {
  id: string
  primaryOpportunityId: string
  primaryOpportunityTitle: string
  candidateOpportunityId?: string | null
  candidateSourceUrl: string
  candidateTitle: string
  candidatePayload: Record<string, unknown>
  matchLevel: MatchLevel
  similarityScore: number
  signalScores: DeduplicationSignalScores
  status: "pending" | "merged" | "kept_separate" | "review_later"
  reviewedBy?: string | null
  reviewedAt?: string | null
  notes?: string | null
  createdAt: string
  updatedAt: string
}

export interface OpportunityMergeResult {
  primaryOpportunityId: string
  versionCreated: OpportunityVersion
  sourceMapped: OpportunitySourceMap
  updatedOpportunity: Opportunity | NormalizedOpportunityData
  fieldsUpdated: string[]
}
