import type {
  Opportunity,
  OpportunityStatus,
  VerificationStatus,
  OpportunityType,
  OpportunityMode,
} from "@/types/opportunities"
import type { DeduplicationMatchResult } from "../deduplication/types"

// -------------------------------------------------------------------
// 1. VERIFICATION SIGNAL SCORES (0.00 to 1.00)
// -------------------------------------------------------------------
export interface VerificationSignalScores {
  sourceReliability: number       // Trust rating of the originating platform/domain
  urlAccessibility: number        // HTTP reachability of source_url and registration_url
  freshness: number               // Recency of discovery and publication
  fieldCompleteness: number       // Proportion of required & enrichment fields filled
  crossSourceAgreement: number    // Corroboration across 2+ distinct source platforms
  deadlineValidity: number        // Logical chronology & future-dated deadline
  duplicateConfidence: number     // Assurance that the opportunity is unique or safely resolved
  spamSafety: number              // Heuristic assurance against phishing/crypto/scam text
}

// -------------------------------------------------------------------
// 2. INDIVIDUAL CHECK RESULT
// -------------------------------------------------------------------
export interface VerificationCheckItem {
  id: string
  name: string
  category: "url" | "deadline" | "organizer" | "completeness" | "spam" | "duplicate" | "source"
  passed: boolean
  score: number                   // 0.00 to 1.00
  critical: boolean               // If true, failure can force a HOLD or REJECTION
  message: string
  details?: Record<string, unknown>
}

// -------------------------------------------------------------------
// 3. PUBLICATION DECISION
// -------------------------------------------------------------------
export type PublicationDecision = "publish" | "review" | "hold"

// -------------------------------------------------------------------
// 4. VERIFICATION RESULT
// -------------------------------------------------------------------
export interface VerificationResult {
  opportunityId?: string
  passed: boolean
  confidenceScore: number         // Composite weighted confidence: 0.000 to 1.000
  decision: PublicationDecision
  suggestedStatus: OpportunityStatus
  suggestedVerificationStatus: VerificationStatus
  signals: VerificationSignalScores
  checks: VerificationCheckItem[]
  failureReasons: string[]
  isExpired: boolean
  isSpam: boolean
  isDuplicate: boolean
  verifiedAt: string              // ISO timestamp
  lastVerifiedAt: string          // ISO timestamp
  verifiedBy: string              // "system_verification_engine" or admin user UUID
  sourceName: string
  sourceUrl?: string | null
  registrationUrl?: string | null
}

// -------------------------------------------------------------------
// 5. THRESHOLD CONFIGURATION
// -------------------------------------------------------------------
export interface VerificationThresholdConfig {
  autoPublishThreshold: number    // Default: 0.82 (High confidence -> automatic publication)
  adminReviewThreshold: number    // Default: 0.55 (Medium confidence -> admin review; < 0.55 -> hold)
  signalWeights: {
    sourceReliability: number     // Default: 0.20
    urlAccessibility: number      // Default: 0.20
    deadlineValidity: number      // Default: 0.18
    fieldCompleteness: number     // Default: 0.15
    spamSafety: number            // Default: 0.10
    duplicateConfidence: number   // Default: 0.07
    freshness: number             // Default: 0.05
    crossSourceAgreement: number  // Default: 0.05
  }
}

export const DEFAULT_VERIFICATION_CONFIG: VerificationThresholdConfig = {
  autoPublishThreshold: 0.82,
  adminReviewThreshold: 0.55,
  signalWeights: {
    sourceReliability: 0.20,
    urlAccessibility: 0.20,
    deadlineValidity: 0.18,
    fieldCompleteness: 0.15,
    spamSafety: 0.10,
    duplicateConfidence: 0.07,
    freshness: 0.05,
    crossSourceAgreement: 0.05,
  },
}

// -------------------------------------------------------------------
// 6. VERIFICATION CONTEXT
// -------------------------------------------------------------------
export interface VerificationContext {
  currentTime?: Date | string
  config?: Partial<VerificationThresholdConfig>
  deduplicationResult?: DeduplicationMatchResult | null
  existingSources?: Array<{
    sourceName: string
    sourceUrl: string
    isCanonical: boolean
    discoveredAt?: string
  }>
  httpProber?: (url: string) => Promise<{ ok: boolean; status: number; latencyMs?: number }>
  adminUserId?: string
}

// -------------------------------------------------------------------
// 7. EXPIRATION SWEEP RESULT
// -------------------------------------------------------------------
export interface ExpirationSweepResult {
  totalChecked: number
  expiredCount: number
  updatedIds: string[]
  retainedForAnalyticsCount: number
  sweptAt: string
}
