import { describe, it, expect, beforeEach } from "vitest"
import {
  isPermittedCareerAttribute,
  sanitizePersonalizationMetadata,
  sanitizeCareerEntityName,
} from "@/lib/personalization/privacy-guard"
import {
  getPersonalizationState,
  savePersonalizationState,
  recordBehaviorEvent,
  recordRecommendationFeedback,
  confirmSuggestedGoalShift,
  dismissSuggestedGoalShift,
  resetPersonalization,
  INITIAL_PERSONALIZATION_STATE,
} from "@/lib/personalization/store"
import { buildWhySeeingThisExplanation } from "@/lib/personalization/explanation-builder"
import { ALL_FEEDBACK_REASONS } from "@/lib/personalization/types"

describe("Continuous Personalization Engine", () => {
  beforeEach(() => {
    // Reset local state before each test
    savePersonalizationState(INITIAL_PERSONALIZATION_STATE)
  })

  describe("Privacy Guardrail Enforcement", () => {
    it("permits career, technical skill, and educational attributes", () => {
      expect(isPermittedCareerAttribute("skills", ["Python", "FastAPI"])).toBe(true)
      expect(isPermittedCareerAttribute("target_role", "AI Engineer")).toBe(true)
      expect(isPermittedCareerAttribute("preferred_location", "Bengaluru")).toBe(true)
      expect(isPermittedCareerAttribute("work_mode", "remote")).toBe(true)
    })

    it("strictly rejects prohibited sensitive personal attributes", () => {
      expect(isPermittedCareerAttribute("religion", "any")).toBe(false)
      expect(isPermittedCareerAttribute("political_affiliation", "liberal")).toBe(false)
      expect(isPermittedCareerAttribute("race_ethnicity", "protected")).toBe(false)
      expect(isPermittedCareerAttribute("sexual_orientation", "protected")).toBe(false)
      expect(isPermittedCareerAttribute("medical_history", "private")).toBe(false)
      expect(isPermittedCareerAttribute("caste", "protected")).toBe(false)
    })

    it("sanitizes metadata by stripping any non-career sensitive fields", () => {
      const dirtyMetadata = {
        courseTitle: "Deep Learning Foundations",
        technical_domain: "AI/ML",
        political_opinion: "disallowed",
        health_condition: "disallowed",
      }
      const cleaned = sanitizePersonalizationMetadata(dirtyMetadata)
      expect(cleaned.courseTitle).toBe("Deep Learning Foundations")
      expect(cleaned.technical_domain).toBe("AI/ML")
      expect(cleaned.political_opinion).toBeUndefined()
      expect(cleaned.health_condition).toBeUndefined()
    })
  })

  describe("Behavioral Learning from User Actions", () => {
    it("learns from course completions and views", () => {
      recordBehaviorEvent({
        type: "course_completed",
        entityId: "ml-foundations",
        title: "Machine Learning Foundations",
        category: "ai",
        roleRelated: "AI Engineer",
        skills: ["Python", "Machine Learning"],
      })

      const state = getPersonalizationState()
      expect(state.affinities.roleWeights["AI Engineer"]).toBeGreaterThan(0)
      expect(state.affinities.skillWeights["Python"]).toBeGreaterThan(0)
      expect(state.eventsHistory[0].title).toBe("Machine Learning Foundations")
    })

    it("learns from DSA problem solving and capstone projects", () => {
      recordBehaviorEvent({
        type: "dsa_problem_solved",
        entityId: "graph-bfs",
        title: "Shortest Path in Graph",
        category: "algorithms",
        skills: ["Graphs", "Algorithms"],
      })

      recordBehaviorEvent({
        type: "project_completed",
        entityId: "api-gateway",
        title: "Microservice API Gateway",
        roleRelated: "Backend Developer",
        skills: ["Go", "Docker"],
      })

      const state = getPersonalizationState()
      expect(state.affinities.skillWeights["Graphs"]).toBeGreaterThan(0)
      expect(state.affinities.roleWeights["Backend Developer"]).toBeGreaterThan(0)
    })

    it("learns from searches and saved companies", () => {
      recordBehaviorEvent({
        type: "search_performed",
        entityId: "search-1",
        title: "Autonomous Agent Jobs",
      })

      recordBehaviorEvent({
        type: "company_saved",
        entityId: "comp-google",
        title: "Google",
      })

      const state = getPersonalizationState()
      expect(state.searchesHistory).toContain("Autonomous Agent Jobs")
      expect(state.savedCompanies).toContain("Google")
    })
  })

  describe("Explicit Feedback Controls (6 Reasons)", () => {
    it("supports all 6 explicit feedback reasons", () => {
      expect(ALL_FEEDBACK_REASONS).toEqual([
        "Not interested",
        "Not relevant",
        "Already applied",
        "Wrong role",
        "Too advanced",
        "Too far away",
      ])
    })

    it("penalizes rejected roles and dismisses recommendations when 'Wrong role' is selected", () => {
      recordRecommendationFeedback({
        opportunityId: "opp-web-1",
        opportunityTitle: "Frontend Developer Intern",
        company: "Acme",
        role: "Frontend Developer",
        reason: "Wrong role",
      })

      const state = getPersonalizationState()
      expect(state.affinities.dismissedOpportunityIds).toContain("opp-web-1")
      expect(state.affinities.roleWeights["Frontend Developer"]).toBeLessThan(0)
      expect(state.feedbackHistory[0].reason).toBe("Wrong role")
    })

    it("marks opportunity as applied when 'Already applied' is selected", () => {
      recordRecommendationFeedback({
        opportunityId: "opp-applied-1",
        opportunityTitle: "AI Systems Engineer",
        company: "Google",
        role: "AI Engineer",
        reason: "Already applied",
      })

      const state = getPersonalizationState()
      expect(state.affinities.appliedOpportunityIds).toContain("opp-applied-1")
      expect(state.affinities.dismissedOpportunityIds).toContain("opp-applied-1")
    })
  })

  describe("Recommendation Adaptation & Goal Shift Guardrails", () => {
    it("suggests role shift when user repeatedly engages with AI Engineer and ignores Frontend Developer without silently changing career goal", () => {
      // 3 engagements with AI Engineer
      for (let i = 0; i < 3; i++) {
        recordBehaviorEvent({
          type: "opportunity_bookmarked",
          entityId: `opp-ai-${i}`,
          title: `AI Opportunity ${i}`,
          roleRelated: "AI Engineer",
          category: "ai",
        })
      }

      // 2 dismissals of Frontend Developer
      for (let i = 0; i < 2; i++) {
        recordRecommendationFeedback({
          opportunityId: `opp-fe-${i}`,
          opportunityTitle: `Frontend Opportunity ${i}`,
          company: "Tech Corp",
          role: "Frontend Developer",
          reason: "Wrong role",
        })
      }

      const state = getPersonalizationState()
      expect(state.affinities.roleWeights["AI Engineer"]).toBeGreaterThan(5)
      expect(state.affinities.roleWeights["Frontend Developer"]).toBeLessThan(0)

      // Verified goal shift suggestion is present
      expect(state.affinities.suggestedGoalShift).not.toBeNull()
      expect(state.affinities.suggestedGoalShift?.suggestedGoal).toBe("AI Engineer")

      // Confirm shift only works on explicit user confirmation
      confirmSuggestedGoalShift("AI Engineer")
      const updatedState = getPersonalizationState()
      expect(updatedState.affinities.suggestedGoalShift).toBeNull()
      expect(updatedState.affinities.roleWeights["AI Engineer"]).toBeGreaterThan(10)
    })

    it("allows dismissing suggested goal shift to keep current target role", () => {
      for (let i = 0; i < 3; i++) {
        recordBehaviorEvent({
          type: "course_viewed",
          entityId: `opp-ai-${i}`,
          title: `AI Course ${i}`,
          roleRelated: "AI Engineer",
        })
      }

      dismissSuggestedGoalShift()
      const state = getPersonalizationState()
      expect(state.affinities.suggestedGoalShift).toBeNull()
    })
  })

  describe("Why Am I Seeing This? Explanations", () => {
    it("constructs transparent, verifiable reasons with completed course & target role", () => {
      recordBehaviorEvent({
        type: "course_completed",
        entityId: "ml-foundations",
        title: "Machine Learning Foundations",
        category: "ai",
      })

      const explanation = buildWhySeeingThisExplanation({
        id: "opp-123",
        title: "AI Research Engineer",
        organization: "Google",
        roleCategory: "ai",
        skills: ["Python", "Machine Learning"],
      })

      expect(explanation.headline).toContain("AI Research Engineer")
      expect(explanation.primaryReason).toContain("Machine Learning Foundations")
      expect(explanation.triggers.length).toBeGreaterThanOrEqual(2)
      expect(explanation.triggers.some((t) => t.type === "course_completed")).toBe(true)
    })
  })

  describe("Personalization Reset", () => {
    it("resets learned weights, history, and feedback without deleting account data", () => {
      recordBehaviorEvent({
        type: "course_viewed",
        entityId: "c-1",
        title: "Python 101",
        roleRelated: "AI Engineer",
      })
      recordRecommendationFeedback({
        opportunityId: "opp-1",
        opportunityTitle: "Job 1",
        company: "X",
        role: "Dev",
        reason: "Not interested",
      })

      let state = getPersonalizationState()
      expect(state.eventsHistory.length).toBeGreaterThan(0)
      expect(state.feedbackHistory.length).toBeGreaterThan(0)

      // Perform reset
      const reset = resetPersonalization()
      expect(reset.eventsHistory).toEqual([])
      expect(reset.feedbackHistory).toEqual([])
      expect(reset.searchesHistory).toEqual([])
      expect(reset.savedCompanies).toEqual([])
      expect(reset.affinities.totalActionsCount).toBe(0)
      expect(reset.lastResetAt).not.toBeNull()
    })
  })
})
