import { z } from "zod"

// -------------------------------------------------------------------
// 1. DOMAIN ENUMS & UNION TYPES
// -------------------------------------------------------------------

export type OpportunityType =
  | "hackathon"
  | "competition"
  | "internship"
  | "job"
  | "event"
  | "scholarship"
  | "fellowship"
  | "grant"
  | "hiring_challenge"
  | "learning_program"
  | "project"
  | "research"
  | "open_source"
  | "mentorship"

// -------------------------------------------------------------------
// ASCI REAL-TIME OPPORTUNITY INTELLIGENCE (Phase 5 Canonical Schema)
// -------------------------------------------------------------------
export interface AsciOpportunityModel {
  id: string
  source: string              // e.g. "Unstop", "LinkedIn", "Lever", "Greenhouse", "Devpost", "GitHub", "Direct"
  source_url: string          // Canonical entry on external platform
  source_id: string           // External unique identifier
  organization: string        // Company / university / sponsor
  title: string
  description: string
  location: string
  remote: boolean             // Boolean flag for remote work
  eligibility: string
  skills: string[]
  deadline: string            // ISO timestamp
  application_url: string
  fetched_at: string          // ISO timestamp
  last_verified_at: string    // ISO timestamp
  status: "active" | "expired" | "closed" | "draft"

  // Extended properties for deep discovery & matching
  type?: OpportunityType
  deadlines?: {
    registration_deadline?: string | null
    application_deadline?: string | null
    submission_deadline?: string | null
    interview_date?: string | null
  }
  matchExplanation?: {
    score: number
    matchedSkills: string[]
    missingSkills: string[]
    reasons: string[]
  }
}

export type OpportunityMode = "online" | "hybrid" | "in-person"

export type OpportunityStatus =
  | "discovered"
  | "processing"
  | "pending_review"
  | "verified"
  | "published"
  | "updated"
  | "closed"
  | "expired"
  | "rejected"

export type VerificationStatus =
  | "unverified"
  | "pending_review"
  | "verified"
  | "rejected"

export type SourceType =
  | "API"
  | "RSS"
  | "SITEMAP"
  | "WEB_PAGE"
  | "WEB_DIRECTORY"
  | "MANUAL"
  | "api"
  | "rss"
  | "crawler"
  | "manual"

// -------------------------------------------------------------------
// RAW OPPORTUNITY (Source-Independent Ingestion Payload)
// -------------------------------------------------------------------
export interface RawOpportunity {
  source: string // Connector identifier / provider name
  sourceUrl: string // Canonical entry point on source platform
  title: string
  description: string
  url: string // Direct link to opportunity / application
  image?: string | null
  organization: string
  rawContent: string // Cleaned HTML, Markdown, or raw text content
  discoveredAt: string // ISO timestamp

  // Optional source-inferred hints (for normalization engine)
  typeHint?: OpportunityType
  deadline?: string | null
  location?: string | null
  mode?: OpportunityMode
  reward?: string | null
  department?: string | null
  employmentType?: string | null
  duration?: string | null
  postedAt?: string | null
  tags?: string[]
  metadata?: Record<string, unknown>
}

// -------------------------------------------------------------------
// CONNECTOR HEALTH & AUDIT
// -------------------------------------------------------------------
export interface SourceHealth {
  ok: boolean
  status: number | "HEALTHY" | "DEGRADED" | "DOWN"
  latencyMs: number
  lastCheckedAt: string
  message?: string
}

export interface SyncExecutionLog {
  sourceId: string
  started: string
  items_discovered: number
  items_failed: number
  duration: number // in ms
  error: string | null
  completedAt?: string
}

// -------------------------------------------------------------------
// CONNECTOR CONTRACT
// -------------------------------------------------------------------
export interface OpportunitySourceConnector {
  id: string
  name: string
  type: SourceType
  baseUrl?: string
  priority?: number
  rateLimitPerMinute?: number
  enabled?: boolean

