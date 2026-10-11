/**
 * ASCI Authorized Application Assistant - Preferences & Audit Log Store
 * 
 * Local persistence and state management for user application modes,
 * velocity limits, exclusion rules, and full transparent audit logs.
 */

import type {
  AutoApplyPreferences,
  ApplicationAuditLogEntry,
  ApplicationMode,
} from "./types"

const PREFERENCES_STORAGE_KEY = "asci_auto_apply_preferences_v1"
const AUDIT_LOG_STORAGE_KEY = "asci_application_audit_log_v1"

export const DEFAULT_ASSISTANT_PREFERENCES: AutoApplyPreferences = {
  enabled: true,
  mode: "assisted_apply", // Default to assisted_apply (safety first)
  targetRoles: ["AI Engineer", "Machine Learning Engineer", "Backend Engineer", "Software Engineer"],
  experienceLevels: ["Entry level", "0-2 years", "Internship"],
  allowedLocations: ["India", "Remote", "Bengaluru", "Hyderabad", "Pune"],
  minSalaryLPA: 12,
  exclusions: {
    nightShifts: true,
    specificCompanies: ["Revature", "SpamHire Inc", "ApexUnverified"],
    unpaidInternships: true,
    contractOnly: false,
  },
  limits: {
    maxApplicationsPerDay: 5,
    maxApplicationsPerWeek: 25,
  },
  requireReviewTriggers: {
    legalDeclarations: true,
    workAuthorization: true,
    visaSponsorship: true,
    salaryQuestions: true,
    demographicQuestions: true,
    relocationCommitment: true,
    unusualScreeningQuestions: true,
  },
  lastUpdated: new Date().toISOString(),
}

/**
 * High-fidelity initial seed audit log demonstrating all four real-world states:
 * 1. Manual Preparation (Prepare mode)
 * 2. Assisted Review & Confirmation (Assisted Apply)
 * 3. User Review Required / Safety Pause (Auto-Apply paused for visa/work-auth)
 * 4. Security Barrier Halt (CAPTCHA detected -> "Complete on original site")
 */
