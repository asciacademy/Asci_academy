/**
 * ASCI Career Intelligence - Automated Action Audit Logger
 *
 * Records and surfaces transparency records for automated actions taken on behalf of the user:
 * - resume analyzed
 * - resume optimized
 * - application prepared
 * - application authorized
 * - application submitted
 * - recommendation generated
 */

export type CareerAuditEventType =
  | "resume_analyzed"
  | "resume_optimized"
  | "application_prepared"
  | "application_authorized"
  | "application_submitted"
  | "recommendation_generated"

export interface CareerAuditRecord {
  id: string
  actionType: CareerAuditEventType
  displayTitle: string
  description: string
  entityId: string // opportunity id, resume version id, or application id
  entityName: string
  timestamp: string // ISO date
  actor: "user" | "asci_assistant" | "asci_optimizer" | "asci_recommender"
  status: "success" | "pending_authorization" | "rejected"
  authorizedByUser: boolean
  details?: Record<string, any>
}

export const CAREER_AUDIT_STORAGE_KEY = "asci_career_security_audit_log_v1"

let inMemoryAuditLog: CareerAuditRecord[] = [
  {
    id: "audit-init-1",
    actionType: "resume_analyzed",
    displayTitle: "Resume Analyzed",
    description: "Extracted verified technical skills (Python, Go, SQL) and detected 3 key impact metrics.",
    entityId: "res-master-v1",
    entityName: "Master Resume v1.4",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    actor: "asci_assistant",
    status: "success",
    authorizedByUser: true,
  },
  {
    id: "audit-init-2",
    actionType: "recommendation_generated",
    displayTitle: "Recommendations Generated",
    description: "Matched 5 verified engineering opportunities based on your target role in AI Engineering.",
    entityId: "rec-batch-1",
    entityName: "Personalized Opportunities Feed",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    actor: "asci_recommender",
    status: "success",
    authorizedByUser: true,
  },
  {
    id: "audit-init-3",
    actionType: "application_prepared",
    displayTitle: "Application Prepared",
    description: "Prepared tailored cover letter draft and screening answers for Google AI Inference role.",
    entityId: "opp-job-1",
    entityName: "Google • AI Systems Engineer",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    actor: "asci_assistant",
    status: "success",
    authorizedByUser: true,
  },
]

/**
 * Gets all audit records for the current user
 */
export function getCareerAuditRecords(): CareerAuditRecord[] {
  if (typeof window === "undefined") {
    return inMemoryAuditLog
  }
  try {
    const raw = localStorage.getItem(CAREER_AUDIT_STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw)
    }
  } catch (err) {
    console.warn("[Career Audit] Failed to read audit records:", err)
  }
  return inMemoryAuditLog
}

/**
 * Records an automated action into the transparent audit log
 */
export function recordCareerAuditAction(input: {
  actionType: CareerAuditEventType
  displayTitle: string
  description: string
  entityId: string
  entityName: string
  actor?: "user" | "asci_assistant" | "asci_optimizer" | "asci_recommender"
  status?: "success" | "pending_authorization" | "rejected"
  authorizedByUser?: boolean
  details?: Record<string, any>
}): CareerAuditRecord {
  const newRecord: CareerAuditRecord = {
    id: `audit-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    actionType: input.actionType,
    displayTitle: input.displayTitle,
    description: input.description,
    entityId: input.entityId,
    entityName: input.entityName,
    timestamp: new Date().toISOString(),
    actor: input.actor || "asci_assistant",
    status: input.status || "success",
    authorizedByUser: input.authorizedByUser ?? true,
    details: input.details,
  }

  const existing = getCareerAuditRecords()
  const updated = [newRecord, ...existing].slice(0, 100)
  inMemoryAuditLog = updated

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(CAREER_AUDIT_STORAGE_KEY, JSON.stringify(updated))
      window.dispatchEvent(new CustomEvent("asci_career_audit_logged", { detail: newRecord }))
    } catch (err) {
      console.warn("[Career Audit] Failed to save audit log:", err)
    }
  }

  return newRecord
}
