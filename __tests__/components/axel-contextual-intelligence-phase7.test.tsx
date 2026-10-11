import { describe, it, expect, beforeEach, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import {
  AxelContextEngine,
  AxelExplainer,
  AxelMemoryStore,
  AxelContextualService,
} from "@/lib/axel-contextual"
import type {
  AxelContextualSurface,
  AxelStudentContext,
  AxelActionResult,
  AxelExplanation,
} from "@/lib/axel-contextual/types"
import { AxelContextualBar } from "@/components/axel/axel-contextual-bar"
import { AxelExplanationModal } from "@/components/axel/axel-explanation-modal"
import { AxelUserControlModal } from "@/components/axel/axel-user-control-modal"
import { AxelContextualResultDrawer } from "@/components/axel/axel-contextual-result-drawer"

describe("ASCI ACADEMY — PHASE 7: Axel Contextual Intelligence", () => {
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
  })

  // =========================================================================
  // 1. CONTEXT UNDERSTANDING ACROSS SURFACES
  // =========================================================================
  describe("1. Axel Student Context Understanding", () => {
    it("receives and hydrates all required context signals", () => {
      const context: AxelStudentContext = AxelContextEngine.resolveFullContext("/courses/rag-101", {
        currentCourse: { id: "c-rag", title: "RAG Fundamentals", progressPercent: 100 },
        currentLesson: { id: "l-vec", title: "Vector Embeddings & Retrieval", topic: "Search" },
        currentSkill: { name: "PyTorch", status: "learning", proficiencyLevel: "intermediate" },
        currentProject: { id: "p-rag", title: "RAG Knowledge Assistant", techStack: ["Python", "FastAPI"] },
        careerGoal: "AI Engineer",
        skillGaps: ["Docker deployment", "Distributed Caching"],
        currentOpportunity: { id: "opp-1", title: "AI Engineer", company: "Google" },
        recentActivity: [
          { id: "a1", type: "lesson_completed", title: "RAG fundamentals", timestamp: "2026-09-26T10:00:00Z" },
        ],
      })

      // 1. Current page
      expect(context.currentPage).toBe("/courses/rag-101")
      // 2. Current course
      expect(context.currentCourse?.title).toBe("RAG Fundamentals")
      // 3. Current lesson
      expect(context.currentLesson?.title).toBe("Vector Embeddings & Retrieval")
      // 4. Current skill
      expect(context.currentSkill?.name).toBe("PyTorch")
      // 5. Current project
      expect(context.currentProject?.title).toBe("RAG Knowledge Assistant")
      // 6. Career goal
      expect(context.careerGoal).toBe("AI Engineer")
      // 7. Skill gaps
      expect(context.skillGaps).toContain("Docker deployment")
      // 8. Current opportunity
      expect(context.currentOpportunity?.company).toBe("Google")
      // 9. Recent activity
      expect(context.recentActivity[0].title).toBe("RAG fundamentals")
    })

    it("correctly detects all 7 contextual surfaces from route paths", () => {
      expect(AxelContextEngine.detectSurface("/courses/dsa-advanced")).toBe("course")
      expect(AxelContextEngine.detectSurface("/learn/rag-intro/l1")).toBe("course")
      expect(AxelContextEngine.detectSurface("/practice/drills")).toBe("practice")
      expect(AxelContextEngine.detectSurface("/dsa/problems")).toBe("practice")
      expect(AxelContextEngine.detectSurface("/projects/rag-knowledge-assistant")).toBe("project")
      expect(AxelContextEngine.detectSurface("/opportunities/opp-google")).toBe("opportunity")
      expect(AxelContextEngine.detectSurface("/career/workspace")).toBe("opportunity")
      expect(AxelContextEngine.detectSurface("/resume")).toBe("resume")
      expect(AxelContextEngine.detectSurface("/career/resume-analyzer")).toBe("resume")
      expect(AxelContextEngine.detectSurface("/roadmap")).toBe("roadmap")
      expect(AxelContextEngine.detectSurface("/career/goal-engine")).toBe("roadmap")
      expect(AxelContextEngine.detectSurface("/dashboard")).toBe("dashboard")
      expect(AxelContextEngine.detectSurface("/")).toBe("dashboard")
    })
  })

  // =========================================================================
  // 2. CONTEXTUAL ACTIONS MAPPING
  // =========================================================================
  describe("2. Canonical Contextual Actions Mapping", () => {
    it("maps every surface to its exact Phase 7 required action", () => {
      // On course: "Explain this"
      expect(AxelContextEngine.getContextualAction("course").actionLabel).toBe("Explain this")

      // On practice: "Give me a hint"
      expect(AxelContextEngine.getContextualAction("practice").actionLabel).toBe("Give me a hint")

      // On project: "Review my approach"
      expect(AxelContextEngine.getContextualAction("project").actionLabel).toBe("Review my approach")

      // On opportunity: "Am I ready?"
      expect(AxelContextEngine.getContextualAction("opportunity").actionLabel).toBe("Am I ready?")

      // On resume: "Improve this bullet"
      expect(AxelContextEngine.getContextualAction("resume").actionLabel).toBe("Improve this bullet")

      // On roadmap: "What should I learn next?"
      expect(AxelContextEngine.getContextualAction("roadmap").actionLabel).toBe("What should I learn next?")

      // On dashboard: "Why are you recommending this?"
      expect(AxelContextEngine.getContextualAction("dashboard").actionLabel).toBe("Why are you recommending this?")
    })
  })

  // =========================================================================
  // 3. EXECUTION OF CONTEXTUAL ACTIONS
  // =========================================================================
  describe("3. Contextual Action Execution Service", () => {
    const baseContext: AxelStudentContext = {
      currentPage: "/courses/rag",
      currentCourse: { id: "c1", title: "RAG Fundamentals" },
      currentLesson: { id: "l1", title: "Vector Embeddings" },
      currentSkill: { name: "Binary Search", status: "learning" },
      currentProject: { id: "p1", title: "RAG Knowledge Assistant" },
      careerGoal: "AI Engineer",
      skillGaps: ["Docker deployment"],
      currentOpportunity: { id: "o1", title: "AI Engineer", company: "Google" },
      recentActivity: [{ id: "a1", type: "lesson_completed", title: "RAG Fundamentals", timestamp: "now" }],
    }

    it("executes 'Explain this' on course providing core intuition and takeaways", () => {
      const res = AxelContextualService.executeAction("course", baseContext)
      expect(res.actionLabel).toBe("Explain this")
      expect(res.headline).toContain("Vector Embeddings")
      expect(res.structuredPoints?.length).toBeGreaterThanOrEqual(3)
      expect(res.structuredPoints?.[0]).toContain("Core Concept")
    })

    it("executes 'Give me a hint' on practice providing Socratic clues without spoiling code", () => {
      const res = AxelContextualService.executeAction("practice", baseContext)
      expect(res.actionLabel).toBe("Give me a hint")
      expect(res.headline).toContain("Binary Search")
      expect(res.structuredPoints?.some((p) => p.includes("Pattern Clue"))).toBe(true)
      expect(res.content).not.toContain("```") // Does not spoil code!
    })

    it("executes 'Review my approach' on project checking architecture and verification proof", () => {
      const res = AxelContextualService.executeAction("project", baseContext)
      expect(res.actionLabel).toBe("Review my approach")
      expect(res.headline).toContain("RAG Knowledge Assistant")
      expect(res.structuredPoints?.some((p) => p.includes("Decoupled Layers"))).toBe(true)
      expect(res.suggestedNextStep?.href).toContain("/projects")
    })

    it("executes 'Am I ready?' on opportunity evaluating evidence against job requirements", () => {
      const res = AxelContextualService.executeAction("opportunity", baseContext)
      expect(res.actionLabel).toBe("Am I ready?")
      expect(res.headline).toContain("AI Engineer at Google")
      expect(res.structuredPoints?.some((p) => p.includes("Missing Evidence"))).toBe(true)
    })

    it("executes 'Improve this bullet' on resume following action verb + metric formula (Zero fabrication)", () => {
      const res = AxelContextualService.executeAction("resume", baseContext)
      expect(res.actionLabel).toBe("Improve this bullet")
      expect(res.structuredPoints?.some((p) => p.includes("Anti-Fabrication Check"))).toBe(true)
      expect(res.structuredPoints?.some((p) => p.includes("45%"))).toBe(true)
    })

    it("executes 'What should I learn next?' on roadmap calculating highest ROI milestone", () => {
      const res = AxelContextualService.executeAction("roadmap", baseContext)
      expect(res.actionLabel).toBe("What should I learn next?")
      expect(res.structuredPoints?.some((p) => p.includes("Immediate Priority"))).toBe(true)
    })

    it("executes 'Why are you recommending this?' on dashboard returning 3-point grounded reasoning", () => {
      const res = AxelContextualService.executeAction("dashboard", baseContext)
      expect(res.actionLabel).toBe("Why are you recommending this?")
      expect(res.structuredPoints?.length).toBe(3)
      expect(res.structuredPoints?.[0]).toContain("You completed")
    })
  })

  // =========================================================================
  // 4. TRANSPARENT 3-POINT GROUNDED EXPLANATIONS
  // =========================================================================
  describe("4. Transparent 3-Point Explanations", () => {
    it("generates the exact canonical 3-point explanation example", () => {
      // Example from spec:
      // "Why this project?"
      // Because:
      // 1. You completed RAG fundamentals.
      // 2. You need portfolio evidence.
      // 3. This project demonstrates three skills required by your target role.
      const explanation: AxelExplanation = AxelExplainer.getCanonicalProjectExplanation(
        "RAG Knowledge Assistant",
        "RAG fundamentals",
        "AI Engineer"
      )

      expect(explanation.headline).toBe("Why this project?")
      expect(explanation.reasons).toHaveLength(3)
      expect(explanation.reasons[0]).toBe("1. You completed RAG fundamentals.")
      expect(explanation.reasons[1]).toBe("2. You need portfolio evidence.")
      expect(explanation.reasons[2]).toContain("This project demonstrates three skills required by your target role (AI Engineer).")
    })

    it("generates grounded 3-point explanations for courses and opportunities", () => {
      const courseExp = AxelExplainer.explainRecommendation({
        itemTitle: "Distributed Vector Caching",
        itemType: "course",
        targetRole: "AI Engineer",
        completedPrerequisite: "RAG fundamentals",
      })

      expect(courseExp.headline).toBe("Why this course?")
      expect(courseExp.reasons).toHaveLength(3)
      expect(courseExp.reasons[0]).toContain("RAG fundamentals")

      const oppExp = AxelExplainer.explainRecommendation({
        itemTitle: "Google AI Engineer",
        itemType: "opportunity",
        targetRole: "AI Engineer",
      })

      expect(oppExp.headline).toBe("Why this opportunity?")
      expect(oppExp.reasons).toHaveLength(3)
      expect(oppExp.reasons[0]).toContain("AI Engineer")
    })
  })

  // =========================================================================
  // 5. USEFUL LEARNING MEMORY & NON-CREEPY PRIVACY GUARANTEE
  // =========================================================================
  describe("5. Axel Pedagogical Memory Store", () => {
    it("stores useful learning context without creating creepy or invasive profiling", () => {
      AxelMemoryStore.clearMemory()

      AxelMemoryStore.recordInteraction("Explain this", "course", "Vector Embeddings")
      AxelMemoryStore.recordInteraction("Give me a hint", "practice", "Binary Search")

      const memory = AxelMemoryStore.getMemory()
      expect(memory.recentlyHelpedItems.length).toBe(2)
      expect(memory.recentTopics).toContain("Vector Embeddings")
      expect(memory.recentTopics).toContain("Binary Search")

      // Non-creepy privacy guarantee check
      expect(memory.privacyGuarantee).toContain("Strictly Pedagogical")
      expect(memory.privacyGuarantee).toContain("Zero advertising tracking")
    })
  })

  // =========================================================================
  // 6. STUDENT SOVEREIGNTY & USER CONTROL
  // =========================================================================
  describe("6. Student Sovereignty & User Controls", () => {
    it("supports dismissing suggestions, disabling suggestions, changing goals, correcting skills, and reporting", () => {
      AxelMemoryStore.clearMemory()

      // 1. Dismiss suggestion
      AxelMemoryStore.dismissSuggestion("sug-rag-project")
      expect(AxelMemoryStore.isSuggestionDismissed("sug-rag-project")).toBe(true)

      // 2. Disable suggestions
      expect(AxelMemoryStore.areSuggestionsEnabled()).toBe(true)
      AxelMemoryStore.setSuggestionsEnabled(false)
      expect(AxelMemoryStore.areSuggestionsEnabled()).toBe(false)
      AxelMemoryStore.setSuggestionsEnabled(true)

      // 3. Change goal
      AxelMemoryStore.changeCareerGoal("Full-Stack Engineer")
      const memoryAfterGoal = AxelMemoryStore.getMemory()
      expect(memoryAfterGoal.recentTopics).toContain("Full-Stack Engineer")

      // 4. Correct incorrect skill
      AxelMemoryStore.correctSkill("Docker", "known")
      AxelMemoryStore.correctSkill("UnwantedSkill", "removed")
      const corrections = AxelMemoryStore.getCorrectedSkills()
      expect(corrections["Docker"]).toBe("known")
      expect(corrections["UnwantedSkill"]).toBe("removed")

      // 5. Report incorrect recommendation
      AxelMemoryStore.reportRecommendation("Random Java Course", "Not relevant to my current goal")
      const memoryAfterReport = AxelMemoryStore.getMemory()
      expect(memoryAfterReport.reportedRecommendations.some((r) => r.itemTitle === "Random Java Course")).toBe(true)
      expect(AxelMemoryStore.isSuggestionDismissed("Random Java Course")).toBe(true)
    })
  })

  // =========================================================================
  // 7. UI COMPONENTS SSR RENDERING
  // =========================================================================
  describe("7. Phase 7 UI Components", () => {
    it("renders AxelContextualBar with non-dominating aesthetics and 1-click contextual action", () => {
      const html = renderToStaticMarkup(
        <AxelContextualBar surfaceOverride="dashboard" />
      )

      expect(html).toContain("Axel Intelligence")
      expect(html).toContain("dashboard context")
      expect(html).toContain("Why are you recommending this?")
      expect(html).toContain("Why this?")
    })

    it("renders AxelExplanationModal with the 3-point explanation", () => {
      const explanation: AxelExplanation = {
        targetItemTitle: "RAG Knowledge Assistant",
        targetItemType: "project",
        headline: "Why this project?",
        reasons: [
          "1. You completed RAG fundamentals.",
          "2. You need portfolio evidence.",
          "3. This project demonstrates three skills required by your target role.",
        ],
        targetRole: "AI Engineer",
        actionHref: "/projects",
        actionLabel: "Start Project",
      }

      const html = renderToStaticMarkup(
        <AxelExplanationModal
          explanation={explanation}
          isOpen={true}
          onClose={() => {}}
        />
      )

      expect(html).toContain("Why this project?")
      expect(html).toContain("1. You completed RAG fundamentals.")
      expect(html).toContain("2. You need portfolio evidence.")
      expect(html).toContain("3. This project demonstrates three skills required by your target role.")
      expect(html).toContain("Start Project")
    })

    it("renders AxelUserControlModal with student controls", () => {
      const html = renderToStaticMarkup(
        <AxelUserControlModal
          isOpen={true}
          onClose={() => {}}
          currentGoal="AI Engineer"
          activeItemTitle="RAG Project"
        />
      )

      expect(html).toContain("Axel Intelligence Controls")
      expect(html).toContain("Preferences")
      expect(html).toContain("Change Goal")
      expect(html).toContain("Correct Skill")
      expect(html).toContain("Report Item")
      expect(html).toContain("Axel assists, not dictates.")
    })

    it("renders AxelContextualResultDrawer with structured takeaways", () => {
      const result: AxelActionResult = {
        actionLabel: "Explain this",
        surface: "course",
        headline: "Understanding Vector Embeddings",
        content: "Here is the core intuition for Vector Embeddings:",
        structuredPoints: [
          "Core Concept: Dense numerical representations of semantic relationships.",
          "Real-World Analogy: GPS coordinates for ideas in multi-dimensional space.",
          "Key Takeaway: Cosine similarity identifies semantic proximity.",
        ],
        suggestedNextStep: {
          label: "Practice Vector Drill",
          href: "/practice/drills",
        },
      }

      const html = renderToStaticMarkup(
        <AxelContextualResultDrawer
          result={result}
          isOpen={true}
          onClose={() => {}}
        />
      )

      expect(html).toContain("Understanding Vector Embeddings")
      expect(html).toContain("Dense numerical representations")
      expect(html).toContain("GPS coordinates for ideas")
      expect(html).toContain("Practice Vector Drill")
    })
  })
})
