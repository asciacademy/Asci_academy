/**
 * ASCI Application Tracking System - Types & Models
 * 
 * Tracks applications through the canonical lifecycle:
 * Saved -> Preparing -> Ready -> Submitted -> Under Review -> Assessment -> Interview -> Offer -> Rejected -> Withdrawn -> Closed
 * 
 * Emphasizes actionable workflows (e.g., follow-ups, upcoming assessments)
 * over vanity analytics.
 */

export type ApplicationTrackingStatus =
  | "Saved"
  | "Preparing"
  | "Ready"
  | "Submitted"
  | "Applied"
  | "Under Review"
  | "Assessment"
  | "Shortlisted"
  | "Interview"
  | "Offer"
  | "Selected"
  | "Rejected"
  | "Withdrawn"
  | "Closed"

export const APPLICATION_LIFECYCLE_STATUSES: ApplicationTrackingStatus[] = [
  "Saved",
  "Preparing",
  "Ready",
  "Submitted",
  "Under Review",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
  "Withdrawn",
  "Closed",
]

export const ALL_APPLICATION_STATUSES: ApplicationTrackingStatus[] = [
  "Saved",
  "Preparing",
  "Ready",
  "Submitted",
  "Under Review",
  "Assessment",
  "Shortlisted",
  "Interview",
  "Offer",
  "Selected",
  "Rejected",
  "Withdrawn",
  "Closed",
]

/**
 * 7 canonical application tracking statuses specifically for ASCI Opportunity Discovery & Tracking:
 * Applied, Assessment, Shortlisted, Interview, Selected, Rejected, Withdrawn
 */
export const OPPORTUNITY_APPLICATION_STATUSES: ApplicationTrackingStatus[] = [
  "Applied",
  "Assessment",
  "Shortlisted",
  "Interview",
  "Selected",
  "Rejected",
  "Withdrawn",
]

/**
 * Phase 5 Core Application Tracker Statuses:
 * Saved, Preparing, Applied, Assessment, Interview, Offer, Rejected
 */
export const CANONICAL_APPLICATION_STATUSES = [
  "Saved",
  "Preparing",
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
] as const

export interface ApplicationTimelineEvent {
  id: string
  date: string // ISO date "YYYY-MM-DD"
  displayDate: string // e.g. "Sep 20"
  title: string // e.g. "Applied", "Assessment received", "Interview scheduled"
  description?: string
  statusSnapshot?: ApplicationTrackingStatus
  type: "applied" | "assessment" | "interview" | "offer" | "note" | "status_change" | "sync"
  source: "user" | "asci_assistant" | "source_integration"
}

export interface TrackedOpportunitySummary {
  id: string
  title: string
  company: string
  location?: string
  applicationUrl?: string
  sourceName?: string
  compensation?: string
  roleCategory?: "ai" | "backend" | "frontend" | "general"
}

export interface ApplicationRecord {
  id: string
  opportunityId?: string
  opportunity: TrackedOpportunitySummary
  company: string
  role: string
  source: string // Greenhouse, Lever, Workday, Ashby, Unstop, Direct, etc.
  resume_version: {
    id: string
    name: string
    match_score?: number
  }
  cover_letter: {
    draftText: string
    wordCount: number
    verifiedFactsUsed?: string[]
  }
  submitted_at: string | null // ISO timestamp or null
  status: ApplicationTrackingStatus
  notes: string
  next_action: string // e.g. "Follow up with recruiter regarding Assessment results"
  next_action_date: string | null // ISO date string "YYYY-MM-DD"
  deadline?: string | null
  interview_preparation?: {
    questionCount: number
    practiceCompleted: boolean
    prepSessionId?: string
    notes?: string
  }
  user_approval_granted?: boolean
  timeline: ApplicationTimelineEvent[]
  salary_offered?: string
  location: string
  created_at: string
  updated_at: string
  sync_integration?: {
    supported: boolean
    provider: "unstop" | "greenhouse" | "lever" | "none"
    last_synced?: string
    sync_status?: string
  }
}

export interface ApplicationTrackerMetrics {
  totalApplications: number
  interviewsCount: number
  assessmentsCount: number
  offersCount: number
  responseRatePercent: number
  pendingActionCount: number
  actionItems: Array<{
    applicationId: string
    company: string
    role: string
    status: ApplicationTrackingStatus
    action: string
    dueDate: string | null
    isOverdue: boolean
  }>
}

export interface NewApplicationInput {
  company: string
  role: string
  source: string
  location?: string
  status?: ApplicationTrackingStatus
  resume_version_name?: string
  cover_letter_text?: string
  notes?: string
  next_action?: string
  next_action_date?: string
  submitted_at?: string
  opportunityId?: string
}
