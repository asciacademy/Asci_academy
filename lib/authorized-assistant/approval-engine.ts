/**
 * ASCI Authorized Application Assistant - Safety & Approval Engine
 * 
 * "Automate repetitive work, not automate user consent."
 * 
 * Enforces strict authorization policies:
 * 1. Never automatically agree to legal declarations
 * 2. Never claim sponsorship/work authorization without explicit user confirmation
 * 3. Never fabricate answers or experience
 * 4. Never submit applications merely because they match
 * 5. Strictly stops at CAPTCHA, bot protection, or authentication barriers — never bypasses
 * 6. Records an immutable audit log for every application
 */

import type { NormalizedApplication, OpportunityHeader } from "@/lib/application-assistant/types"
import type {
  ApplicationMode,
  AutoApplyPreferences,
  ApplicationAuditLogEntry,
  SafetyEvaluationResult,
  SafetyTriggerNotice,
  SecurityBarrierType,
  SubmittedAnswerAudit,
} from "./types"

/**
 * Known portals/sources that enforce interactive security barriers (CAPTCHA, 2FA, bot shield)
 */
export const PORTALS_WITH_SECURITY_BARRIERS: Record<string, SecurityBarrierType> = {
  "opp-adobe-design-systems": "captcha_challenge",
  "opp-meta-infra": "bot_protection_challenge",
}

/**
 * Keywords for detecting sensitive questionnaire fields that mandate human review
 */
const LEGAL_DECLARATION_KEYWORDS = [
  /agreement/i,
  /terms/i,
  /acknowledge/i,
  /arbitration/i,
  /non-disclosure/i,
  /nda/i,
  /background check/i,
  /consent/i,
  /legal/i,
  /certify/i,
  /penalty of perjury/i,
]

const WORK_AUTH_KEYWORDS = [
  /legally authorized/i,
  /authorized to work/i,
  /right to work/i,
  /work permit/i,
  /citizen/i,
  /permanent resident/i,
]

const VISA_SPONSORSHIP_KEYWORDS = [
  /sponsorship/i,
  /require visa/i,
  /visa status/i,
  /h1-?b/i,
  /f-?1/i,
  /stem opt/i,
  /future sponsorship/i,
]

const SALARY_KEYWORDS = [
  /salary/i,
  /ctc/i,
  /compensation/i,
  /expected ctc/i,
  /current ctc/i,
  /desired pay/i,
  /hourly rate/i,
]

const DEMOGRAPHIC_KEYWORDS = [
  /gender/i,
  /race/i,
  /ethnicity/i,
  /veteran/i,
  /disability/i,
  /hispanic/i,
  /latino/i,
  /self-identify/i,
  /demographic/i,
]

const RELOCATION_KEYWORDS = [
  /relocate/i,
  /relocation/i,
  /willing to move/i,
  /travel percentage/i,
  /on-site attendance/i,
]

/**
 * Checks if a string matches any regex in an array
 */
function matchesAny(text: string, patterns: RegExp[]): boolean {
  return patterns.some((pattern) => pattern.test(text))
}

/**
 * Evaluates whether an opportunity and prepared application are safe for automated submission
 * based on user approval rules, exclusion filters, velocity limits, and security barriers.
 */
