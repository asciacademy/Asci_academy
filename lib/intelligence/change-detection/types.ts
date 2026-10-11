import type {
  Opportunity,
  OpportunityPost,
  OpportunityPrize,
  OpportunityVersion,
  NotificationDispatchResult,
} from "@/types/opportunities"

/**
 * 12 mandatory tracked fields for ASCI continuous change detection
 */
export type TrackedOpportunityField =
  | "title"
  | "deadline"
  | "start_date"
  | "end_date"
  | "prize"
  | "eligibility"
  | "location"
  | "mode"
  | "team_size"
  | "application_url"
  | "description"
  | "status"

/**
 * High-priority and standard change classification types
 */
export type ImportantChangeType =
  | "deadline_extended"
  | "deadline_shortened"
  | "opportunity_cancelled"
  | "prize_changed"
  | "eligibility_changed"
  | "application_link_changed"

export type StandardChangeType =
  | "title_changed"
  | "dates_changed"
  | "location_changed"
  | "mode_changed"
  | "team_size_changed"
  | "content_updated"
  | "status_changed"

export type OpportunityChangeType = ImportantChangeType | StandardChangeType

export type ChangePriority = "high" | "normal" | "low"

/**
 * Detailed difference for a single tracked field
 */
export interface FieldDiffRecord<T = any> {
  field: TrackedOpportunityField
  before: T
  after: T
  isImportant: boolean
  changeType: OpportunityChangeType
  priority: ChangePriority
  humanReadable: string
}

/**
 * Small UI update indicator configuration
 */
export interface OpportunityUpdateIndicatorData {
  type: OpportunityChangeType
  label: string // e.g. "Deadline extended", "Prize updated", "Eligibility updated"
  priority: ChangePriority
  timestamp: string
  details?: string
}

/**
 * Complete diff result between previous and incoming opportunity record
 */
export interface OpportunityDiffResult {
  opportunityId: string
  hasChanges: boolean
  hasImportantChanges: boolean
  changedFields: TrackedOpportunityField[]
  importantChanges: ImportantChangeType[]
  diffs: Partial<Record<TrackedOpportunityField, FieldDiffRecord>>
  previousVersionNumber: number
  newVersionNumber: number
  summary: string
  updateIndicator?: OpportunityUpdateIndicatorData
}

/**
 * Result of executing an automatic update pipeline cycle
 */
export interface UpdatePipelineResult {
  success: boolean
  opportunityId: string
  updated: boolean
  previousVersionNumber: number
  newVersionNumber: number
  versionRecord?: OpportunityVersion
  diffResult: OpportunityDiffResult
  updatedOpportunity: Opportunity
  updatePost?: OpportunityPost | null
  notificationResult?: NotificationDispatchResult | null
  errors?: string[]
}

/**
 * Result of expiring opportunities whose deadlines have passed
 */
export interface ChangeDetectionSweepResult {
  totalChecked: number
  expiredCount: number
  expiredIds: string[]
  retainedCount: number
  timestamp: string
}
