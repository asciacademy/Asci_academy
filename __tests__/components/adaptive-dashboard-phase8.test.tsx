import { describe, it, expect, beforeEach, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import {
  SignalsAggregator,
  AdaptivePrioritizer,
  AdaptiveExplainer,
  AdaptiveFeedbackStore,
  ABTestingEngine,
  ACTIVE_EXPERIMENTS,
  ProgressMetricsTracker,
  type CandidateItem,
  type StudentInteractionSignals,
} from "@/lib/adaptive-dashboard"
import {
  AdaptiveRecommendationCard,
  WhyAmISeeingThisModal,
  ABExperimentIndicator,
} from "@/components/adaptive"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"

describe("ASCI ACADEMY — PHASE 8: Adaptive Dashboard & Continuous Optimization", () => {
  beforeEach(() => {
    const store: Record<string, string> = {}
    const mockLocalStorage = {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => {
        store[key] = value
      },
      removeItem: (key: string) => {
        delete store[key]
      },
      clear: () => {
        Object.keys(store).forEach((k) => delete store[k])
      },
      length: 0,
      key: (i: number) => null,
    }

    if (typeof (globalThis as any).localStorage === "undefined") {
      ;(globalThis as any).localStorage = mockLocalStorage
    } else {
      Object.assign((globalThis as any).localStorage, mockLocalStorage)
    }

    if (typeof (globalThis as any).window === "undefined") {
      ;(globalThis as any).window = {
        localStorage: mockLocalStorage,
        dispatchEvent: vi.fn(),
      }
    } else {
      Object.defineProperty((globalThis as any).window, "localStorage", {
        value: mockLocalStorage,
        writable: true,
      })
      ;(globalThis as any).window.dispatchEvent = vi.fn()
    }

    AdaptiveFeedbackStore.clearFeedback()
  })

  // =========================================================================
  // 1. LEGITIMATE SIGNALS WITHOUT OVER-TRACKING
  // =========================================================================
  describe("1. Signals Aggregator & Anti-Vanity Integrity", () => {
    it("aggregates all 11 legitimate learning signals without invasive telemetry bloat", () => {
      const now = new Date().toISOString()
      const signals = SignalsAggregator.aggregateSignals({
        careerGoal: "AI Engineer",
        timeAvailabilityHours: 12,
        customLessonCompletions: [
          {
            lessonId: "les-rag-1",
            lessonTitle: "RAG Fundamentals",
            courseId: "ai-rag",
            courseTitle: "AI Engineering Foundations",
            topic: "RAG",
            completedAt: now,
          },
        ],
        customPracticeCompletions: [
          {
            problemId: "prob-knn",
            title: "Cosine Similarity & Vector Distance",
            topic: "Algorithms",
            difficulty: "Medium",
            completedAt: now,
          },
          {
            problemId: "prob-bfs",
            title: "Breadth-First Search on Graphs",
            topic: "Algorithms",
            difficulty: "Medium",
            completedAt: now,
          },
        ],
        customProjectActivities: [
          {
            projectId: "proj-agent",
            title: "Agentic Knowledge Assistant",
            topic: "AI Agent",
            status: "in_progress",
            updatedAt: now,
          },
        ],
        customSavedOpportunities: [
          {
            id: "opp-fellowship",
            title: "AI Research Fellowship",
            organization: "Bengaluru AI Lab",
            type: "fellowship",
            savedAt: now,
          },
        ],
        customDismissals: [
          {
            id: "cand-random-java",
            type: "course",
            title: "Java Spring Boot",
            dismissedCount: 2,
            lastDismissedAt: now,
          },
        ],
        customApplications: [
          {
            id: "app-1",
            opportunityId: "opp-fellowship",
            title: "AI Research Fellowship",
            organization: "Bengaluru AI Lab",
            status: "applied",
            appliedAt: now,
          },
        ],
        customDeadlines: [
          {
            id: "dl-1",
            title: "AI Research Fellowship",
            type: "opportunity",
            deadline: "Tomorrow, 11:59 PM",
            hoursRemaining: 34,
            isUrgent: true,
            isExpired: false,
          },
          {
            id: "dl-past",
            title: "Expired Winter Hackathon",
            type: "opportunity",
            deadline: "Yesterday",
            hoursRemaining: 0,
            isUrgent: false,
            isExpired: true,
          },
        ],
      })

      expect(signals.careerGoal).toBe("AI Engineer")
      expect(signals.timeAvailabilityHours).toBe(12)
      expect(signals.lessonCompletions).toHaveLength(1)
      expect(signals.practiceCompletions).toHaveLength(2)
      expect(signals.projectActivities).toHaveLength(1)
      expect(signals.savedOpportunities).toHaveLength(1)
      expect(signals.dismissedRecommendations).toHaveLength(1)
      expect(signals.applications).toHaveLength(1)
      expect(signals.deadlineProximity).toHaveLength(2)

      // Recent completion detection
      const recent = SignalsAggregator.getMostRecentCompletion(signals, 48)
      expect(recent).not.toBeNull()
      expect(recent?.title).toBe("RAG Fundamentals")
      expect(recent?.topic).toBe("RAG")

      // Practice momentum detection (>= 2 problems solved recently)
      expect(SignalsAggregator.hasPracticeMomentum(signals, 7)).toBe(true)

      // Urgent unexpired deadlines (<= 72h)
      const urgent = SignalsAggregator.getUrgentDeadlines(signals)
      expect(urgent).toHaveLength(1)
      expect(urgent[0].id).toBe("dl-1")

      // Expired deadlines detection
      const expired = SignalsAggregator.getExpiredDeadlines(signals)
      expect(expired).toHaveLength(1)
      expect(expired[0].id).toBe("dl-past")
    })
  })

  // =========================================================================
  // 2. RECENCY & ADAPTIVE PRIORITY
  // =========================================================================
  describe("2. Adaptive Priority & Recency Rule", () => {
    it("enforces canonical rule: completing RAG Fundamentals prioritizes RAG project and suppresses random Java", () => {
      const now = new Date().toISOString()
      const signals: StudentInteractionSignals = {
        courseProgress: [],
        lessonCompletions: [
          {
            lessonId: "les-rag-1",
            lessonTitle: "RAG Fundamentals",
            courseId: "c-rag",
            courseTitle: "Retrieval Augmented Generation",
            topic: "RAG",
            completedAt: now,
          },
        ],
        practiceCompletions: [],
        projectActivities: [],
        savedOpportunities: [],
        dismissedRecommendations: [],
        applications: [],
        careerGoal: "AI Engineer",
        timeAvailabilityHours: 10,
        loginFrequency: { streakDays: 4, totalVisits: 10, lastLoginAt: now, daysSinceLastActive: 0 },
        deadlineProximity: [],
      }

      const candidates: CandidateItem[] = [
        {
          id: "rec-rag-proj",
          type: "project",
          title: "RAG Knowledge Assistant",
          subtitle: "Build production vector DB retrieval",
          topic: "RAG",
          baseScore: 85,
          actionLabel: "Build Project",
          actionHref: "/projects/rag",
        },
        {
          id: "rec-random-java",
          type: "course",
          title: "Java Spring Boot Architecture",
          subtitle: "Enterprise backend",
          topic: "Java",
          baseScore: 80,
          actionLabel: "Start Course",
          actionHref: "/courses/java",
        },
      ]

      const prioritized = AdaptivePrioritizer.prioritizeRecommendations(candidates, signals)

      // RAG project must be ranked #1 with a strong recency multiplier
      expect(prioritized.length).toBeGreaterThanOrEqual(1)
      expect(prioritized[0].id).toBe("rec-rag-proj")
      expect(prioritized[0].recencyMultiplier).toBe(2.5) // Boosted for project after lesson
      expect(prioritized[0].finalScore).toBeGreaterThan(200)

      // Random Java course is heavily penalized/suppressed
      const javaRec = prioritized.find((p) => p.id === "rec-random-java")
      if (javaRec) {
        expect(javaRec.recencyMultiplier).toBeLessThanOrEqual(0.2)
        expect(javaRec.finalScore).toBeLessThan(prioritized[0].finalScore)
      }
    })

    it("increases practice recommendations when student exhibits coding practice momentum", () => {
      const now = new Date().toISOString()
      const signals: StudentInteractionSignals = {
        courseProgress: [],
        lessonCompletions: [],
        practiceCompletions: [
          {
            problemId: "p-1",
            title: "Two Sum",
            topic: "Algorithms",
            difficulty: "Easy",
            completedAt: now,
          },
          {
            problemId: "p-2",
            title: "Longest Substring",
            topic: "Algorithms",
            difficulty: "Medium",
            completedAt: now,
          },
        ],
        projectActivities: [],
        savedOpportunities: [],
        dismissedRecommendations: [],
        applications: [],
        careerGoal: "AI Engineer",
        timeAvailabilityHours: 8,
        loginFrequency: { streakDays: 5, totalVisits: 12, lastLoginAt: now, daysSinceLastActive: 0 },
        deadlineProximity: [],
      }

      const candidates: CandidateItem[] = [
        {
          id: "cand-practice-tree",
          type: "practice",
          title: "Invert Binary Tree",
          subtitle: "Tree algorithms challenge",
          topic: "Algorithms",
          baseScore: 80,
          actionLabel: "Solve Problem",
          actionHref: "/practice/invert-binary-tree",
        },
      ]

      const prioritized = AdaptivePrioritizer.prioritizeRecommendations(candidates, signals)
      expect(prioritized[0].practiceMultiplier).toBe(1.8)
      expect(prioritized[0].finalScore).toBe(Math.round(80 * 1.8))
    })

    it("surfaces approaching deadlines (< 72h) and completely removes expired opportunities", () => {
      const signals: StudentInteractionSignals = {
        courseProgress: [],
        lessonCompletions: [],
        practiceCompletions: [],
        projectActivities: [],
        savedOpportunities: [],
        dismissedRecommendations: [],
        applications: [],
        careerGoal: "AI Engineer",
        timeAvailabilityHours: 10,
        loginFrequency: { streakDays: 2, totalVisits: 4, lastLoginAt: new Date().toISOString(), daysSinceLastActive: 0 },
        deadlineProximity: [],
      }

      const candidates: CandidateItem[] = [
        {
          id: "opp-urgent",
          type: "opportunity",
          title: "AI Research Residency",
          subtitle: "Closing soon",
          topic: "Research",
          baseScore: 80,
          deadline: "Closes in 20 hours",
          hoursRemaining: 20, // Urgent < 24h
          isExpired: false,
          actionLabel: "Apply",
          actionHref: "/career/residency",
        },
        {
          id: "opp-expired",
          type: "opportunity",
          title: "Past Summer Fellowship",
          subtitle: "Expired",
          topic: "Fellowship",
          baseScore: 90,
          deadline: "Expired yesterday",
          hoursRemaining: -5, // Expired
          isExpired: true,
          actionLabel: "Apply",
          actionHref: "/career/past",
        },
      ]

      const prioritized = AdaptivePrioritizer.prioritizeRecommendations(candidates, signals)

      // Urgent item boosted with deadlineMultiplier
      const urgent = prioritized.find((p) => p.id === "opp-urgent")
      expect(urgent).toBeDefined()
      expect(urgent?.deadlineMultiplier).toBe(2.8)
      expect(urgent?.urgencyBadge).toContain("Closes in 20h · Urgent")

      // Expired item MUST disappear completely
      const expired = prioritized.find((p) => p.id === "opp-expired")
      expect(expired).toBeUndefined()
    })

    it("reduces priority when a recommendation is repeatedly ignored or dismissed", () => {
      const now = new Date().toISOString()
      const signals: StudentInteractionSignals = {
        courseProgress: [],
        lessonCompletions: [],
        practiceCompletions: [],
        projectActivities: [],
        savedOpportunities: [],
        dismissedRecommendations: [
          {
            id: "ignored-item",
            type: "course",
            title: "Ignored Subject",
            dismissedCount: 2, // Ignored repeatedly
            lastDismissedAt: now,
          },
        ],
        applications: [],
        careerGoal: "AI Engineer",
        timeAvailabilityHours: 10,
        loginFrequency: { streakDays: 1, totalVisits: 2, lastLoginAt: now, daysSinceLastActive: 0 },
        deadlineProximity: [],
      }

      const candidates: CandidateItem[] = [
        {
          id: "ignored-item",
          type: "course",
          title: "Ignored Subject",
          subtitle: "Frequently skipped",
          topic: "General",
          baseScore: 80,
          actionLabel: "View",
          actionHref: "/courses/ignored",
        },
      ]

      const prioritized = AdaptivePrioritizer.prioritizeRecommendations(candidates, signals)
      if (prioritized.length > 0) {
        expect(prioritized[0].feedbackMultiplier).toBeLessThanOrEqual(0.15)
        expect(prioritized[0].finalScore).toBeLessThanOrEqual(15)
      }
    })
  })

  // =========================================================================
  // 3. TRANSPARENT EXPLAINABILITY: "WHY AM I SEEING THIS?"
  // =========================================================================
  describe("3. Transparent Explainability Engine", () => {
    it("generates honest, student-facing 3-point explanation connecting signals to recommendation", () => {
      const signals: StudentInteractionSignals = {
        courseProgress: [],
        lessonCompletions: [
          {
            lessonId: "l-1",
            lessonTitle: "RAG Fundamentals",
            courseId: "c-1",
            courseTitle: "AI Foundations",
            topic: "RAG",
            completedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
          },
        ],
        practiceCompletions: [],
        projectActivities: [],
        savedOpportunities: [],
        dismissedRecommendations: [],
        applications: [],
        careerGoal: "AI Engineer",
        timeAvailabilityHours: 10,
        loginFrequency: { streakDays: 3, totalVisits: 6, lastLoginAt: new Date().toISOString(), daysSinceLastActive: 0 },
        deadlineProximity: [],
      }

      const recent = SignalsAggregator.getMostRecentCompletion(signals, 48)

      const explanation = AdaptiveExplainer.explainRecommendation(
        {
          id: "rec-rag",
          type: "project",
          title: "RAG Knowledge Assistant",
          topic: "RAG",
          recencyMultiplier: 2.5,
          finalScore: 212,
        },
        signals,
        recent
      )

      expect(explanation.headline).toBe("Why this project?")
      expect(explanation.primaryReason).toContain("RAG Fundamentals")
      expect(explanation.reasonsList).toHaveLength(3)
      expect(explanation.reasonsList[0]).toContain("RAG Fundamentals")
      expect(explanation.reasonsList[1]).toContain("AI Engineer")
      expect(explanation.signalsUsed).toContain("Target Goal: AI Engineer")
      expect(explanation.recencyBoost).toContain("+150% recency match")
    })
  })

  // =========================================================================
  // 4. USER FEEDBACK ACTIONS
  // =========================================================================
  describe("4. Student Feedback System", () => {
    it("supports all 5 feedback actions: Useful, Not relevant, Already know this, Not interested, Save", () => {
      // 1. Useful
      AdaptiveFeedbackStore.recordFeedback("item-1", "project", "RAG Assistant", "Useful", "RAG")
      expect(AdaptiveFeedbackStore.getFeedbackForItem("item-1")).toBe("Useful")
      expect(AdaptiveFeedbackStore.calculateFeedbackMultiplier("item-1", "RAG")).toBe(1.5)

      // 2. Already know this (drops multiplier to 0 and marks skill in local storage)
      AdaptiveFeedbackStore.recordFeedback("item-2", "course", "Intro to Python", "Already know this", "Python")
      expect(AdaptiveFeedbackStore.getFeedbackForItem("item-2")).toBe("Already know this")
      expect(AdaptiveFeedbackStore.calculateFeedbackMultiplier("item-2", "Python")).toBe(0.0)

      // 3. Not interested (heavy demotion)
      AdaptiveFeedbackStore.recordFeedback("item-3", "course", "Java Basics", "Not interested", "Java")
      expect(AdaptiveFeedbackStore.getFeedbackForItem("item-3")).toBe("Not interested")
      expect(AdaptiveFeedbackStore.calculateFeedbackMultiplier("item-3", "Java")).toBe(0.1)

      // 4. Not relevant
      AdaptiveFeedbackStore.recordFeedback("item-4", "opportunity", "Marketing Intern", "Not relevant", "Marketing")
      expect(AdaptiveFeedbackStore.calculateFeedbackMultiplier("item-4")).toBe(0.2)

      // 5. Save (boosts and persists)
      AdaptiveFeedbackStore.recordFeedback("item-5", "opportunity", "AI Residency", "Save", "AI")
      expect(AdaptiveFeedbackStore.getFeedbackForItem("item-5")).toBe("Save")
      expect(AdaptiveFeedbackStore.calculateFeedbackMultiplier("item-5")).toBe(1.3)
    })
  })

  // =========================================================================
  // 5. A/B EXPERIMENTATION INFRASTRUCTURE
  // =========================================================================
  describe("5. A/B Testing & Safe Experimentation Engine", () => {
    it("configures all 5 required A/B experiments and strictly protects essential navigation", () => {
      // Ensure all 5 experiments exist
      expect(ACTIVE_EXPERIMENTS.cta_wording).toBeDefined()
      expect(ACTIVE_EXPERIMENTS.section_ordering).toBeDefined()
      expect(ACTIVE_EXPERIMENTS.recommendation_count).toBeDefined()
      expect(ACTIVE_EXPERIMENTS.layout_density).toBeDefined()
      expect(ACTIVE_EXPERIMENTS.onboarding_flow).toBeDefined()

      // Essential navigation guard: must never be flagged as navigation
      expect(ACTIVE_EXPERIMENTS.cta_wording.isNavigation).toBe(false)
      expect(ACTIVE_EXPERIMENTS.section_ordering.isNavigation).toBe(false)

      // Throws if navigation tampering is attempted
      expect(() => {
        ABTestingEngine.assertSafeExperimentation({
          id: "essential_navigation" as any,
          name: "Tampered Navigation",
          hypothesis: "Invalid",
          targetMetric: "none",
          variants: [],
          isNavigation: true as any,
        })
      }).toThrow(/A\/B testing essential navigation is strictly prohibited/i)

      // Deterministic variant assignment
      const variant1 = ABTestingEngine.getVariant("section_ordering", "user-alice-123")
      const variant2 = ABTestingEngine.getVariant("section_ordering", "user-alice-123")
      expect(variant1.id).toBe(variant2.id) // Deterministic, no flickering
    })
  })

  // =========================================================================
  // 6. STUDENT PROGRESS SUCCESS METRICS
  // =========================================================================
  describe("6. Authentic Student Progress Metrics", () => {
    it("measures real learning outcomes and explicitly rejects vanity click traps", () => {
      const now = new Date().toISOString()
      const signals: StudentInteractionSignals = {
        courseProgress: [],
        lessonCompletions: [
          { lessonId: "l-1", lessonTitle: "RAG", courseId: "c-1", courseTitle: "AI", topic: "RAG", completedAt: now },
        ],
        practiceCompletions: [
          { problemId: "p-1", title: "Two Sum", topic: "Algorithms", difficulty: "Easy", completedAt: now },
        ],
        projectActivities: [
          { projectId: "pr-1", title: "RAG Agent", topic: "RAG", status: "completed", updatedAt: now },
        ],
        savedOpportunities: [
          { id: "o-1", title: "AI Residency", organization: "Lab", type: "job", savedAt: now },
        ],
        dismissedRecommendations: [],
        applications: [
          { id: "a-1", opportunityId: "o-1", title: "AI Residency", organization: "Lab", status: "applied", appliedAt: now },
        ],
        careerGoal: "AI Engineer",
        timeAvailabilityHours: 10,
        loginFrequency: { streakDays: 4, totalVisits: 10, lastLoginAt: now, daysSinceLastActive: 0 },
        deadlineProximity: [],
      }

      ProgressMetricsTracker.markDashboardMount()
      ProgressMetricsTracker.recordFirstUsefulAction("project")

      const metrics = ProgressMetricsTracker.calculateProgressMetrics(signals)
      expect(metrics.learningCompletionsCount).toBe(1)
      expect(metrics.practiceCompletionsCount).toBe(1)
      expect(metrics.projectCompletionsCount).toBe(1)
      expect(metrics.opportunitySavesCount).toBe(1)
      expect(metrics.applicationsSubmittedCount).toBe(1)
      expect(metrics.overallProgressScore).toBeGreaterThan(50)

      // Strict Anti-Vanity Proof
      expect(metrics.nonVanityDeclaration).toContain("Strict Anti-Vanity Enforcement")
      expect(ProgressMetricsTracker.validateNonVanityMetric("clicks")).toBe(false)
      expect(ProgressMetricsTracker.validateNonVanityMetric("session_duration")).toBe(false)
      expect(ProgressMetricsTracker.validateNonVanityMetric("card_impressions")).toBe(false)
      expect(ProgressMetricsTracker.validateNonVanityMetric("learning_completion")).toBe(true)
      expect(ProgressMetricsTracker.validateNonVanityMetric("project_completion")).toBe(true)
    })
  })

  // =========================================================================
  // 7. UI COMPONENTS RENDERING
  // =========================================================================
  describe("7. UI Components Rendering", () => {
    it("renders AdaptiveRecommendationCard with 'Why am I seeing this?' button and feedback menu", () => {
      const sampleRec = {
        id: "rec-test-1",
        type: "project" as const,
        title: "RAG Knowledge Assistant",
        subtitle: "Production LLM retrieval pipeline",
        topic: "RAG",
        baseScore: 90,
        recencyMultiplier: 2.5,
        deadlineMultiplier: 1.0,
        practiceMultiplier: 1.0,
        feedbackMultiplier: 1.0,
        finalScore: 225,
        actionLabel: "Build Project",
        actionHref: "/projects/rag",
        estimatedMinutes: 120,
        matchScore: 95,
        tags: ["RAG", "Python"],
        whyAmISeeingThis: {
          headline: "Why this project?",
          primaryReason: "Triggered by your completion of RAG Fundamentals.",
          signalsUsed: ["Lesson Completion: RAG Fundamentals", "Career Goal: AI Engineer"],
          reasonsList: [
            "Completed RAG Fundamentals.",
            "Requires portfolio evidence.",
            "Demonstrates 3 key skills.",
          ],
          calculatedScore: 225,
        },
      }

      const html = renderToStaticMarkup(
        React.createElement(AdaptiveRecommendationCard, {
          recommendation: sampleRec,
        })
      )

      expect(html).toContain("RAG Knowledge Assistant")
      expect(html).toContain("Capstone Project")
      expect(html).toContain("Why this?")
      expect(html).toContain("Why:")
      expect(html).toContain("Triggered by your completion of RAG Fundamentals.")
      expect(html).toContain("Build Project")
    })

    it("renders WhyAmISeeingThisModal with 3-point explanation and active signals", () => {
      const sampleRec = {
        id: "rec-test-2",
        type: "project" as const,
        title: "Autonomous RAG Agent",
        subtitle: "Vector DB Assistant",
        topic: "RAG",
        baseScore: 92,
        recencyMultiplier: 2.5,
        deadlineMultiplier: 1.0,
        practiceMultiplier: 1.0,
        feedbackMultiplier: 1.0,
        finalScore: 230,
        actionLabel: "Build",
        actionHref: "/projects/agent",
        estimatedMinutes: 90,
        matchScore: 96,
        tags: ["RAG"],
        whyAmISeeingThis: {
          headline: "Why this project?",
          primaryReason: "Directly follows your recent completion of RAG Fundamentals.",
          signalsUsed: ["Recent Completion: RAG Fundamentals", "Target Goal: AI Engineer"],
          reasonsList: [
            "You completed RAG fundamentals.",
            "You need portfolio evidence.",
            "This project demonstrates three skills required by your target role.",
          ],
          calculatedScore: 230,
          recencyBoost: "+150% recency match",
        },
      }

      const html = renderToStaticMarkup(
        React.createElement(WhyAmISeeingThisModal, {
          isOpen: true,
          onClose: () => {},
          recommendation: sampleRec,
        })
      )

      expect(html).toContain("Why am I seeing this?")
      expect(html).toContain("Directly follows your recent completion of RAG Fundamentals.")
      expect(html).toContain("You completed RAG fundamentals.")
      expect(html).toContain("You need portfolio evidence.")
      expect(html).toContain("This project demonstrates three skills required by your target role.")
      expect(html).toContain("+150% recency match")
    })

    it("renders ABExperimentIndicator with experiment options", () => {
      const html = renderToStaticMarkup(React.createElement(ABExperimentIndicator))
      expect(html).toContain("A/B:")
    })

    it("renders DashboardOverview incorporating Phase 8 adaptive recommendations", () => {
      const html = renderToStaticMarkup(
        React.createElement(DashboardOverview, {
          userName: "Theja",
          streak: 4,
        })
      )

      expect(html).toContain("Theja")
      expect(html).toContain("ADAPTIVE RECOMMENDATIONS")
    })
  })
})
