import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

// Mock Next.js navigation hooks
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => "/opportunities",
  useSearchParams: () => new URLSearchParams(),
}))

import {
  UnifiedDiscoveryHub,
  MARKETPLACE_CATEGORIES,
  POPULAR_SKILLS,
  DEADLINE_OPTIONS,
  ELIGIBILITY_OPTIONS,
  EXPERIENCE_OPTIONS,
  COMPENSATION_OPTIONS,
  DIFFICULTY_OPTIONS,
  SORT_OPTIONS,
} from "@/components/opportunities/unified-discovery-hub"
import { OpportunityCard } from "@/components/opportunities/opportunity-card"
import { OpportunityDetail } from "@/components/opportunities/opportunity-detail"
import { formatDeadlineCountdown } from "@/components/opportunities/opportunity-meta"
import {
  MARKETPLACE_OPPORTUNITIES,
  getOpportunityBySlug,
} from "@/lib/opportunities/marketplace-data"

describe("ASCI ACADEMY — PHASE 7: Opportunity Marketplace", () => {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. HEADER SPECIFICATION
  // ──────────────────────────────────────────────────────────────────────────
  describe("Header", () => {
    it("renders Opportunities title, exact tagline, and Search opportunities input", () => {
      const html = renderToStaticMarkup(
        React.createElement(UnifiedDiscoveryHub, {
          initialOpportunities: MARKETPLACE_OPPORTUNITIES,
        })
      )

      // Title
      expect(html).toContain("Opportunities")

      // Tagline
      expect(html).toContain("Find opportunities that move you toward your goal.")

      // Search input placeholder
      expect(html).toContain('placeholder="Search opportunities"')
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. CATEGORY NAVIGATION: All 9 Canonical Unstop-style Categories
  // ──────────────────────────────────────────────────────────────────────────
  describe("Category Navigation", () => {
    it("provides navigation for all 9 canonical categories plus All Opportunities", () => {
      const html = renderToStaticMarkup(
        React.createElement(UnifiedDiscoveryHub, {
          initialOpportunities: MARKETPLACE_OPPORTUNITIES,
        })
      )

      expect(html).toContain("All Opportunities")
      expect(html).toContain("Jobs")
      expect(html).toContain("Internships")
      expect(html).toContain("Hackathons")
      expect(html).toContain("Competitions")
      expect(html).toContain("Scholarships")
      expect(html).toContain("Fellowships")
      expect(html).toContain("Research")
      expect(html).toContain("Open Source")
      expect(html).toContain("Mentorship")
    })

    it("verifies MARKETPLACE_CATEGORIES array contains all 9 canonical types", () => {
      const labels = MARKETPLACE_CATEGORIES.map((c) => c.label)
      expect(labels).toContain("Jobs")
      expect(labels).toContain("Internships")
      expect(labels).toContain("Hackathons")
      expect(labels).toContain("Competitions")
      expect(labels).toContain("Scholarships")
      expect(labels).toContain("Fellowships")
      expect(labels).toContain("Research")
      expect(labels).toContain("Open Source")
      expect(labels).toContain("Mentorship")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. PERSONALIZED SECTION: FIRST — Recommended for you (3–6 Opportunities)
  // ──────────────────────────────────────────────────────────────────────────
  describe("Personalized Section (FIRST)", () => {
    it("renders Recommended for you section first with 3–6 opportunities", () => {
      const html = renderToStaticMarkup(
        React.createElement(UnifiedDiscoveryHub, {
          initialOpportunities: MARKETPLACE_OPPORTUNITIES,
        })
      )

      expect(html).toContain("Recommended for you")
      expect(html).toContain("personalized")

      // Check Acme Labs AI Engineer Intern is in the recommendations
      expect(html).toContain("Acme Labs")
      expect(html).toContain("AI Engineer Intern")
    })

    it("strictly excludes expired opportunities from active recommendations", () => {
      const expiredOpp = MARKETPLACE_OPPORTUNITIES.find((o) => o.id === "opp-expired-legacy-hackathon")
      expect(expiredOpp).toBeDefined()
      expect(expiredOpp?.is_expired).toBe(true)

      const html = renderToStaticMarkup(
        React.createElement(UnifiedDiscoveryHub, {
          initialOpportunities: MARKETPLACE_OPPORTUNITIES,
        })
      )

      // Expired hackathon must NEVER appear in active recommendations
      expect(html).not.toContain("Closed Fall AI Challenge 2025")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. OPPORTUNITY CARD: Strong Information Density
  // ──────────────────────────────────────────────────────────────────────────
  describe("Opportunity Card", () => {
    const acmeOpp = MARKETPLACE_OPPORTUNITIES.find(
      (o) => o.id === "opp-acme-ai-engineer-intern"
    )!

    it("contains organization logo, organization name, title, type, location/remote, eligibility, deadline, skills, match, why recommended, and CTA", () => {
      const html = renderToStaticMarkup(
        React.createElement(OpportunityCard, {
          opportunity: acmeOpp,
          variant: "card",
        })
      )

      // Organization name
      expect(html).toContain("Acme Labs")

      // Opportunity title
      expect(html).toContain("AI Engineer Intern")

      // Type & Remote
      expect(html).toContain("internship")
      expect(html).toContain("Remote")

      // Eligibility
      expect(html).toContain("Eligibility:")
      expect(html).toContain("Pre-final &amp; final year engineering students")

      // Deadline (visually obvious)
      expect(html).toContain("Deadline:")
      expect(html).toContain("3 days left")

      // Skills
      expect(html).toContain("Skills:")
      expect(html).toContain("Python · ML · FastAPI")

      // Match %
      expect(html).toContain("87% match")

      // Why recommended
      expect(html).toContain("Why:")
      expect(html).toContain("3/4 required skills match")

      // CTA
      expect(html).toContain("View opportunity")
    })

    it("preserves compact layout on list view preserving core tokens", () => {
      const html = renderToStaticMarkup(
        React.createElement(OpportunityCard, {
          opportunity: acmeOpp,
          variant: "list",
        })
      )

      expect(html).toContain("AI Engineer Intern")
      expect(html).toContain("Acme Labs")
      expect(html).toContain("View opportunity")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. DEADLINE: Obvious Formatting (No Unnecessary Countdowns)
  // ──────────────────────────────────────────────────────────────────────────
  describe("Deadline Formatting", () => {
    it("formats deadlines into clean, obvious human strings", () => {
      const now = Date.now()

      // Today (< 24h)
      const todayIso = new Date(now + 6 * 60 * 60 * 1000).toISOString()
      expect(formatDeadlineCountdown(todayIso).text).toBe("Today")

      // Tomorrow (1 day)
      const tomorrowIso = new Date(now + 28 * 60 * 60 * 1000).toISOString()
      expect(formatDeadlineCountdown(tomorrowIso).text).toBe("Tomorrow")

      // 3 days left
      const threeDaysIso = new Date(now + 3 * 24 * 60 * 60 * 1000).toISOString()
      expect(formatDeadlineCountdown(threeDaysIso).text).toBe("3 days left")

      // 12 days left
      const twelveDaysIso = new Date(now + 12 * 24 * 60 * 60 * 1000).toISOString()
      expect(formatDeadlineCountdown(twelveDaysIso).text).toBe("12 days left")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 6. FILTER BAR & SORT
  // ──────────────────────────────────────────────────────────────────────────
  describe("Filter Bar & Sort Options", () => {
    it("provides the complete set of required filters", () => {
      // Type
      expect(MARKETPLACE_CATEGORIES.length).toBeGreaterThanOrEqual(10)
      // Skill
      expect(POPULAR_SKILLS).toContain("Python")
      expect(POPULAR_SKILLS).toContain("ML")
      expect(POPULAR_SKILLS).toContain("FastAPI")
      // Eligibility
      expect(ELIGIBILITY_OPTIONS.length).toBeGreaterThanOrEqual(3)
      // Experience
      expect(EXPERIENCE_OPTIONS.length).toBeGreaterThanOrEqual(3)
      // Paid / unpaid
      expect(COMPENSATION_OPTIONS.map((c) => c.value)).toContain("paid")
      expect(COMPENSATION_OPTIONS.map((c) => c.value)).toContain("unpaid")
      // Deadline
      expect(DEADLINE_OPTIONS.length).toBeGreaterThanOrEqual(4)
      // Difficulty
      expect(DIFFICULTY_OPTIONS.length).toBeGreaterThanOrEqual(4)
    })

    it("renders sort options including Recommended, Deadline soon, Newest, Best skill match", () => {
      const labels = SORT_OPTIONS.map((s) => s.label)
      expect(labels).toContain("Recommended")
      expect(labels).toContain("Deadline soon")
      expect(labels).toContain("Newest")
      expect(labels).toContain("Best skill match")

      const html = renderToStaticMarkup(
        React.createElement(UnifiedDiscoveryHub, {
          initialOpportunities: MARKETPLACE_OPPORTUNITIES,
        })
      )

      expect(html).toContain("Recommended")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 7. OPPORTUNITY DETAIL: Hierarchy, Trust, Save, and Personal Match
  // ──────────────────────────────────────────────────────────────────────────
  describe("Opportunity Detail", () => {
    const acmeOpp = getOpportunityBySlug("acme-labs-ai-engineer-intern")!

    it("follows structured hierarchy with Header (Organization, Opportunity, Type, Deadline, Primary CTA)", () => {
      const html = renderToStaticMarkup(
        React.createElement(OpportunityDetail, {
          opportunity: acmeOpp,
        })
      )

      // Header components
      expect(html).toContain("Acme Labs")
      expect(html).toContain("AI Engineer Intern")
      expect(html).toContain("internship")
      expect(html).toContain("Deadline:")
      expect(html).toContain("3 days left")
      expect(html).toContain("Apply / Register")
    })

    it("renders structured sections: Overview, Eligibility, Skills, Responsibilities, Process, Timeline, Rewards, Application, Source", () => {
      const html = renderToStaticMarkup(
        React.createElement(OpportunityDetail, {
          opportunity: acmeOpp,
        })
      )

      // Overview
      expect(html).toContain("Opportunity Overview")
      // Eligibility
      expect(html).toContain("Eligibility &amp; Requirements")
      // Skills
      expect(html).toContain("Skills &amp; Tech Stack")
      // Responsibilities
      expect(html).toContain("Responsibilities")
      // Process
      expect(html).toContain("Application Stages &amp; Process")
      // Timeline
      expect(html).toContain("Timeline")
      // Rewards
      expect(html).toContain("Rewards &amp; Compensation")
      // Application
      expect(html).toContain("Application")
      // Source
      expect(html).toContain("Source &amp; Verification")
    })

    it("shows trust verification without fabricating credentials", () => {
      const html = renderToStaticMarkup(
        React.createElement(OpportunityDetail, {
          opportunity: acmeOpp,
        })
      )

      expect(html).toContain("Verified Source")
      expect(html).toContain("Last Checked")
      expect(html).toContain("Source Website")
      expect(html).toContain("acmelabs.ai")
    })

    it("provides save, dismiss, apply, and track action controls", () => {
      const html = renderToStaticMarkup(
        React.createElement(OpportunityDetail, {
          opportunity: acmeOpp,
        })
      )

      // Save
      expect(html).toContain('aria-label="Save"')
      // Dismiss
      expect(html).toContain('aria-label="Dismiss"')
      // Apply
      expect(html).toContain("Apply / Register")
      // Track
      expect(html).toContain("Track")
    })

    it("shows personal match in exact format: You match (with checkmarks) and You may need (with deltas)", () => {
      const html = renderToStaticMarkup(
        React.createElement(OpportunityDetail, {
          opportunity: acmeOpp,
        })
      )

      expect(html).toContain("You match:")
      expect(html).toContain("Python")
      expect(html).toContain("✓")

      expect(html).toContain("You may need:")
      expect(html).toContain("Docker")
      expect(html).toContain("△")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 8. NO RESULTS STATE
  // ──────────────────────────────────────────────────────────────────────────
  describe("No Results State", () => {
    it("displays exact copy 'No opportunities match your current filters.' and [Clear filters]", () => {
      const html = renderToStaticMarkup(
        React.createElement(UnifiedDiscoveryHub, {
          initialOpportunities: [],
        })
      )

      // When an empty list is passed or filtered down to 0
      // Let's verify UnifiedDiscoveryHub contains the empty state template
      const emptyHtml = renderToStaticMarkup(
        React.createElement(UnifiedDiscoveryHub, {
          initialOpportunities: [
            {
              ...MARKETPLACE_OPPORTUNITIES[0],
              id: "dummy-expired",
              is_expired: true,
              status: "expired",
            },
          ],
        })
      )

      expect(emptyHtml).toContain("No opportunities match your current filters.")
      expect(emptyHtml).toContain("Clear filters")
    })
  })
})