  discover(): Promise<RawOpportunity[]>
  fetchDetails(url: string): Promise<RawOpportunity | null>
  healthCheck(): Promise<SourceHealth>
}

// -------------------------------------------------------------------
// DISCOVERY QUEUE & ENGINE CONTRACTS
// -------------------------------------------------------------------
export type QueueItemStatus = "pending" | "processing" | "completed" | "failed"

export type CrawlFrequency =
  | "15 minutes"
  | "30 minutes"
  | "1 hour"
  | "6 hours"
  | "12 hours"
  | "24 hours"
  | string

export interface DiscoveryQueueItem {
  id: string
  source: string
  source_url: string
  external_id?: string | null
  title: string
  raw_payload: RawOpportunity
  status: QueueItemStatus
  attempt_count: number
  max_attempts: number
  last_error?: string | null
  next_attempt_at: string
  discovered_at: string
  processed_at?: string | null
  created_at: string
  updated_at: string
}

export interface DiscoverySyncRun {
  id: string
  trigger_type: "scheduled" | "manual" | "cron" | "event"
  sources_processed: number
  items_discovered: number
  items_queued: number
  items_failed: number
  processing_duration_ms: number
  status: "running" | "completed" | "failed" | "partial"
  error_log?: Array<{ sourceId?: string; error: string; timestamp: string }>
  source_breakdown?: Array<{
    sourceId: string
    itemsDiscovered: number
    itemsQueued: number
    error?: string | null
  }>
  started_at: string
  completed_at?: string | null
}

export interface DiscoveryStats {
  sourcesProcessed: number
  itemsDiscovered: number
  itemsQueued: number
  itemsFailed: number
  processingDurationMs: number
}

export interface DiscoveryCycleResult extends DiscoveryStats {
  runId?: string
  status: "completed" | "partial" | "failed"
  sourcesBreakdown: Array<{
    sourceId: string
    itemsDiscovered: number
    itemsQueued: number
    error?: string | null
    status: "success" | "error" | "skipped"
  }>
  queuedItems: RawOpportunity[]
}


export type SalaryPeriod = "year" | "month" | "week" | "hour" | "one-time"

export type StipendPeriod = "month" | "week" | "day" | "one-time"

export type OpportunityEventType =
  | "milestone"
  | "round_start"
  | "submission_deadline"
  | "webinar"
  | "interview"
  | "result"

export type OpportunityPostType =
  | "new_opportunity"
  | "deadline_extended"
  | "prize_updated"
  | "eligibility_updated"
  | "mode_updated"
  | "cancelled"
  | "update"
  | "announcement"
  | "discussion"
  | "teammate_search"
  | "qa"

export type OpportunityNotificationType =
  | "new_match"
  | "deadline_changed"
  | "deadline_approaching"
  | "new_internship"
  | "new_hackathon"
  | "new_competition"
  | "new_job"
  | "status_changed"
  | "application_update"
  | "system"

export type OpportunityReportReason =
  | "expired_early"
  | "broken_link"
  | "incorrect_compensation"
  | "scam_or_misleading"
  | "duplicate"
  | "other"

// -------------------------------------------------------------------
// 2. STRUCTURAL DATA INTERFACES
// -------------------------------------------------------------------

export interface OpportunityPrize {
  rank: number
  title: string
  amount: number
  currency: string
  perks?: string[]
}

export interface OpportunityApplicationStage {
  step: number
  title: string
  description?: string
  duration?: string
  type?: "quiz" | "code_test" | "prototype" | "interview" | "review"
}

export interface OpportunityJudgingCriterion {
  name: string
  weight?: number // Percentage 0 - 100
  description: string
}

// -------------------------------------------------------------------
// 3. CORE ENTITY: OPPORTUNITY
// -------------------------------------------------------------------

export interface Opportunity {
  id: string
  type: OpportunityType
  title: string
  slug: string
  description: string | null
  short_description: string | null