export function evaluateApplicationSafety(
  opportunity: OpportunityHeader,
  application: NormalizedApplication,
  preferences: AutoApplyPreferences,
  auditHistory: ApplicationAuditLogEntry[] = []
): SafetyEvaluationResult {
  const triggers: SafetyTriggerNotice[] = []
  const mode = preferences.mode

  // 1. DUPLICATE CHECK: Prevent duplicate applications to the same opportunity
  const isDuplicate = auditHistory.some(
    (entry) =>
      entry.opportunityId === opportunity.id &&
      (entry.applicationStatus === "submitted" || entry.applicationStatus === "prepared")
  )

  if (isDuplicate) {
    triggers.push({
      category: "duplicate_detected",
      title: "Duplicate Application Prevented",
      detail: `You have already applied or prepared an application for ${opportunity.role} at ${opportunity.company}.`,
      actionRequired: "Review previous submission in Audit Log instead of submitting again.",
      detectedFields: ["opportunity_id", opportunity.id],
    })
  }

  // 2. VELOCITY & QUOTA LIMITS CHECK
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const weekStart = todayStart - 7 * 24 * 60 * 60 * 1000

  const appliedToday = auditHistory.filter((e) => {
    const t = new Date(e.timestamp).getTime()
    return t >= todayStart && e.applicationStatus === "submitted"
  }).length

  const appliedThisWeek = auditHistory.filter((e) => {
    const t = new Date(e.timestamp).getTime()
    return t >= weekStart && e.applicationStatus === "submitted"
  }).length

  const isQuotaExceeded =
    appliedToday >= preferences.limits.maxApplicationsPerDay ||
    appliedThisWeek >= preferences.limits.maxApplicationsPerWeek

  if (isQuotaExceeded) {
    triggers.push({
      category: "quota_limit_exceeded",
      title: "Application Limit Reached",
      detail:
        appliedToday >= preferences.limits.maxApplicationsPerDay
          ? `Daily velocity cap of ${preferences.limits.maxApplicationsPerDay} applications reached.`
          : `Weekly velocity cap of ${preferences.limits.maxApplicationsPerWeek} applications reached.`,
      actionRequired: "Wait for quota window reset or increase application limits in Preferences.",
      detectedFields: [
        `daily: ${appliedToday}/${preferences.limits.maxApplicationsPerDay}`,
        `weekly: ${appliedThisWeek}/${preferences.limits.maxApplicationsPerWeek}`,
      ],
    })
  }

  // 3. EXCLUSION RULES
  // Excluded Companies
  const isCompanyExcluded = preferences.exclusions.specificCompanies.some(
    (c) => c.trim() && opportunity.company.toLowerCase().includes(c.toLowerCase().trim())
  )
  if (isCompanyExcluded) {
    triggers.push({
      category: "exclusion_rule_matched",
      title: "Excluded Company Match",
      detail: `${opportunity.company} is listed in your excluded companies list.`,
      actionRequired: "Remove company from exclusion list if you want to apply.",
      detectedFields: ["company", opportunity.company],
    })
  }

  // Night Shifts
  if (preferences.exclusions.nightShifts) {
    const textToScan = `${opportunity.role} ${opportunity.description}`.toLowerCase()
    if (textToScan.includes("night shift") || textToScan.includes("graveyard") || textToScan.includes("rotational night")) {
      triggers.push({
        category: "exclusion_rule_matched",
        title: "Night Shift Role Excluded",
        detail: "Opportunity description indicates nocturnal / night shift requirements.",
        actionRequired: "Review working hours manually before proceeding.",
        detectedFields: ["work_schedule", "night_shift"],
      })
    }
  }

  // 4. SECURITY CONTROLS & BOT PROTECTION CHECK
  // STRICT RULE: Never attempt to bypass CAPTCHA, bot protection, or authentication controls!
  const securityBarrier: SecurityBarrierType =
    PORTALS_WITH_SECURITY_BARRIERS[opportunity.id] ||
    (opportunity.applicationUrl.includes("captcha") ? "captcha_challenge" : "none")

  // 5. SENSITIVE FIELDS REQUIRING USER CONFIRMATION
  // Legal Declarations
  if (preferences.requireReviewTriggers.legalDeclarations) {
    const hasLegal =
      application.declarations.acknowledgementAgreed ||
      application.screeningAnswers.some((q) => matchesAny(q.question, LEGAL_DECLARATION_KEYWORDS))
    if (hasLegal) {
      triggers.push({
        category: "legal_declarations",
        title: "Legal Declarations & Terms",
        detail: "Application includes legal agreements, arbitration agreements, or policy acknowledgements.",
        actionRequired: "Candidate must explicitly review and agree to legal declarations.",
        detectedFields: ["acknowledgementAgreed", "legal_declarations"],
      })
    }
  }

  // Work Authorization
  if (preferences.requireReviewTriggers.workAuthorization) {
    const hasWorkAuth = application.screeningAnswers.some((q) =>
      matchesAny(q.question, WORK_AUTH_KEYWORDS)
    )
    if (hasWorkAuth || application.declarations.legallyAuthorized) {
      triggers.push({
        category: "work_authorization",
        title: "Work Authorization Verification",
        detail: "Application requests legal declaration of your work authorization and citizen status.",
        actionRequired: "Candidate must confirm work authorization status for this role's jurisdiction.",
        detectedFields: ["legallyAuthorized", "work_authorization_prompt"],
      })
    }
  }

  // Visa & Sponsorship
  if (preferences.requireReviewTriggers.visaSponsorship) {
    const hasVisa = application.screeningAnswers.some((q) =>
      matchesAny(q.question, VISA_SPONSORSHIP_KEYWORDS)
    )
    if (hasVisa || application.declarations.requiresSponsorship !== undefined) {
      triggers.push({
        category: "visa_sponsorship",
        title: "Immigration & Visa Sponsorship",
        detail: "Employer asks whether you currently or in the future require visa sponsorship.",
        actionRequired: "Candidate must confirm immigration and sponsorship answer.",
        detectedFields: ["requiresSponsorship", "visa_sponsorship_prompt"],
      })
    }
  }

  // Salary Expectations
  if (preferences.requireReviewTriggers.salaryQuestions) {
    const hasSalary = application.screeningAnswers.some((q) =>
      matchesAny(q.question, SALARY_KEYWORDS)
    )
    if (hasSalary) {
      triggers.push({
        category: "salary_expectations",
        title: "Compensation & Expected CTC",
        detail: "Application includes questions regarding desired salary or compensation history.",
        actionRequired: "Candidate must confirm the proposed compensation figure.",
        detectedFields: ["salary_expectation", "compensation_question"],
      })
    }
  }

  // Demographic Information
  if (preferences.requireReviewTriggers.demographicQuestions) {
    const hasDemo = application.screeningAnswers.some((q) =>
      matchesAny(q.question, DEMOGRAPHIC_KEYWORDS)
    )
    if (hasDemo) {
      triggers.push({
        category: "demographic_questions",
        title: "Demographic & Equal Opportunity Survey",
        detail: "Application contains voluntary self-identification questions (gender, race, veteran status).",
        actionRequired: "Candidate must review and choose whether to respond or decline to state.",
        detectedFields: ["demographic_survey"],
      })
    }
  }

  // Relocation Commitment
  if (preferences.requireReviewTriggers.relocationCommitment) {
    const hasReloc = application.screeningAnswers.some((q) =>
      matchesAny(q.question, RELOCATION_KEYWORDS)
    )
    if (hasReloc) {
      triggers.push({
        category: "relocation_commitment",
        title: "Relocation & Travel Commitment",
        detail: "Employer asks for binding commitment to relocate or maintain travel schedule.",
        actionRequired: "Candidate must confirm willingness to relocate.",
        detectedFields: ["relocation_prompt"],
      })
    }
  }

  // Unusual / Custom Screening Questions
  if (preferences.requireReviewTriggers.unusualScreeningQuestions) {
    const unusualQuestions = application.screeningAnswers.filter(
      (q) =>
        !matchesAny(q.question, [
          ...LEGAL_DECLARATION_KEYWORDS,
          ...WORK_AUTH_KEYWORDS,
          ...VISA_SPONSORSHIP_KEYWORDS,
          ...SALARY_KEYWORDS,
          ...DEMOGRAPHIC_KEYWORDS,
          ...RELOCATION_KEYWORDS,
        ]) && q.question.length > 30
    )

    if (unusualQuestions.length > 0) {
      triggers.push({
        category: "unusual_screening_questions",
        title: "Custom Opportunity Screening Questions",
        detail: `${unusualQuestions.length} custom technical or narrative screening questions identified.`,
        actionRequired: "Candidate must verify the prepared answers before submission.",
        detectedFields: unusualQuestions.map((q) => q.question.slice(0, 40) + "..."),
      })
    }
  }

  // 6. IS IT SAFE FOR AUTO-SUBMIT?
  // Only true if:
  // - Mode is authorized_auto_apply
  // - Preferences are enabled
  // - ZERO triggers were flagged
  // - ZERO security barriers (no CAPTCHA / bot challenge)
  // - Not duplicate
  // - Quota not exceeded
  const isSafeForAutoSubmit =
    mode === "authorized_auto_apply" &&
    preferences.enabled &&
    triggers.length === 0 &&
    securityBarrier === "none" &&
    !isDuplicate &&
    !isQuotaExceeded

  // Summary message
  let summaryMessage = ""
  if (securityBarrier !== "none") {
    summaryMessage = "Application prepared. Complete submission on the original site."
  } else if (isDuplicate) {
    summaryMessage = "Duplicate application halted. Already submitted or prepared."
  } else if (isQuotaExceeded) {
    summaryMessage = "Application halted. Daily/weekly velocity limit reached."
  } else if (triggers.length > 0) {
    summaryMessage = `User review required: ${triggers.length} sensitive trigger${
      triggers.length > 1 ? "s" : ""
    } detected (${triggers.map((t) => t.title).join(", ")}).`
  } else if (mode === "prepare") {
    summaryMessage = "Application prepared for manual submission by candidate."
  } else if (mode === "assisted_apply") {
    summaryMessage = "Form fields mapped. Awaiting candidate review and submission confirmation."
  } else {
    summaryMessage = "Application meets all auto-apply criteria and contains 0 sensitive triggers."
  }

  return {
    isSafeForAutoSubmit,
    mode,
    triggers,
    securityBarrier,
    quotaStatus: {
      appliedToday,
      maxToday: preferences.limits.maxApplicationsPerDay,
      appliedThisWeek,
      maxThisWeek: preferences.limits.maxApplicationsPerWeek,
      isQuotaExceeded,
    },
    isDuplicate,
    summaryMessage,
  }
}

