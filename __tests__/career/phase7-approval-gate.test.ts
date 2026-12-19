import { describe, expect, it } from "vitest"
import { processApplicationAction } from "@/lib/authorized-assistant/approval-engine"
import { DEFAULT_ASSISTANT_PREFERENCES } from "@/lib/authorized-assistant/assistant-store"
import { APPLICATION_OPPORTUNITIES, createNormalizedApplication } from "@/lib/application-assistant/assistant-engine"

describe("Phase 7 auto-apply approval gate", () => {
  it("never submits an application without explicit per-submission approval even in authorized_auto_apply mode", () => {
    const opp = APPLICATION_OPPORTUNITIES[0]
    const app = createNormalizedApplication(opp)
    // Remove sensitive/blocking questionnaire items so triggers can be 0
    app.questionnaire = []

    const res = processApplicationAction({
      opportunity: opp,
      application: app,
      preferences: {
        ...DEFAULT_ASSISTANT_PREFERENCES,
        mode: "authorized_auto_apply",
      },
      userExplicitApproval: false,
    })

    if (res.actionCompleted !== "blocked_barrier") {
      expect(res.success).toBe(false)
      expect(res.actionCompleted).toBe("paused_for_review")
      expect(res.auditLog.applicationStatus).toBe("pending_approval")
      expect(res.auditLog.authorizationState).toBe("paused_user_approval_required")
    }
  })

  it("allows recording submission when the user explicitly approves that exact submission", () => {
    const opp = APPLICATION_OPPORTUNITIES.find(
      (o) => o.id !== "opp-adobe-design-systems" && o.id !== "opp-meta-infra"
    )!
    const app = createNormalizedApplication(opp)
    app.questionnaire = []

    const res = processApplicationAction({
      opportunity: opp,
      application: app,
      preferences: {
        ...DEFAULT_ASSISTANT_PREFERENCES,
        mode: "assisted_apply",
      },
      userExplicitApproval: true,
    })

    expect(res.success).toBe(true)
    expect(res.actionCompleted).toBe("submitted")
    expect(res.auditLog.authorizationState).toBe("assisted_user_confirmed")
  })
})