  // Relationships
  organizer_id?: string | null
  company_id?: string | null
  source_id?: string | null

  // Joins (populated when querying relations)
  company?: Partial<OpportunityCompany> | null
  organizer?: Partial<OpportunityCompany> | null
  source?: Partial<OpportunitySource> | null

  // URLs & Assets
  source_url: string | null
  registration_url: string | null
  logo_url: string | null
  banner_url: string | null

  // Location & Mode
  location: string | null
  country: string
  city: string | null
  mode: OpportunityMode
  work_mode?: OpportunityMode
  remote?: boolean

  // Career Attributes (Jobs & Internships)
  role?: string | null
  department?: string | null
  employment_type?: string | null
  duration?: string | null
  posted_at?: string | null
  experience?: string | null
  salary?: string | null
  stipend?: string | null
  education?: string[]
  application_deadline?: string | null
  application_url?: string | null

  // Dates & Lifecycle
  start_date?: string | null
  end_date?: string | null
  registration_deadline?: string | null
  expires_at?: string | null
  is_expired?: boolean
  fetched_at?: string | null
  deadlines?: {
    registration_deadline?: string | null
    application_deadline?: string | null
    submission_deadline?: string | null
    interview_date?: string | null
  }
  match_explanation?: {
    score: number
    matchedSkills: string[]
    missingSkills: string[]
    reasons: string[]
  }
  why_recommended?: string | null
  match_score?: number | null
  responsibilities?: string[] | string | null
  timeline?: Array<{ date: string; label: string }> | null

  // Requirements & Tagging
  eligibility?: string | null
  education_requirements: string[]
  experience_requirements?: string | null
  skills: string[]
  technologies: string[]
  categories: string[]

  // Team Structure
  team_size_min?: number
  team_size_max?: number

  // Financials & Rewards
  prize_pool?: number | null
  prize_pool_currency?: string
  prizes?: OpportunityPrize[]

  salary_min?: number | null
  salary_max?: number | null
  salary_currency?: string
  salary_period?: SalaryPeriod
  stipend_amount?: number | null
  stipend_currency?: string
  stipend_period?: StipendPeriod

  // Rules & Process
  application_process?: OpportunityApplicationStage[]
  rules?: string | null
  judging_criteria?: OpportunityJudgingCriterion[]
  problem_statement?: string | null

  // Status & Verification
  status: OpportunityStatus
  verification_status: VerificationStatus
  verification_confidence: number
  verified_at?: string | null
  verified_by?: string | null
  verification_notes?: string | null
  last_verified_at?: string | null

  // Fingerprint & Operational Tracking
  content_hash?: string | null
  featured?: boolean
  views_count?: number
  saves_count?: number
  applicants_count?: number

  discovered_at?: string
  published_at?: string | null
  updated_at?: string
  created_at?: string
  version_number?: number
  latest_change_type?: string | null
  latest_change_summary?: string | null
  latest_change_at?: string | null
}

// -------------------------------------------------------------------
// 4. NORMALIZED AUXILIARY ENTITIES
// -------------------------------------------------------------------

export interface OpportunityCompany {
  id: string
  name: string
  slug: string
  logo_url: string | null
  website_url: string | null
  description: string | null
  industry: string | null
  headquarters: string | null
  is_verified: boolean
  created_at: string
  updated_at: string
}

export interface OpportunitySource {
  id: string
  name: string
  slug: string
  type: SourceType
  base_url: string
  source_url: string | null
  connector_type: string
  enabled: boolean
  priority: number
  crawl_frequency: string
  rate_limit_per_minute: number
  last_run: string | null
  next_run: string | null
  terms_url: string | null
  robots_url: string | null
  headers_config?: Record<string, unknown>
  auth_config?: Record<string, unknown>
  last_synced_at: string | null
  last_success_at: string | null
  last_error_at: string | null
  last_error_message: string | null
  created_at: string
  updated_at: string
}

