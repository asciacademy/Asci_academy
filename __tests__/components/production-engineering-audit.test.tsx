import React from "react"
import { describe, it, expect, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"

vi.mock("@/context/auth-context", () => ({
  useAuth: () => ({ user: null, profile: null, isLoading: false, signOut: vi.fn() }),
}))

// Mock Next.js navigation hooks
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

import Home, { revalidate } from "@/app/page"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciHero } from "@/components/landing/asci-hero"
import { AsciFooter } from "@/components/landing/asci-footer"
import { AsciFinalCta } from "@/components/landing/asci-final-cta"
import { LiveClassesSection } from "@/components/landing/live-classes"
import { LearningPathsSection } from "@/components/landing/learning-paths"
import { BuildProductsSection } from "@/components/landing/build-products"
import { AiLearningCompanionSection } from "@/components/landing/ai-learning-companion"
import { CareerReadinessSection } from "@/components/landing/career-readiness"
import { CommunitySection } from "@/components/landing/community"
import { Button } from "@/components/foundation/button"
import { Card } from "@/components/foundation/card"
import { Badge } from "@/components/foundation/badge"
import { Avatar } from "@/components/foundation/avatar"
import { StatusIndicator } from "@/components/foundation/status-indicator"
import { ProgressIndicator } from "@/components/foundation/progress-indicator"

