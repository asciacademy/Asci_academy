import React from "react"
import { describe, it, expect, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"

// Mock Next.js navigation hooks for static testing
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}))

import { LiveClassesSection } from "@/components/landing/live-classes"
import { LearningPathsSection } from "@/components/landing/learning-paths"
import { EditorialProgressionRail } from "@/components/landing/learning-paths/editorial-progression-rail"
import { LEARNING_PATHS } from "@/components/landing/learning-paths/data"
import { ScrollStoryStepper } from "@/components/landing/build-products/scroll-story-stepper"
import { LearningLoopStepper } from "@/components/landing/ai-learning-companion/learning-loop-stepper"
import { CareerJourneyStepper } from "@/components/landing/career-readiness/career-journey-stepper"
import { StudentEcosystemHome } from "@/components/home/student-ecosystem-home"
import { AsciHero } from "@/components/landing/asci-hero"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciFooter } from "@/components/landing/asci-footer"
import { AsciFinalCta } from "@/components/landing/asci-final-cta"

describe("ASCI Academy — Motion Design System Pass", () => {
  describe("1. Level 1: Micro Interactions", () => {
    it("renders tactile button, link, and card micro-interactions with reduced-motion fallbacks", () => {
      const heroHtml = renderToStaticMarkup(<AsciHero />)
      const navbarHtml = renderToStaticMarkup(<AsciNavbar />)

      // Button micro-interactions
      expect(heroHtml).toContain("Explore Live Classes")
      expect(heroHtml).toContain("Start Learning")
      expect(navbarHtml).toContain("Sign In")

      // Reduced motion fallback classes present
      expect(heroHtml).toContain("motion-reduce:")
    })
  })

  describe("2. Level 3 Storytelling: 1. Live Class Progressive Animation", () => {
    it("renders progressively drawing vertical timeline and active class visual indicators", () => {
      const html = renderToStaticMarkup(<LiveClassesSection />)

      // Live class timeline container and guide
      expect(html).toContain("Upcoming Timeline")
      expect(html).toContain("Interactive Cohort Studios")
      expect(html).toContain("Learn with people, not just playlists.")

      // Progressive drawing timeline gradient element
      expect(html).toContain("bg-gradient-to-b from-[#0073E6] via-[#1C49C2] to-[#F59E0B]")

      // Spotlight focus sync
      expect(html).toContain("Studio Focus")
    })
  })

  describe("2. Level 3 Storytelling: 2. Learning Path Progressive Activation", () => {
    it("renders progressive node activation and connecting drawing path", () => {
      const path = LEARNING_PATHS[0]
      const html = renderToStaticMarkup(
        <EditorialProgressionRail
          path={path}
          activeStageId={path.stages[0].id}
          onSelectStage={() => {}}
        />
      )

      expect(html).toContain("Curriculum Progression: START → CAREER")
      // Animated connecting path gradient
      expect(html).toContain("bg-gradient-to-r from-[#0073E6] via-[#1C49C2] to-[#F59E0B]")
      expect(html).toContain("01")
      expect(html).toContain("START")
    })
  })

  describe("2. Level 3 Storytelling: 3. Project Continuous Visual Story", () => {
    it("shows Idea → Design → Code → Test → Deploy as a single continuous story", () => {
      const html = renderToStaticMarkup(<ScrollStoryStepper />)

      expect(html).toContain("Idea → Design → Code → Test → Deploy")
      expect(html).toContain("Continuous Visual Story")
      // Connecting path
      expect(html).toContain("bg-gradient-to-r from-[#0073E6] via-[#1C49C2] to-[#F59E0B]")
      expect(html).toContain("Idea")
      expect(html).toContain("Design")
      expect(html).toContain("Code")
      expect(html).toContain("Test")
      expect(html).toContain("Deploy")
    })
  })

  describe("2. Level 3 Storytelling: 4. AI Reveal Sequence", () => {
    it("reveals Question → AI Explanation → Practice → Feedback → Improvement", () => {
      const html = renderToStaticMarkup(<LearningLoopStepper />)

      expect(html).toContain("Question → AI Explanation → Practice → Feedback → Improvement")
      expect(html).toContain("Embedded Socratic Workflow")
      // Connecting path
      expect(html).toContain("bg-gradient-to-r from-[#0073E6] via-[#1C49C2] to-[#F59E0B]")
      expect(html).toContain("Question")
      expect(html).toContain("AI Explanation")
      expect(html).toContain("Practice")
      expect(html).toContain("Feedback")
      expect(html).toContain("Improvement")
    })
  })

  describe("2. Level 3 Storytelling: 5. Career Journey Sequence", () => {
    it("reveals Learn → Build → Portfolio → Resume → Interview → Opportunity", () => {
      const html = renderToStaticMarkup(<CareerJourneyStepper />)

      expect(html).toContain("Learn → Build → Portfolio → Resume → Interview → Opportunity")
      expect(html).toContain("The Merit-Based Career Sequence")
      // Connecting path
      expect(html).toContain("bg-gradient-to-r from-[#0073E6] via-[#1C49C2] to-[#F59E0B]")
      expect(html).toContain("Learn")
      expect(html).toContain("Build")
      expect(html).toContain("Portfolio")
      expect(html).toContain("Resume")
      expect(html).toContain("Interview")
      expect(html).toContain("Opportunity")
    })
  })

  describe("3. Full Narrative Flow & Zero Green Tokens Compliance", () => {
    it("renders the entire landing page with zero green color tokens", () => {
      const homeHtml = renderToStaticMarkup(<StudentEcosystemHome />)
      const navbarHtml = renderToStaticMarkup(<AsciNavbar />)
      const footerHtml = renderToStaticMarkup(<AsciFooter />)

      const fullPageHtml = `${navbarHtml} ${homeHtml} ${footerHtml}`

      // Strict prohibition of green color tokens
      expect(fullPageHtml).not.toContain("bg-green-")
      expect(fullPageHtml).not.toContain("text-green-")
      expect(fullPageHtml).not.toContain("border-green-")
      expect(fullPageHtml).not.toContain("bg-emerald-")
      expect(fullPageHtml).not.toContain("text-emerald-")
      expect(fullPageHtml).not.toContain("border-emerald-")
      expect(fullPageHtml).not.toContain("#10B981")
      expect(fullPageHtml).not.toContain("#16A34A")
    })
  })
})
