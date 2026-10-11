/**
 * ASCI Authorized Application Assistant - Types & Data Models
 * 
 * "Automate repetitive work, not automate user consent."
 * 
 * Strict architectural boundaries ensuring ASCI NEVER submits an application
 * without appropriate user authorization, never automatically agrees to legal
 * declarations, never claims unverified sponsorship/work authorization,
 * never bypasses CAPTCHA/bot controls, and maintains a complete immutable audit log.
 */

import type { OpportunityHeader } from "@/lib/application-assistant/types"

export type ApplicationMode = "prepare" | "assisted_apply" | "authorized_auto_apply"

export type AuthorizationState =
  | "manual_preparation"
  | "assisted_user_confirmed"
  | "auto_applied_within_bounds"
  | "paused_user_approval_required"
  | "blocked_by_security_barrier"
  | "quota_limit_halt"
  | "duplicate_prevented"

export type ApplicationAuditStatus =
  | "prepared"
  | "submitted"
  | "pending_approval"
  | "blocked_security_barrier"
  | "completed_manually"
  | "failed_quota"

export type SecurityBarrierType =
  | "none"
  | "captcha_challenge"
  | "bot_protection_challenge"
  | "authentication_session_required"
  | "unsupported_external_form"

export type SafetyTriggerCategory =
  | "legal_declarations"
  | "work_authorization"
  | "visa_sponsorship"
  | "salary_expectations"
  | "demographic_questions"
  | "relocation_commitment"
  | "unusual_screening_questions"
  | "exclusion_rule_matched"
  | "quota_limit_exceeded"
  | "duplicate_detected"

export interface SafetyTriggerNotice {
  category: SafetyTriggerCategory
  title: string
  detail: string
  actionRequired: string
  detectedFields: string[]
}

export interface AutoApplyExclusionRules {
  nightShifts: boolean
  specificCompanies: string[]
  unpaidInternships: boolean
  contractOnly: boolean
}

export interface ApplicationQuotaLimits {
  maxApplicationsPerDay: number
  maxApplicationsPerWeek: number
}

export interface RequireReviewTriggers {
  legalDeclarations: boolean
  workAuthorization: boolean
  visaSponsorship: boolean
  salaryQuestions: boolean
  demographicQuestions: boolean
  relocationCommitment: boolean
  unusualScreeningQuestions: boolean
}

export interface AutoApplyPreferences {
  enabled: boolean
  mode: ApplicationMode
  targetRoles: string[]
  experienceLevels: string[]
  allowedLocations: string[]
  minSalaryLPA: number
  exclusions: AutoApplyExclusionRules
  limits: ApplicationQuotaLimits
  requireReviewTriggers: RequireReviewTriggers
  lastUpdated: string
}

export interface SubmittedAnswerAudit {
  category: "personal" | "education" | "experience" | "profile" | "screening" | "declaration"
  field: string
  questionText: string
  valueSubmitted: string
  userConfirmed: boolean
  provenanceTrace: string
}

export interface ApplicationAuditLogEntry {
  id: string
  opportunityId: string
  opportunityTitle: string
  company: string
  location: string
  source: string
  applicationUrl: string
  timestamp: string // ISO 8601
  mode: ApplicationMode
  resumeVersionUsed: {
    id: string
    name: string
    matchScore: number
  }
  answersSubmitted: SubmittedAnswerAudit[]
  authorizationState: AuthorizationState
  applicationStatus: ApplicationAuditStatus
  triggeredReasons: SafetyTriggerNotice[]
  securityBarrierDetected: SecurityBarrierType
  notes: string
  externalConfirmationId?: string
}

export interface SafetyEvaluationResult {
  isSafeForAutoSubmit: boolean
  mode: ApplicationMode
  triggers: SafetyTriggerNotice[]
  securityBarrier: SecurityBarrierType
  quotaStatus: {
    appliedToday: number
    maxToday: number
    appliedThisWeek: number
    maxThisWeek: number
    isQuotaExceeded: boolean
  }
  isDuplicate: boolean
  summaryMessage: string
}

export interface AssistantQueueOpportunity {
  opportunity: OpportunityHeader
  recommendedResumeId: string
  recommendedResumeName: string
  matchScore: number
  safetyEvaluation: SafetyEvaluationResult
  answersDraft: Record<string, string>
}
