import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import { LessonAxelDrawer } from "@/components/learn/lesson-axel-drawer"
import { XpCelebrationToast } from "@/components/gamification/xp-celebration-toast"
import { SocraticHintPanel } from "@/components/axel/socratic-hint-panel"
import { AxelTutorDrawer } from "@/components/dsa/axel-tutor-drawer"
import type { CurriculumLesson } from "@/lib/curriculum-data"

const sampleLesson: CurriculumLesson = {
  id: "l-dfs",
  title: "Depth First Search Traversal",
  description: "Learn recursive backtracking and graph traversal invariants.",
  content_type: "text",
  sequence_order: 1,
  xp_reward: 50,
}

const mockProblem: any = {
  id: "two-sum",
  title: "Two Sum Target",
  difficulty: "Easy",
  simpleMission: "Find two indices that sum up to target.",
  hints: ["Store elements in a hash map for constant time lookup."],
  mentalModel: ["Initialize seen map", "Calculate complement", "Return pair"],
  starterCode: { javascript: "// starter" },
}

describe("Phase 8: Axel & Gamification Simplification", () => {
  describe("1. Course Player Axel Learning Tutor", () => {
    it("does not render when isOpen is false", () => {
      const html = renderToStaticMarkup(
        <LessonAxelDrawer
          isOpen={false}
          onClose={vi.fn()}
          lesson={sampleLesson}
          moduleTitle="Graph Theory"
          courseTitle="Algorithms Mastery"
        />
      )
      expect(html).toBe("")
    })

    it("renders semantic accessible dialog when isOpen is true", () => {
      const html = renderToStaticMarkup(
        <LessonAxelDrawer
          isOpen={true}
          onClose={vi.fn()}
          lesson={sampleLesson}
          moduleTitle="Graph Theory"
          courseTitle="Algorithms Mastery"
        />
      )

      expect(html).toContain('role="dialog"')
      expect(html).toContain('aria-modal="true"')
      expect(html).toContain('aria-labelledby="axel-tutor-title"')
      expect(html).toContain("Axel Learning Tutor")
      expect(html).toContain("Depth First Search Traversal")
      expect(html).toContain("Key Learning Goal")
      expect(html).toContain("Breakdown")
      expect(html).toContain("Self-Check")
      expect(html).toContain("Ask Axel")
    })

    it("never renders intrusive autoplay audio or casino animations", () => {
      const html = renderToStaticMarkup(
        <LessonAxelDrawer
          isOpen={true}
          onClose={vi.fn()}
          lesson={sampleLesson}
          moduleTitle="Graph Theory"
          courseTitle="Algorithms Mastery"
        />
      )

      expect(html).not.toContain("<audio")
      expect(html).not.toContain("autoplay")
      expect(html).not.toContain("confetti")
    })
  })

  describe("2. Calm Gamification Notification (XpCelebrationToast)", () => {
    it("renders without unprompted DOM presence initially", () => {
      const html = renderToStaticMarkup(<XpCelebrationToast />)
      expect(html).toBe("")
    })
  })

  describe("3. Socratic Problem Hints Invariants (Practice / DSA)", () => {
    it("starts with Tier 1 unlocked without revealing full solution code", () => {
      const html = renderToStaticMarkup(<SocraticHintPanel problem={mockProblem} />)

      expect(html).toContain("Mental Model")
      expect(html).toContain("Intuition")
      expect(html).toContain("Find two indices that sum up to target.")
      expect(html).toContain("Unlock Tier 2 Hint")
    })
  })

  describe("4. Practice / DSA Axel Tutor Drawer", () => {
    it("stays closed and unmounted from layout when isOpen is false", () => {
      const html = renderToStaticMarkup(
        <AxelTutorDrawer
          isOpen={false}
          onClose={vi.fn()}
          problem={mockProblem}
          userCode=""
          runResult={null}
        />
      )
      expect(html).toBe("")
    })

    it("renders with brand-aligned ASCI palette when opened on-demand", () => {
      const html = renderToStaticMarkup(
        <AxelTutorDrawer
          isOpen={true}
          onClose={vi.fn()}
          problem={mockProblem}
          userCode=""
          runResult={null}
        />
      )

      expect(html).toContain("Diagnostic Assistant")
      expect(html).toContain("Two Sum Target")
      expect(html).toContain("Interactive Chat")
      expect(html).toContain("Socratic Hints")
      // Check that non-brand blue #0073E6 has been replaced with ASCI Orange tokens
      expect(html).not.toContain("#0073E6")
      expect(html).toContain("#F05A00")
    })
  })
})