export const SEED_AUDIT_LOG_ENTRIES: ApplicationAuditLogEntry[] = [
  {
    id: "audit-seed-001",
    opportunityId: "opp-google-ai-systems",
    opportunityTitle: "AI Systems & Inference Engineer",
    company: "Google",
    location: "Bengaluru, India",
    source: "Google Careers (Greenhouse)",
    applicationUrl: "https://careers.google.com/jobs/results/ai-systems-engineer",
    timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    mode: "prepare",
    resumeVersionUsed: {
      id: "ver-ai-engineer",
      name: "AI Engineer Resume",
      matchScore: 94,
    },
    answersSubmitted: [
      {
        category: "personal",
        field: "Legal Full Name",
        questionText: "Legal Full Name",
        valueSubmitted: "Alex Varma",
        userConfirmed: true,
        provenanceTrace: "Verified identity profile",
      },
      {
        category: "personal",
        field: "Email",
        questionText: "Contact Email",
        valueSubmitted: "alex.varma@asci.academy",
        userConfirmed: true,
        provenanceTrace: "Verified student email",
      },
      {
        category: "profile",
        field: "Flagship Capstone",
        questionText: "Walk me through your background and flagship project.",
        valueSubmitted:
          "Computer Science scholar from IIIT Hyderabad targeting AI Engineering. Flagship project: Autonomous Multi-Model Code Reviewer processing 500+ pull requests with 99.2% AST consistency.",
        userConfirmed: true,
        provenanceTrace: "Verified capstone proof-of-work",
      },
    ],
    authorizationState: "manual_preparation",
    applicationStatus: "prepared",
    triggeredReasons: [],
    securityBarrierDetected: "none",
    notes: "Submission package prepared, ATS-checked, and exported. Candidate submitted manually through Greenhouse.",
  },
  {
    id: "audit-seed-002",
    opportunityId: "opp-razorpay-backend",
    opportunityTitle: "Backend Platform Engineer",
    company: "Razorpay",
    location: "Bengaluru, India",
    source: "Razorpay Careers (Lever)",
    applicationUrl: "https://jobs.lever.co/razorpay/backend-platform-swe",
    timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString(),
    mode: "assisted_apply",
    resumeVersionUsed: {
      id: "ver-backend",
      name: "Backend Systems Resume",
      matchScore: 92,
    },
    answersSubmitted: [
      {
        category: "personal",
        field: "Contact",
        questionText: "Phone Number",
        valueSubmitted: "+91 98765 43210",
        userConfirmed: true,
        provenanceTrace: "Verified contact record",
      },
      {
        category: "screening",
        field: "High Concurrency Experience",
        questionText: "Describe your hands-on experience with Go or distributed transaction isolation.",
        valueSubmitted:
          "Engineered an in-memory distributed Raft KV store with 10k ops/sec throughput, achieving deterministic leader election under network partitions.",
        userConfirmed: true,
        provenanceTrace: "Verified GitHub Capstone: raft-kv-store",
      },
      {
        category: "declaration",
        field: "Work Authorization",
        questionText: "Are you authorized to work in India?",
        valueSubmitted: "Yes",
        userConfirmed: true,
        provenanceTrace: "Candidate explicitly confirmed during Assisted Review",
      },
    ],
    authorizationState: "assisted_user_confirmed",
    applicationStatus: "submitted",
    triggeredReasons: [],
    securityBarrierDetected: "none",
    notes: "ASCI mapped fields. Candidate reviewed every field on screen and authorized submission.",
    externalConfirmationId: "CONF-RZP-90214",
  },
  {
    id: "audit-seed-003",
    opportunityId: "opp-amazon-ai-intern",
    opportunityTitle: "Applied AI Research Intern",
    company: "Amazon",
    location: "Hyderabad / Remote",
    source: "Amazon Student Opportunities (Workday)",
    applicationUrl: "https://amazon.jobs/en/jobs/applied-ai-intern",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    mode: "authorized_auto_apply",
    resumeVersionUsed: {
      id: "ver-ai-engineer",
      name: "AI Engineer Resume",
      matchScore: 89,
    },
    answersSubmitted: [
      {
        category: "declaration",
        field: "Immigration Sponsorship",
        questionText: "Will you now or in the future require employment visa sponsorship?",
        valueSubmitted: "[UNANSWERED - Mandates Candidate Confirmation]",
        userConfirmed: false,
        provenanceTrace: "Protected field - ASCI never automatically claims visa sponsorship",
      },
    ],
    authorizationState: "paused_user_approval_required",
    applicationStatus: "pending_approval",
    triggeredReasons: [
      {
        category: "visa_sponsorship",
        title: "Immigration & Visa Sponsorship",
        detail: "Employer asks whether you currently or in the future require visa sponsorship.",
        actionRequired: "Candidate must confirm immigration and sponsorship answer.",
        detectedFields: ["visa_sponsorship_prompt"],
      },
      {
        category: "work_authorization",
        title: "Work Authorization Verification",
        detail: "Application requests legal declaration of your work authorization and citizen status.",
        actionRequired: "Candidate must confirm work authorization status for this role's jurisdiction.",
        detectedFields: ["work_authorization_prompt"],
      },
    ],
    securityBarrierDetected: "none",
    notes: "Auto-apply paused because Workday requested immigration and citizen declarations. ASCI never assumes legal consent.",
  },
  {
    id: "audit-seed-004",
    opportunityId: "opp-adobe-design-systems",
    opportunityTitle: "Design Systems & Frontend Engineer",
    company: "Adobe",
    location: "Noida / Bengaluru",
    source: "Adobe Careers (Workday)",
    applicationUrl: "https://adobe.wd5.myworkdayjobs.com/adobe-careers/job/design-systems-engineer",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    mode: "authorized_auto_apply",
    resumeVersionUsed: {
      id: "ver-frontend",
      name: "Frontend Engineer Resume",
      matchScore: 91,
    },
    answersSubmitted: [],
    authorizationState: "blocked_by_security_barrier",
    applicationStatus: "blocked_security_barrier",
    triggeredReasons: [],
    securityBarrierDetected: "captcha_challenge",
    notes: "Interactive CAPTCHA detected on submission gateway. In strict accordance with ASCI policy, no bypass was attempted. Submission halted with manual finish pack.",
  },
]

/**
 * Retrieve current user preferences from storage
 */