export interface OpportunitySourceMap {
  id: string
  opportunity_id: string
  source_id: string
  external_id: string | null
  source_url: string
  raw_data?: Record<string, unknown> | null
  is_canonical: boolean
  last_crawled_at: string
  http_status: number
  content_hash: string | null
  created_at: string
}

export interface OpportunityVersion {
  id: string
  opportunity_id: string
  version_number: number
  changed_fields: string[]
  diff_summary: Record<string, unknown>
  snapshot: Partial<Opportunity>
  changed_by: string | null
  change_source: string
  change_reason?: string | null
  created_at: string
}

export interface OpportunityBookmark {
  id: string
  user_id: string
  opportunity_id: string
  notes: string | null
  created_at: string
  opportunity?: Opportunity
}

export interface OpportunityNotification {
  id: string
  user_id: string
  opportunity_id?: string | null
  post_id?: string | null
  title: string
  message: string
  notification_type: OpportunityNotificationType
  action_href: string
  action_text: string
  is_read: boolean
  created_at: string
  reason?: string | null
  opportunity?: Partial<Opportunity>
}

export interface OpportunityReport {
  id: string
  opportunity_id: string
  reporter_id: string | null
  report_reason: OpportunityReportReason
  details: string | null
  status: "pending" | "reviewed" | "resolved" | "dismissed"
  resolved_by: string | null
  resolved_at: string | null
  created_at: string
}

// -------------------------------------------------------------------
// 5. ZOD SCHEMAS FOR RUNTIME VALIDATION & AI NORMALIZATION
// -------------------------------------------------------------------

export const OpportunityPrizeSchema = z.object({
  rank: z.number().int().min(1),
  title: z.string(),
  amount: z.number().nonnegative(),
  currency: z.string().default("INR"),
  perks: z.array(z.string()).optional(),
})

export const OpportunityApplicationStageSchema = z.object({
  step: z.number().int().min(1),
  title: z.string(),
  description: z.string().optional(),
  duration: z.string().optional(),
  type: z.enum(["quiz", "code_test", "prototype", "interview", "review"]).optional(),
})

export const OpportunityJudgingCriterionSchema = z.object({
  name: z.string(),
  weight: z.number().min(0).max(100).optional(),
  description: z.string(),
})

export const OpportunityValidationSchema = z.object({
  id: z.string().optional(),
  type: z.enum([
    "hackathon",
    "competition",
    "internship",
    "job",
    "event",
    "scholarship",
    "fellowship",
    "grant",
  ]),
  title: z.string().min(3).max(200),
  slug: z.string().min(3).max(200),
  description: z.string().nullable().optional(),
  short_description: z.string().max(300).nullable().optional(),
  source_url: z.string().url().nullable().optional(),
  registration_url: z.string().url().nullable().optional(),
  logo_url: z.string().nullable().optional(),
  banner_url: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  country: z.string().default("India"),
  city: z.string().nullable().optional(),
  mode: z.enum(["online", "hybrid", "in-person"]).default("online"),
  start_date: z.string().datetime().nullable().optional(),
  end_date: z.string().datetime().nullable().optional(),
  registration_deadline: z.string().datetime().nullable().optional(),
  expires_at: z.string().datetime().nullable().optional(),
  eligibility: z.string().nullable().optional(),
  education_requirements: z.array(z.string()).default([]),
  experience_requirements: z.string().nullable().optional(),
  skills: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  categories: z.array(z.string()).default([]),
  team_size_min: z.number().int().min(1).default(1),
  team_size_max: z.number().int().min(1).default(1),
  prize_pool: z.number().nonnegative().nullable().optional(),
  prize_pool_currency: z.string().default("INR"),
  prizes: z.array(OpportunityPrizeSchema).default([]),
  salary_min: z.number().nonnegative().nullable().optional(),
  salary_max: z.number().nonnegative().nullable().optional(),
  salary_currency: z.string().default("INR"),
  salary_period: z.enum(["year", "month", "week", "hour", "one-time"]).default("year"),
  stipend_amount: z.number().nonnegative().nullable().optional(),
  stipend_currency: z.string().default("INR"),
  stipend_period: z.enum(["month", "week", "day", "one-time"]).default("month"),
  application_process: z.array(OpportunityApplicationStageSchema).default([]),
  rules: z.string().nullable().optional(),
  judging_criteria: z.array(OpportunityJudgingCriterionSchema).default([]),
  problem_statement: z.string().nullable().optional(),
  status: z.enum([
    "discovered",
    "processing",
    "pending_review",
    "verified",
    "published",
    "updated",
    "expired",
    "rejected",
  ]).default("discovered"),
  verification_status: z.enum([
    "unverified",
    "pending_review",
    "verified",
    "rejected",
  ]).default("unverified"),
  verification_confidence: z.number().min(0).max(1).default(0),
  verification_notes: z.string().nullable().optional(),
  content_hash: z.string().nullable().optional(),
  featured: z.boolean().default(false),
  version_number: z.number().int().min(1).default(1),
  latest_change_type: z.string().nullable().optional(),
  latest_change_summary: z.string().nullable().optional(),
  latest_change_at: z.string().nullable().optional(),
})