describe("ASCI Academy — Production Engineering Audit", () => {
  describe("1. Performance & Caching Architecture", () => {
    it("exports 1-hour ISR revalidation constant instead of force-dynamic", () => {
      expect(revalidate).toBe(3600)
    })

    it("renders page without server-side blocking database queries", () => {
      const pageHtml = renderToStaticMarkup(<Home />)
      expect(pageHtml).toContain("ASCI")
      expect(pageHtml).toContain("Build the skills companies actually need.")
      expect(pageHtml).toContain('href="/tutorials/python"')
    })

    it("verifies universal components render safely across server and client boundaries", () => {
      const btnHtml = renderToStaticMarkup(
        <Button variant="primary" href="/signup">
          Start Free
        </Button>
      )
      const cardHtml = renderToStaticMarkup(
        <Card variant="interactive">Card Content</Card>
      )
      const badgeHtml = renderToStaticMarkup(
        <Badge variant="success">Production Verified</Badge>
      )

      expect(btnHtml).toContain("href=\"/signup\"")
      expect(cardHtml).toContain("Card Content")
      expect(badgeHtml).toContain("Production Verified")
      expect(badgeHtml).toContain("text-[#0073E6]")
    })
  })

  describe("2. Semantic Landmarks & Accessibility (WCAG 2.2 AA)", () => {
    it("features proper sibling landmarks: SkipLink, Header, Main, and Footer", () => {
      const pageHtml = renderToStaticMarkup(<Home />)

      // Shared shell exposes a real skip target and one main landmark.
      expect(pageHtml).toContain("Skip to content")
      expect(pageHtml).toContain("href=\"#academy-main\"")

      // Main content container with tabIndex for keyboard focus
      expect(pageHtml).toContain("id=\"academy-main\"")
      expect(pageHtml).toContain("tabindex=\"-1\"")

      // Header is sibling before main, not inside main
      const headerIndex = pageHtml.indexOf("<header")
      const mainIndex = pageHtml.indexOf("<main id=\"academy-main\"")
      const footerIndex = pageHtml.indexOf("<footer")

      expect(headerIndex).toBeGreaterThan(-1)
      expect(mainIndex).toBeGreaterThan(headerIndex)
      expect(footerIndex).toBeGreaterThan(mainIndex)
    })

    it("has exactly one H1 headline and logical H2 section headings", () => {
      const pageHtml = renderToStaticMarkup(<Home />)

      const h1Matches = pageHtml.match(/<h1[^>]*>.*?<\/h1>/gi) || []
      expect(h1Matches.length).toBe(1)
      expect(h1Matches[0]).toContain("Build the skills companies actually need.")
      expect(h1Matches[0]).toContain("Practical engineering craft.")

      // H2 sections are present for all canonical narrative sections
      expect(pageHtml).toContain("<h2")
      expect(pageHtml).toContain("What do you want to learn?")
      expect(pageHtml).toContain("Pick a course. Follow the ideas.")
      expect(pageHtml).toContain("Knowing the syntax is just the start.")
      expect(pageHtml).toContain("Give your learning somewhere to go.")
    })

    it("provides descriptive aria-labels on all major narrative sections", () => {
      const pageHtml = renderToStaticMarkup(<Home />)

      const sections = [...pageHtml.matchAll(/<section\b([^>]*)>/g)]
      expect(sections.length).toBeGreaterThanOrEqual(6)
      for (const [, attributes] of sections) {
        const label = attributes.match(/aria-labelledby="([^"]+)"/)
        expect(label, "Each landing section must name its visible heading").not.toBeNull()
        expect(pageHtml).toContain(`id="${label![1]}"`)
      }
    })

    it("includes proper tablist, tab, and tabpanel attributes for interactive components", () => {
      const communityHtml = renderToStaticMarkup(<CommunitySection />)

      expect(communityHtml).toContain("role=\"tablist\"")
      expect(communityHtml).toContain("role=\"tab\"")
      expect(communityHtml).toContain("role=\"tabpanel\"")
      expect(communityHtml).toContain("id=\"tab-activities\"")
      expect(communityHtml).toContain("aria-controls=\"panel-activities\"")
      expect(communityHtml).toContain("id=\"panel-activities\"")
      expect(communityHtml).toContain("aria-labelledby=\"tab-activities\"")
    })
  })

  describe("3. Animation Performance & Mobile Responsiveness", () => {
    it("respects prefers-reduced-motion across narrative steppers and visualizers", () => {
      const heroHtml = renderToStaticMarkup(<AsciHero />)
      const liveHtml = renderToStaticMarkup(<LiveClassesSection />)
      const pathsHtml = renderToStaticMarkup(<LearningPathsSection />)

      expect(heroHtml).toContain("motion-reduce:")
      expect(liveHtml).toContain("motion-reduce:")
      expect(pathsHtml).toContain("motion-reduce:")
    })

    it("prevents horizontal layout blowouts with responsive overflow wrappers", () => {
      const buildHtml = renderToStaticMarkup(<BuildProductsSection />)
      const aiHtml = renderToStaticMarkup(<AiLearningCompanionSection />)
      const careerHtml = renderToStaticMarkup(<CareerReadinessSection />)

      // Steppers wrap horizontal connector rails inside overflow-x-auto
      expect(buildHtml).toContain("overflow-x-auto")
      expect(aiHtml).toContain("overflow-x-auto")
      expect(careerHtml).toContain("overflow-x-auto")
    })
  })

  describe("4. Foundation Design System & Strict Zero Green Compliance", () => {
    it("ensures zero green color tokens across all foundation tokens and landing components", () => {
      const avatarHtml = renderToStaticMarkup(
        <Avatar size="md" status="online" initials="AS" />
      )
      const statusHtml = renderToStaticMarkup(
        <StatusIndicator status="active" label="Active Pipeline" />
      )
      const progressHtml = renderToStaticMarkup(
        <ProgressIndicator value={75} variant="success" />
      )
      const fullLandingHtml = renderToStaticMarkup(<Home />)

      const fullOutput = `${avatarHtml} ${statusHtml} ${progressHtml} ${fullLandingHtml}`

      expect(fullOutput).not.toContain("#16A34A")
      expect(fullOutput).not.toContain("#10B981")
      expect(fullOutput).not.toContain("bg-green-")
      expect(fullOutput).not.toContain("text-green-")
      expect(fullOutput).not.toContain("border-green-")
      expect(fullOutput).not.toContain("bg-emerald-")
      expect(fullOutput).not.toContain("text-emerald-")
      expect(fullOutput).not.toContain("border-emerald-")
    })
  })
})