export function getStoredAssistantPreferences(): AutoApplyPreferences {
  if (typeof window === "undefined") {
    return DEFAULT_ASSISTANT_PREFERENCES
  }
  try {
    const raw = localStorage.getItem(PREFERENCES_STORAGE_KEY)
    if (!raw) return DEFAULT_ASSISTANT_PREFERENCES
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      ...parsed,
      exclusions: {
        ...DEFAULT_ASSISTANT_PREFERENCES.exclusions,
        ...(parsed.exclusions || {}),
      },
      limits: {
        ...DEFAULT_ASSISTANT_PREFERENCES.limits,
        ...(parsed.limits || {}),
      },
      requireReviewTriggers: {
        ...DEFAULT_ASSISTANT_PREFERENCES.requireReviewTriggers,
        ...(parsed.requireReviewTriggers || {}),
      },
    }
  } catch (err) {
    console.error("[AssistantStore] Failed to load preferences:", err)
    return DEFAULT_ASSISTANT_PREFERENCES
  }
}

/**
 * Save user preferences to storage
 */
export function saveAssistantPreferences(prefs: AutoApplyPreferences): void {
  if (typeof window === "undefined") return
  try {
    const toSave: AutoApplyPreferences = {
      ...prefs,
      lastUpdated: new Date().toISOString(),
    }
    localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(toSave))
    window.dispatchEvent(new Event("asci_assistant_preferences_updated"))
  } catch (err) {
    console.error("[AssistantStore] Failed to save preferences:", err)
  }
}

/**
 * Retrieve audit logs from storage
 */
export function getStoredAuditLogs(): ApplicationAuditLogEntry[] {
  if (typeof window === "undefined") {
    return SEED_AUDIT_LOG_ENTRIES
  }
  try {
    const raw = localStorage.getItem(AUDIT_LOG_STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(AUDIT_LOG_STORAGE_KEY, JSON.stringify(SEED_AUDIT_LOG_ENTRIES))
      return SEED_AUDIT_LOG_ENTRIES
    }
    return JSON.parse(raw)
  } catch (err) {
    console.error("[AssistantStore] Failed to load audit logs:", err)
    return SEED_AUDIT_LOG_ENTRIES
  }
}

/**
 * Append an immutable entry to the application audit log
 */
export function appendAuditLog(entry: ApplicationAuditLogEntry): void {
  if (typeof window === "undefined") return
  try {
    const current = getStoredAuditLogs()
    // Avoid exact duplicate IDs
    const filtered = current.filter((e) => e.id !== entry.id)
    const updated = [entry, ...filtered]
    localStorage.setItem(AUDIT_LOG_STORAGE_KEY, JSON.stringify(updated))
    window.dispatchEvent(new Event("asci_application_audit_log_updated"))
  } catch (err) {
    console.error("[AssistantStore] Failed to append audit log:", err)
  }
}

/**
 * Check if the candidate has already applied to this opportunity
 */
export function hasAppliedToOpportunity(opportunityId: string): boolean {
  const logs = getStoredAuditLogs()
  return logs.some(
    (e) =>
      e.opportunityId === opportunityId &&
      (e.applicationStatus === "submitted" || e.applicationStatus === "prepared")
  )
}

/**
 * Calculates current velocity against daily and weekly limits
 */
export function getVelocityMetrics(
  logs: ApplicationAuditLogEntry[],
  limits: { maxApplicationsPerDay: number; maxApplicationsPerWeek: number }
) {
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const weekStart = todayStart - 7 * 24 * 60 * 60 * 1000

  const appliedToday = logs.filter((e) => {
    const t = new Date(e.timestamp).getTime()
    return t >= todayStart && e.applicationStatus === "submitted"
  }).length

  const appliedThisWeek = logs.filter((e) => {
    const t = new Date(e.timestamp).getTime()
    return t >= weekStart && e.applicationStatus === "submitted"
  }).length

  return {
    appliedToday,
    maxToday: limits.maxApplicationsPerDay,
    percentToday: Math.min(100, Math.round((appliedToday / limits.maxApplicationsPerDay) * 100)),
    appliedThisWeek,
    maxThisWeek: limits.maxApplicationsPerWeek,
    percentThisWeek: Math.min(100, Math.round((appliedThisWeek / limits.maxApplicationsPerWeek) * 100)),
    isDailyQuotaFull: appliedToday >= limits.maxApplicationsPerDay,
    isWeeklyQuotaFull: appliedThisWeek >= limits.maxApplicationsPerWeek,
  }
}