export type OpportunityInput = z.infer<typeof OpportunityValidationSchema>

// -----------------------------------------------------------------------------
// OPPORTUNITY COMMUNITY POSTS & AUTOMATIC FEED
// -----------------------------------------------------------------------------

export interface OpportunityPostFacts {
  title: string
  organizer?: string | null
  type: OpportunityType
  deadline?: string | null
  prize_or_benefit?: string | null
  eligibility?: string | null
  skills: string[]
  mode?: string | null
  location?: string | null
  original_source?: string | null
  source_url?: string | null
  cta_text?: string
  cta_href?: string
  diff_summary?: Record<string, unknown> | null
  change_type?: string | null
  old_deadline?: string | null
  new_deadline?: string | null
  old_prize?: string | null
  new_prize?: string | null
}

export interface OpportunityPostSourceSnapshot {
  id: string
  title: string
  slug: string
  organizer?: string | null
  source_id?: string | null
  source_url?: string | null
  registration_url?: string | null
}

export interface OpportunityPost {
  id: string
  opportunity_id: string
  author_id?: string | null
  post_type: OpportunityPostType
  title: string
  content: string
  is_pinned?: boolean
  likes_count?: number
  created_at: string
  published_at: string
  // Auditability fields
  generated_by: string
  source_opportunity: OpportunityPostSourceSnapshot
  generation_time: string
  facts_used: OpportunityPostFacts
  // Optional joined data
  opportunity?: Opportunity
}

export interface OpportunityPostFilter {
  opportunityId?: string
  postType?: OpportunityPostType | OpportunityPostType[]
  limit?: number
  offset?: number
  search?: string
}

// -----------------------------------------------------------------------------
// USER NOTIFICATIONS & PREFERENCES
// -----------------------------------------------------------------------------


export interface OpportunityNotificationPreferences {
  user_id: string
  notify_skill_matches: boolean
  notify_bookmark_deadline_approaching: boolean
  notify_bookmark_deadline_changed: boolean
  notify_new_internships: boolean
  notify_new_hackathons: boolean
  notify_new_competitions: boolean
  notify_new_jobs: boolean
  max_notifications_per_day: number
  created_at?: string
  updated_at?: string
}

export interface PostGenerationAudit {
  generated_by: string
  source_opportunity: OpportunityPostSourceSnapshot
  generation_time: string
  facts_used: OpportunityPostFacts
}

export interface PostGenerationResult {
  post: OpportunityPost
  isSignificantChange: boolean
  audit: PostGenerationAudit
}

export interface NotificationDispatchResult {
  recipientCount: number
  sentCount: number
  skippedSpamCount: number
  skippedPreferenceCount: number
  notifications: OpportunityNotification[]
}
