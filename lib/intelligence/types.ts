import type {
  Opportunity,
  OpportunityType,
  OpportunityMode,
  OpportunityStatus,
  VerificationStatus,
  OpportunityPrize,
  OpportunityApplicationStage,
} from "@/types/opportunities"

// ==============================================================================
// 1. SOURCE CONNECTOR ABSTRACTION
// ==============================================================================

export interface DiscoveredRawItem {
  externalId: string
  sourceUrl: string
  title: string
  organizationName: string
  rawHtmlOrText: string
  discoveredAt: Date
  sourceSlug: string
  sourceType: "api" | "rss" | "crawler" | "manual"
  metadata?: Record<string, unknown>
}

export interface ConnectorSyncResult {
  sourceSlug: string
  itemsDiscovered: number
  itemsExtracted: number
  errorsCount: number
  durationMs: number
  timestamp: Date
  errorLog?: string[]
}

export interface SourceConnector {
  slug: string
  name: string
  baseUrl: string
  rateLimitPerMinute: number
  
  // Probe connector readiness
  healthCheck(): Promise<{ ok: boolean; status: number; latencyMs: number }>
  
  // Discover URLs / Feeds
  discoverFeed(): Promise<DiscoveredRawItem[]>
  
  // Deep extract raw content
  fetchDetail(sourceUrl: string): Promise<string>
}

// ==============================================================================
// 2. AI NORMALIZATION & EXTRACTION CONTRACT
// ==============================================================================

export interface ExtractedOpportunityPayload {
  title: string
  type: OpportunityType
  organizationName: string
  shortDescription?: string
  descriptionMarkdown?: string
  registrationUrl?: string
  location?: string
  country?: string
  city?: string
  mode: OpportunityMode
  
  // Timing
  startDate?: string
  endDate?: string
  registrationDeadline?: string
  
  // Targeting
  eligibility?: string
  skillsRequired: string[]
  technologies: string[]
  categories: string[]
  educationRequirements?: string[]
  experienceRequirements?: string
  department?: string
  employmentType?: string
  duration?: string
  postedAt?: string
  
  // Team & Structure
  teamSizeMin?: number
  teamSizeMax?: number
  
  // Rewards & Compensation
  prizePool?: number
  prizePoolCurrency?: string
  prizes?: OpportunityPrize[]
  salaryMin?: number
  salaryMax?: number
  salaryCurrency?: string
  stipendAmount?: number
  stipendCurrency?: string
  
  // Process
  applicationProcess?: OpportunityApplicationStage[]
  rules?: string
  problemStatement?: string
  
  // AI Confidence Breakdown
  confidenceScore: number // 0.00 to 1.00
  confidenceReasons: string[]
}

// ==============================================================================
// 3. DEDUPLICATION & FINGERPRINTING
// ==============================================================================

export interface DeduplicationMatch {
  isDuplicate: boolean
  matchedOpportunityId?: string
  similarityScore: number // 0.00 to 1.00
  matchReason?: "exact_url" | "exact_hash" | "fuzzy_company_title" | "none"
}

// ==============================================================================
// 4. VERIFICATION STATE MACHINE
// ==============================================================================

export interface VerificationCheckResult {
  passed: boolean
  httpStatus: number
  isUrlAlive: boolean
  confidenceScore: number
  suggestedStatus: OpportunityStatus
  suggestedVerification: VerificationStatus
  notes: string
}

// ==============================================================================
// 5. QUERY & FILTER OPTIONS
// ==============================================================================

export type DeadlineFilter = "closing_today" | "this_week" | "this_month" | "later"
export type SortOption = "recommended" | "deadline_soon" | "closing_soon" | "newest" | "best_match" | "popular" | "deadline" | "prize_pool" | "relevance"

export interface OpportunityQueryOptions {
  type?: OpportunityType | OpportunityType[]
  status?: OpportunityStatus
  verificationStatus?: VerificationStatus
  mode?: OpportunityMode | OpportunityMode[] | string | string[]
  skill?: string | string[]
  skills?: string[]
  technology?: string | string[]
  technologies?: string[]
  category?: string | string[]
  categories?: string[]
  country?: string
  city?: string
  location?: string
  department?: string
  employmentType?: string
  duration?: string
  eligibility?: string
  experienceLevel?: string
  deadlineFilter?: DeadlineFilter
  organization?: string
  search?: string
  featuredOnly?: boolean
  excludeExpired?: boolean
  limit?: number
  offset?: number
  sort?: SortOption
  sortBy?: SortOption
  sortOrder?: "asc" | "desc"
}

export interface OpportunityPaginatedResult {
  opportunities: Opportunity[]
  totalCount: number
  page: number
  limit: number
  hasMore: boolean
}