/**
 * Compiles a transparent, immutable list of all answers to be submitted
 */
export function compileSubmittedAnswers(
  application: NormalizedApplication,
  userExplicitlyConfirmed = false
): SubmittedAnswerAudit[] {
  const answers: SubmittedAnswerAudit[] = []

  // Personal Information
  answers.push({
    category: "personal",
    field: "Full Name",
    questionText: "Legal Full Name",
    valueSubmitted: application.candidateInformation.fullName,
    userConfirmed: userExplicitlyConfirmed,
    provenanceTrace: "Verified identity profile",
  })
  answers.push({
    category: "personal",
    field: "Email",
    questionText: "Contact Email",
    valueSubmitted: application.candidateInformation.email,
    userConfirmed: userExplicitlyConfirmed,
    provenanceTrace: "Verified student email",
  })
  answers.push({
    category: "personal",
    field: "Phone",
    questionText: "Phone Number",
    valueSubmitted: application.candidateInformation.phone,
    userConfirmed: userExplicitlyConfirmed,
    provenanceTrace: "Verified contact record",
  })

  // Education
  if (application.education[0]) {
    const edu = application.education[0]
    answers.push({
      category: "education",
      field: "University / Institution",
      questionText: "Highest Level of Education",
      valueSubmitted: `${edu.degree} in ${edu.field}, ${edu.institution} (${edu.graduationYear})`,
      userConfirmed: userExplicitlyConfirmed,
      provenanceTrace: "Verified academic credential",
    })
  }

  // Resume & Cover Letter
  answers.push({
    category: "profile",
    field: "Resume Attached",
    questionText: "Selected Resume Version",
    valueSubmitted: `${application.resume.selectedVersionName} (Match: ${application.resume.matchScore}%)`,
    userConfirmed: userExplicitlyConfirmed,
    provenanceTrace: "Candidate Resume Optimizer Store",
  })

  answers.push({
    category: "profile",
    field: "Cover Letter",
    questionText: "Tailored Cover Letter Draft",
    valueSubmitted: `${application.coverLetter.wordCount} words (Using verified facts: ${application.coverLetter.verifiedFactsUsed.join(", ")})`,
    userConfirmed: userExplicitlyConfirmed,
    provenanceTrace: "Verified capstone and milestone facts",
  })

  // Profile narrative questions
  application.profileQuestions.forEach((pq) => {
    answers.push({
      category: "profile",
      field: pq.question,
      questionText: pq.question,
      valueSubmitted: pq.userAnswer || pq.suggestedAnswer,
      userConfirmed: userExplicitlyConfirmed,
      provenanceTrace: pq.sourceFactTrace,
    })
  })

  // Screening questions
  application.screeningAnswers.forEach((sq) => {
    answers.push({
      category: "screening",
      field: sq.question,
      questionText: sq.question,
      valueSubmitted: sq.userAnswer || sq.suggestedAnswer,
      userConfirmed: userExplicitlyConfirmed,
      provenanceTrace: sq.sourceFactTrace,
    })
  })

  // Declarations
  answers.push({
    category: "declaration",
    field: "Work Authorization",
    questionText: "Are you legally authorized to work in this jurisdiction?",
    valueSubmitted: application.declarations.legallyAuthorized ? "Yes" : "No",
    userConfirmed: userExplicitlyConfirmed,
    provenanceTrace: "Explicit user declaration",
  })

  answers.push({
    category: "declaration",
    field: "Visa Sponsorship",
    questionText: "Will you require visa sponsorship now or in the future?",
    valueSubmitted: application.declarations.requiresSponsorship ? "Yes" : "No",
    userConfirmed: userExplicitlyConfirmed,
    provenanceTrace: "Explicit user declaration",
  })

  return answers
}

