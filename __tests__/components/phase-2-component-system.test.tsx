import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { UniversalOpportunityCard } from "@/components/opportunities/universal-opportunity-card"
import { Chip } from "@/components/ui/chip"
import { Badge } from "@/components/ui/badge"
import { CourseCard } from "@/components/learn/course-card"
import { SkeletonCard } from "@/components/skeleton/SkeletonCard"
import { SkeletonButton } from "@/components/skeleton/SkeletonButton"
import { SkeletonBadge } from "@/components/skeleton/SkeletonBadge"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogContent } from "@/components/ui/alert-dialog"

describe("PHASE 2: Master Component System Verification", () => {
  /* ==========================================================================
     1. UNIVERSAL OPPORTUNITYCARD 10-POINT ANATOMY
     ========================================================================== */
  describe("1. Universal OpportunityCard 10-Point Anatomy", () => {
    const mockOpportunity = {
      id: "opp-ai-intern-101",
      title: "Senior AI Platform Engineering Intern",
      slug: "senior-ai-platform-intern",
      type: "internship",
      company: { name: "Anthropic Research", is_verified: true, logo_url: "https://example.com/logo.png" },
      location: "San Francisco, CA",
      remote: true,
      mode: "online" as const,
      stipend_amount: 80000,
      stipend_period: "month",
      skills: ["Python", "PyTorch", "Distributed Systems", "Kubernetes"],
      registration_deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // Closes in 2d
      verification_status: "verified" as const,
      applicants_count: 1420,
      match_score: 95,
      why_recommended: "Directly matches your target AI Engineer roadmap",
    }

    it("Point 1 (Category Chip): Renders full-pill category chip with normalized label", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} />
      )
      expect(html).toContain('data-testid="opportunity-category-chip"')
      expect(html).toContain("Internship")
      expect(html).toContain("rounded-full")
    })

    it("Point 2 (Logo / Monogram): Renders logo image when present, or fallback monogram", () => {
      const withLogoHtml = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} />
      )
      expect(withLogoHtml).toContain('data-testid="opportunity-logo"')
      expect(withLogoHtml).toContain("<img")
      expect(withLogoHtml).toContain('alt="Anthropic Research logo"')

      const withoutLogo = { ...mockOpportunity, company: { name: "Google Labs", is_verified: true, logo_url: null } }
      const monogramHtml = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={withoutLogo as any} />
      )
      expect(monogramHtml).toContain("GO")
    })

    it("Point 3 (Title): Renders high-contrast title with detail link", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} />
      )
      expect(html).toContain('data-testid="opportunity-title"')
      expect(html).toContain("Senior AI Platform Engineering Intern")
      expect(html).toContain('href="/opportunities/senior-ai-platform-intern"')
    })

    it("Point 4 (Organization): Renders company name and verified partner indicator", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} />
      )
      expect(html).toContain('data-testid="opportunity-organization"')
      expect(html).toContain("Anthropic Research")
      // Verified badge icon
      expect(html).toContain("lucide-shield-check")
    })

    it("Point 5 (Metadata Rail): Renders remote/mode and formatted compensation", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} />
      )
      expect(html).toContain('data-testid="opportunity-metadata-rail"')
      expect(html).toContain("Remote")
      expect(html).toContain("₹80,000/month")
    })

    it("Point 6 (Tags): Renders key skills as full-pill chips", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} />
      )
      expect(html).toContain('data-testid="opportunity-tags"')
      expect(html).toContain("Python")
      expect(html).toContain("PyTorch")
      expect(html).toContain("Distributed Systems")
      expect(html).toContain("+1") // 4th skill collapsed
    })

    it("Point 7 (Deadline / Status): Renders dynamic countdown badge with urgency styling", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} />
      )
      expect(html).toContain('data-testid="opportunity-deadline-status"')
      expect(html).toContain("Closes in")
    })

    it("Point 8 (Statistics & Social Proof): Renders match score and applicants count", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} />
      )
      expect(html).toContain('data-testid="opportunity-statistics"')
      expect(html).toContain("95% Match")
      expect(html).toContain("1,420 applied")
      expect(html).toContain("Why:")
    })

    it("Point 9 (Primary CTA): Renders full-pill primary button with action blue", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} />
      )
      expect(html).toContain('data-testid="opportunity-primary-cta"')
      expect(html).toContain("Apply Now")
      expect(html).toContain("rounded-full")
      expect(html).toContain("bg-primary")
    })

    it("Point 10 (Save / Bookmark): Renders tactile bookmark button with accessible ARIA label", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} isSaved={true} />
      )
      expect(html).toContain('data-testid="opportunity-save-button"')
      expect(html).toContain("rounded-full")
      expect(html).toContain('aria-pressed="true"')
      expect(html).toContain('aria-label="Remove from saved opportunities"')
    })

    it("Container Geometry: Card variant enforces 16px radius (rounded-2xl) and subtle elevation", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} variant="card" />
      )
      expect(html).toContain("rounded-2xl")
      expect(html).toContain("border-border")
      expect(html).toContain("bg-card")
    })

    it("List Variant: Renders compact horizontal layout with 16px radius and full-pill controls", () => {
      const html = renderToStaticMarkup(
        <UniversalOpportunityCard opportunity={mockOpportunity as any} variant="list" />
      )
      expect(html).toContain('data-testid="opportunity-card-list-opp-ai-intern-101"')
      expect(html).toContain("rounded-2xl")
      expect(html).toContain('data-testid="opportunity-category-chip"')
      expect(html).toContain('data-testid="opportunity-primary-cta"')
    })
  })

  /* ==========================================================================
     2. STANDARDIZED CHIP PRIMITIVE
     ========================================================================== */
  describe("2. Standardized Chip Primitive", () => {
    it("Renders with Full Pill (rounded-full) shape strictly", () => {
      const html = renderToStaticMarkup(<Chip>React 19</Chip>)
      expect(html).toContain("rounded-full")
    })

    it("Supports variants: primary, secondary, gold, success, warning, destructive", () => {
      const goldHtml = renderToStaticMarkup(<Chip variant="gold">Free Tier</Chip>)
      expect(goldHtml).toContain("var(--secondary-gold")

      const successHtml = renderToStaticMarkup(<Chip variant="success">Verified</Chip>)
      expect(successHtml).toContain("var(--tertiary-action")

      const warningHtml = renderToStaticMarkup(<Chip variant="warning">Medium</Chip>)
      expect(warningHtml).toContain("var(--warning")

      const destructiveHtml = renderToStaticMarkup(<Chip variant="destructive">Urgent</Chip>)
      expect(destructiveHtml).toContain("var(--error")
    })

    it("Supports active / selected state with role button and aria-pressed", () => {
      const html = renderToStaticMarkup(<Chip selected>Active Filter</Chip>)
      expect(html).toContain('role="button"')
      expect(html).toContain('aria-pressed="true"')
      expect(html).toContain("bg-primary")
    })

    it("Supports dismissible onDelete action with accessible close button", () => {
      const html = renderToStaticMarkup(
        <Chip onDelete={() => {}} deleteLabel="Remove Python filter">Python</Chip>
      )
      expect(html).toContain('aria-label="Remove Python filter"')
      expect(html).toContain("<button")
    })

    it("Supports disabled state with aria-disabled", () => {
      const html = renderToStaticMarkup(<Chip disabled clickable>Disabled Option</Chip>)
      expect(html).toContain('aria-disabled="true"')
      expect(html).toContain("pointer-events-none")
    })
  })

  /* ==========================================================================
     3. COURSECARD COMPONENT
     ========================================================================== */
  describe("3. Standardized CourseCard", () => {
    it("Enforces 16px radius (rounded-2xl) on card container", () => {
      const html = renderToStaticMarkup(
        <CourseCard
          slug="system-design-mastery"
          title="Distributed Systems & Microservices Architecture"
          level="Intermediate"
          duration="50 Hours"
        />
      )
      expect(html).toContain("rounded-2xl")
    })

    it("Enforces Full Pill (rounded-full) for difficulty level badge and CTA button", () => {
      const html = renderToStaticMarkup(
        <CourseCard
          slug="go-concurrency"
          title="Go Concurrency Deep Dive"
          level="Beginner"
          duration="30 Hours"
          progress={45}
        />
      )
      // Level badge
      expect(html).toContain("rounded-full")
      expect(html).toContain("var(--tertiary-action")
      // CTA button
      expect(html).toContain("rounded-full")
      expect(html).toContain("Continue")
      expect(html).toContain("bg-primary")
    })

    it("Renders completion state with Done pill and Review action", () => {
      const html = renderToStaticMarkup(
        <CourseCard
          slug="python-advanced"
          title="Python Advanced Metaprogramming"
          level="Advanced"
          progress={100}
        />
      )
      expect(html).toContain("Done")
      expect(html).toContain("Review")
      expect(html).toContain("var(--error") // Advanced level uses error token
    })
  })

  /* ==========================================================================
     4. MODALS & FEEDBACK DIALOGS
     ========================================================================== */
  describe("4. Modals and Feedback Dialogs", () => {
    it("DialogContent enforces 16px radius (rounded-2xl) and full-pill close button", async () => {
      const fs = await import("fs")
      const path = await import("path")
      const dialogSource = fs.readFileSync(
        path.resolve(process.cwd(), "components/ui/dialog.tsx"),
        "utf-8"
      )
      expect(dialogSource).toContain("rounded-2xl")
      expect(dialogSource).toContain("rounded-full")
    })

    it("AlertDialogContent enforces 16px radius (rounded-2xl)", async () => {
      const fs = await import("fs")
      const path = await import("path")
      const alertDialogSource = fs.readFileSync(
        path.resolve(process.cwd(), "components/ui/alert-dialog.tsx"),
        "utf-8"
      )
      expect(alertDialogSource).toContain("rounded-2xl")
    })
  })

  /* ==========================================================================
     5. SKELETON PRIMITIVES
     ========================================================================== */
  describe("5. Content-Shaped Skeleton Primitives", () => {
    it("SkeletonCard enforces 16px radius (rounded-2xl)", () => {
      const html = renderToStaticMarkup(<SkeletonCard>Loading content</SkeletonCard>)
      expect(html).toContain("rounded-2xl")
    })

    it("SkeletonButton defaults to Full Pill (rounded-full)", () => {
      const html = renderToStaticMarkup(<SkeletonButton />)
      expect(html).toContain("rounded-full")
    })

    it("SkeletonBadge defaults to Full Pill (rounded-full)", () => {
      const html = renderToStaticMarkup(<SkeletonBadge />)
      expect(html).toContain("rounded-full")
    })
  })
})
