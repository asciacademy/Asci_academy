import { describe, it, expect } from "vitest"
import {
  evaluateApplicationSafety,
  compileSubmittedAnswers,
  processApplicationAction,
  PORTALS_WITH_SECURITY_BARRIERS,
} from "@/lib/authorized-assistant/approval-engine"
import {
  DEFAULT_ASSISTANT_PREFERENCES,
  SEED_AUDIT_LOG_ENTRIES,
  getVelocityMetrics,
} from "@/lib/authorized-assistant/assistant-store"
import { createNormalizedApplication, APPLICATION_OPPORTUNITIES } from "@/lib/application-assistant/assistant-engine"
import type { AutoApplyPreferences, ApplicationAuditLogEntry } from "@/lib/authorized-assistant/types"

describe("ASCI Authorized Application Assistant - Safety & Rules", () => {
  const sampleOpp = APPLICATION_OPPORTUNITIES[0] // Google AI Systems
  const sampleApp = createNormalizedApplication(sampleOpp.id)

  it("1. Strict Safety Gate: Requires confirmation when legal declarations are present", () => {
    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      mode: "authorized_auto_apply",
      requireReviewTriggers: {
        ...DEFAULT_ASSISTANT_PREFERENCES.requireReviewTriggers,
        legalDeclarations: true,
      },
    }

    // App has legal declaration
    const testApp = {
      ...sampleApp,
      declarations: {
        ...sampleApp.declarations,
        acknowledgementAgreed: true,
      },
    }

    const safety = evaluateApplicationSafety(sampleOpp, testApp, prefs, [])
    expect(safety.isSafeForAutoSubmit).toBe(false)
    expect(safety.triggers.some((t) => t.category === "legal_declarations")).toBe(true)

    // Attempting auto-apply without explicit confirmation must fail and pause
    const result = processApplicationAction({
      opportunity: sampleOpp,
      application: testApp,
      preferences: prefs,
      userExplicitApproval: false,
    })

    expect(result.success).toBe(false)
    expect(result.actionCompleted).toBe("paused_for_review")
    expect(result.auditLog.authorizationState).toBe("paused_user_approval_required")
    expect(result.auditLog.applicationStatus).toBe("pending_approval")
  })

  it("2. Strict Safety Gate: Requires confirmation when work authorization & sponsorship questions exist", () => {
    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      mode: "authorized_auto_apply",
    }

    const testApp = {
      ...sampleApp,
      screeningAnswers: [
        {
          id: "sq-visa-test",
          question: "Will you now or in the future require visa sponsorship?",
          type: "boolean" as const,
          suggestedAnswer: "No",
          userAnswer: "",
          sourceFactTrace: "Requires candidate verification",
          required: true,
        },
      ],
    }

    const safety = evaluateApplicationSafety(sampleOpp, testApp, prefs, [])
    expect(safety.isSafeForAutoSubmit).toBe(false)
    expect(safety.triggers.some((t) => t.category === "visa_sponsorship")).toBe(true)
  })

  it("3. Strict Safety Gate: Requires confirmation when salary questions exist", () => {
    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      mode: "authorized_auto_apply",
    }

    const testApp = {
      ...sampleApp,
      screeningAnswers: [
        {
          id: "sq-sal-test",
          question: "What is your expected CTC in INR LPA?",
          type: "number" as const,
          suggestedAnswer: "18 LPA",
          userAnswer: "",
          sourceFactTrace: "Requires candidate verification",
          required: true,
        },
      ],
    }

    const safety = evaluateApplicationSafety(sampleOpp, testApp, prefs, [])
    expect(safety.isSafeForAutoSubmit).toBe(false)
    expect(safety.triggers.some((t) => t.category === "salary_expectations")).toBe(true)
  })

  it("4. Strict Safety Gate: Requires confirmation when demographic questions exist", () => {
    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      mode: "authorized_auto_apply",
    }

    const testApp = {
      ...sampleApp,
      screeningAnswers: [
        {
          id: "sq-demo-test",
          question: "Please specify your gender identity (voluntary demographic self-identification):",
          type: "choice" as const,
          suggestedAnswer: "Decline to state",
          userAnswer: "",
          sourceFactTrace: "Demographic survey",
          required: false,
        },
      ],
    }

    const safety = evaluateApplicationSafety(sampleOpp, testApp, prefs, [])
    expect(safety.isSafeForAutoSubmit).toBe(false)
    expect(safety.triggers.some((t) => t.category === "demographic_questions")).toBe(true)
  })

  it("5. Security Barrier Policy: Never attempts to bypass CAPTCHA or bot protection", () => {
    // Adobe design systems has a known CAPTCHA barrier
    const adobeOpp = {
      ...sampleOpp,
      id: "opp-adobe-design-systems",
      company: "Adobe",
    }

    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      mode: "authorized_auto_apply",
    }

    const result = processApplicationAction({
      opportunity: adobeOpp,
      application: sampleApp,
      preferences: prefs,
      userExplicitApproval: true,
    })

    // Must halt immediately with exact message
    expect(result.success).toBe(false)
    expect(result.actionCompleted).toBe("blocked_barrier")
    expect(result.message).toBe("Application prepared. Complete submission on the original site.")
    expect(result.auditLog.authorizationState).toBe("blocked_by_security_barrier")
    expect(result.auditLog.applicationStatus).toBe("blocked_security_barrier")
    expect(result.auditLog.securityBarrierDetected).toBe("captcha_challenge")
  })

  it("6. Deduplication: Strictly prevents duplicate applications to the same opportunity", () => {
    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      mode: "authorized_auto_apply",
    }

    const existingAuditLog: ApplicationAuditLogEntry = {
      ...SEED_AUDIT_LOG_ENTRIES[0],
      opportunityId: sampleOpp.id,
      applicationStatus: "submitted",
    }

    const safety = evaluateApplicationSafety(sampleOpp, sampleApp, prefs, [existingAuditLog])
    expect(safety.isDuplicate).toBe(true)
    expect(safety.isSafeForAutoSubmit).toBe(false)
    expect(safety.triggers.some((t) => t.category === "duplicate_detected")).toBe(true)
  })

  it("7. Velocity & Quotas: Halts submission when daily application limit is reached", () => {
    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      limits: {
        maxApplicationsPerDay: 2,
        maxApplicationsPerWeek: 10,
      },
    }

    // 2 applications already submitted today
    const nowIso = new Date().toISOString()
    const mockLogs: ApplicationAuditLogEntry[] = [
      { ...SEED_AUDIT_LOG_ENTRIES[0], id: "log-1", opportunityId: "opp-1", timestamp: nowIso, applicationStatus: "submitted" },
      { ...SEED_AUDIT_LOG_ENTRIES[0], id: "log-2", opportunityId: "opp-2", timestamp: nowIso, applicationStatus: "submitted" },
    ]

    const velocity = getVelocityMetrics(mockLogs, prefs.limits)
    expect(velocity.appliedToday).toBe(2)
    expect(velocity.isDailyQuotaFull).toBe(true)

    const safety = evaluateApplicationSafety(sampleOpp, sampleApp, prefs, mockLogs)
    expect(safety.quotaStatus.isQuotaExceeded).toBe(true)
    expect(safety.isSafeForAutoSubmit).toBe(false)
    expect(safety.triggers.some((t) => t.category === "quota_limit_exceeded")).toBe(true)
  })

  it("8. Exclusion Rules: Blocks specific companies and night shift roles", () => {
    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      exclusions: {
        nightShifts: true,
        specificCompanies: ["Revature", "BlacklistedCorp"],
        unpaidInternships: true,
        contractOnly: false,
      },
    }

    const excludedOpp = {
      ...sampleOpp,
      company: "Revature",
    }

    const safety = evaluateApplicationSafety(excludedOpp, sampleApp, prefs, [])
    expect(safety.triggers.some((t) => t.category === "exclusion_rule_matched")).toBe(true)
    expect(safety.isSafeForAutoSubmit).toBe(false)
  })

  it("9. Application Modes: Prepare mode outputs manual package without submitting", () => {
    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      mode: "prepare",
    }

    const result = processApplicationAction({
      opportunity: sampleOpp,
      application: sampleApp,
      preferences: prefs,
      userExplicitApproval: false,
    })

    expect(result.success).toBe(true)
    expect(result.actionCompleted).toBe("prepared")
    expect(result.auditLog.authorizationState).toBe("manual_preparation")
    expect(result.auditLog.applicationStatus).toBe("prepared")
  })

  it("10. Application Modes: Assisted Apply submits ONLY when user provides explicit approval", () => {
    const prefs: AutoApplyPreferences = {
      ...DEFAULT_ASSISTANT_PREFERENCES,
      mode: "assisted_apply",
    }

    // Without user confirmation -> paused
    const unconfirmed = processApplicationAction({
      opportunity: sampleOpp,
      application: sampleApp,
      preferences: prefs,
      userExplicitApproval: false,
    })
    expect(unconfirmed.actionCompleted).toBe("paused_for_review")

    // With explicit candidate confirmation -> approved
    const confirmed = processApplicationAction({
      opportunity: sampleOpp,
      application: sampleApp,
      preferences: prefs,
      userExplicitApproval: true,
    })
    expect(confirmed.success).toBe(true)
    expect(confirmed.actionCompleted).toBe("submitted")
    expect(confirmed.auditLog.authorizationState).toBe("assisted_user_confirmed")
    expect(confirmed.auditLog.applicationStatus).toBe("submitted")
  })

  it("11. Comprehensive Audit Log: Every entry records opportunity, timestamp, source, resume used, and answers submitted", () => {
    const answers = compileSubmittedAnswers(sampleApp, true)
    expect(answers.length).toBeGreaterThan(4)
    expect(answers.some((a) => a.category === "personal")).toBe(true)
    expect(answers.some((a) => a.category === "education")).toBe(true)
    expect(answers.some((a) => a.category === "profile")).toBe(true)
    expect(answers.some((a) => a.category === "declaration")).toBe(true)

    const confirmed = processApplicationAction({
      opportunity: sampleOpp,
      application: sampleApp,
      preferences: { ...DEFAULT_ASSISTANT_PREFERENCES, mode: "assisted_apply" },
      userExplicitApproval: true,
    })

    const log = confirmed.auditLog
    expect(log.opportunityId).toBe(sampleOpp.id)
    expect(log.opportunityTitle).toBe(sampleOpp.role)
    expect(log.company).toBe(sampleOpp.company)
    expect(log.source).toBe(sampleOpp.sourceName)
    expect(log.timestamp).toBeTruthy()
    expect(log.resumeVersionUsed.name).toBeTruthy()
    expect(log.answersSubmitted.length).toBeGreaterThan(0)
    expect(log.authorizationState).toBe("assisted_user_confirmed")
    expect(log.applicationStatus).toBe("submitted")
  })
})