/**
 * Executes or pauses an application according to safety evaluation and explicit user confirmation.
 * Generates an immutable Audit Log Entry.
 */
export function processApplicationAction(params: {
  opportunity: OpportunityHeader
  application: NormalizedApplication
  preferences: AutoApplyPreferences
  userExplicitApproval: boolean
  auditHistory?: ApplicationAuditLogEntry[]
}): {
  success: boolean
  auditLog: ApplicationAuditLogEntry
  message: string
  actionCompleted: "prepared" | "submitted" | "paused_for_review" | "blocked_barrier"
} {
  const { opportunity, application, preferences, userExplicitApproval, auditHistory = [] } = params
  const safety = evaluateApplicationSafety(opportunity, application, preferences, auditHistory)
  const timestamp = new Date().toISOString()
  const logId = `audit-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`

  // 1. SECURITY BARRIER HALT
  // If source blocks automation, requires CAPTCHA, or requests info ASCI cannot safely provide:
  // STOP. Never attempt to bypass CAPTCHA, authentication, or bot protection!
  if (safety.securityBarrier !== "none") {
    const auditLog: ApplicationAuditLogEntry = {
      id: logId,
      opportunityId: opportunity.id,
      opportunityTitle: opportunity.role,
      company: opportunity.company,
      location: opportunity.location,
      source: opportunity.sourceName,
      applicationUrl: opportunity.applicationUrl,
      timestamp,
      mode: preferences.mode,
      resumeVersionUsed: {
        id: application.resume.selectedVersionId,
        name: application.resume.selectedVersionName,
        matchScore: application.resume.matchScore,
      },
      answersSubmitted: compileSubmittedAnswers(application, false),
      authorizationState: "blocked_by_security_barrier",
      applicationStatus: "blocked_security_barrier",
      triggeredReasons: safety.triggers,
      securityBarrierDetected: safety.securityBarrier,
      notes: "Interactive security barrier detected (CAPTCHA/Bot challenge). Automated submission halted in adherence to security policy.",
    }

    return {
      success: false,
      auditLog,
      message: "Application prepared. Complete submission on the original site.",
      actionCompleted: "blocked_barrier",
    }
  }

  // 2. PREPARE MODE: ASCI prepares everything, candidate submits manually
  if (preferences.mode === "prepare") {
    const auditLog: ApplicationAuditLogEntry = {
      id: logId,
      opportunityId: opportunity.id,
      opportunityTitle: opportunity.role,
      company: opportunity.company,
      location: opportunity.location,
      source: opportunity.sourceName,
      applicationUrl: opportunity.applicationUrl,
      timestamp,
      mode: "prepare",
      resumeVersionUsed: {
        id: application.resume.selectedVersionId,
        name: application.resume.selectedVersionName,
        matchScore: application.resume.matchScore,
      },
      answersSubmitted: compileSubmittedAnswers(application, false),
      authorizationState: "manual_preparation",
      applicationStatus: "prepared",
      triggeredReasons: safety.triggers,
      securityBarrierDetected: "none",
      notes: "Application prepared and exported for manual candidate submission. Zero automated submission attempted.",
    }

    return {
      success: true,
      auditLog,
      message: "Application prepared. Complete submission on the original site.",
      actionCompleted: "prepared",
    }
  }

  // 3. SENSITIVE TRIGGERS PRESENT WITHOUT EXPLICIT USER APPROVAL
  // In assisted_apply or authorized_auto_apply, ASCI must NEVER submit without user confirmation of legal/visa/salary/demographic fields!
  if (safety.triggers.length > 0 && !userExplicitApproval) {
    const auditLog: ApplicationAuditLogEntry = {
      id: logId,
      opportunityId: opportunity.id,
      opportunityTitle: opportunity.role,
      company: opportunity.company,
      location: opportunity.location,
      source: opportunity.sourceName,
      applicationUrl: opportunity.applicationUrl,
      timestamp,
      mode: preferences.mode,
      resumeVersionUsed: {
        id: application.resume.selectedVersionId,
        name: application.resume.selectedVersionName,
        matchScore: application.resume.matchScore,
      },
      answersSubmitted: compileSubmittedAnswers(application, false),
      authorizationState: "paused_user_approval_required",
      applicationStatus: "pending_approval",
      triggeredReasons: safety.triggers,
      securityBarrierDetected: "none",
      notes: `Halted for explicit user approval due to ${safety.triggers.length} sensitive item(s). ASCI never silently submits user consent.`,
    }

    return {
      success: false,
      auditLog,
      message: `User review required before submission (${safety.triggers.map((t) => t.title).join(", ")}).`,
      actionCompleted: "paused_for_review",
    }
  }

  // 4. ASSISTED APPLY OR AUTHORIZED AUTO-APPLY (Explicitly Authorized or 0 Triggers)
  const isAutoApplied = preferences.mode === "authorized_auto_apply" && safety.triggers.length === 0
  const authState = isAutoApplied
    ? "auto_applied_within_bounds"
    : "assisted_user_confirmed"

  const auditLog: ApplicationAuditLogEntry = {
    id: logId,
    opportunityId: opportunity.id,
    opportunityTitle: opportunity.role,
    company: opportunity.company,
    location: opportunity.location,
    source: opportunity.sourceName,
    applicationUrl: opportunity.applicationUrl,
    timestamp,
    mode: preferences.mode,
    resumeVersionUsed: {
      id: application.resume.selectedVersionId,
      name: application.resume.selectedVersionName,
      matchScore: application.resume.matchScore,
    },
    answersSubmitted: compileSubmittedAnswers(application, true),
    authorizationState: authState,
    applicationStatus: "submitted",
    triggeredReasons: safety.triggers,
    securityBarrierDetected: "none",
    notes: isAutoApplied
      ? "Auto-applied under explicit user bounds: 0 sensitive triggers present, quota valid, non-duplicate."
      : "Application reviewed and explicitly approved by candidate prior to submission.",
    externalConfirmationId: `CONF-${Date.now().toString().slice(-6)}`,
  }

  return {
    success: true,
    auditLog,
    message: isAutoApplied
      ? `Application successfully submitted for ${opportunity.role} at ${opportunity.company}.`
      : `Application authorized by candidate and submitted to ${opportunity.company}.`,
    actionCompleted: "submitted",
  }
}
