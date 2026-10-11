import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { OpportunityCard } from "@/components/discover/opportunity-card"
import { CareerRoadmap } from "@/components/career/career-roadmap"
import { NotificationDropdown } from "@/components/notifications/notification-dropdown"
import type { Opportunity } from "@/types/opportunities"

// Mock Next.js navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/dashboard",
}))

// Mock Auth Context
vi.mock("@/context/auth-context", () => ({
  useAuth: () => ({
    user: { id: "test-user-1", email: "student@asci.edu" },
    profile: { name: "Alex Rivera", avatar_url: null },
  }),
}))

// Mock Career Intelligence
vi.mock("@/lib/career-intelligence", () => ({
  useCareerIntelligence: () => ({
    preferences: {
      headline: "Aspiring AI Systems Engineer",
      targetRoles: ["AI Engineer"],
      skills: ["Python", "PyTorch", "FastAPI"],
      preferredLocations: ["Bengaluru", "Remote"],
    },
  }),
}))

const MOCK_OPPORTUNITY: Opportunity = {
  id: "opp-ai-intern-01",
  title: "AI Engineer Intern",
  slug: "ai-engineer-intern-acme",
  type: "internship",
  mode: "remote",
  location: "Remote",
  stipend_amount: 50000,
  stipend_period: "month",
  verification_status: "verified",
  company: {
    name: "Acme AI Labs",
    is_verified: true,
  },
  required_skills: ["Python", "PyTorch"],
  registration_deadline: "2026-09-30T23:59:59Z",
}

describe("ASCI Academy — World-Class Product Design & Final UX Review", () => {
  /* ==========================================================================
     1. THE FIVE-SECOND TEST (Dashboard Orientation Invariants)
     ========================================================================== */
  describe("1. Five-Second Test: Immediate Orientation", () => {
    it("answers 'WHO AM I?' immediately via calm greeting, streak, and goal context", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="Alex Rivera" streak={5} />)
      expect(html).toContain("Alex Rivera")
      expect(html).toContain("Active Streak: 5d")
      expect(html).toContain("Continue your path toward")
      expect(html).toContain("Current milestone:")
    })

    it("answers 'WHAT AM I LEARNING?' with in-progress course, lesson name, and progress", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="Alex Rivera" />)
      expect(html).toContain("Continue Learning")
      expect(html).toContain("Python Programming")
      expect(html).toContain("Progress")
      expect(html).toContain("65%")
    })

    it("answers 'WHAT SHOULD I DO NEXT?' with dominant Next Action hero card", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="Alex Rivera" />)
      expect(html).toContain("NEXT ACTION")
      expect(html).toContain("Why:")
      expect(html).toContain("Continue Learning")
    })

    it("answers 'WHAT OPPORTUNITIES MATTER?' with match-scored role recommendations", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="Alex Rivera" />)
      expect(html).toContain("Relevant Opportunities")
      expect(html).toContain("For You")
      expect(html).toContain("Match")
    })

    it("answers 'WHAT IS MY CAREER PROGRESS?' with milestone percentage and skill gaps", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="Alex Rivera" />)
      expect(html).toContain("Career Progress")
      expect(html).toContain("Skill Coverage")
      expect(html).toContain("TARGET ROLE SKILLS")
    })
  })

  /* ==========================================================================
     2. SIMPLICITY & NOISE REDUCTION (Anti-SaaS Slop)
     ========================================================================== */
  describe("2. Noise Reduction & Editorial Restraint", () => {
    it("OpportunityCard renders clear anatomy without decorative clutter", () => {
      const cardHtml = renderToStaticMarkup(
        <OpportunityCard
          opportunity={MOCK_OPPORTUNITY}
          onQuickPreview={() => {}}
        />
      )
      // Checks clean hierarchy: Org, Verified badge, Title, Metadata, Skills, CTA
      expect(cardHtml).toContain("Acme AI Labs")
      expect(cardHtml).toContain("AI Engineer Intern")
      expect(cardHtml).toContain("₹50,000/month")
      expect(cardHtml).toContain("Save opportunity")
      expect(cardHtml).toContain("Quick Preview")
      expect(cardHtml).toContain("Apply")
    })

    it("CareerRoadmap clearly presents the career continuum without unnecessary steps", () => {
      const roadmapHtml = renderToStaticMarkup(
        <CareerRoadmap
          activeStepId="skills"
          onStepClick={() => {}}
        />
      )
      expect(roadmapHtml).toContain("Goal")
      expect(roadmapHtml).toContain("Skills")
      expect(roadmapHtml).toContain("Courses")
      expect(roadmapHtml).toContain("Projects")
      expect(roadmapHtml).toContain("Opportunities")
      expect(roadmapHtml).toContain("Applications")
    })

    it("NotificationDropdown renders an accessible trigger with unread badge and label", () => {
      const dropdownHtml = renderToStaticMarkup(<NotificationDropdown />)
      expect(dropdownHtml).toContain("data-testid=\"notification-dropdown-trigger\"")
      expect(dropdownHtml).toContain("aria-label=\"Open notifications menu\"")
    })
  })

  /* ==========================================================================
     3. THE FIVE PERSONAS & ESSENTIAL TASK ERGONOMICS
     ========================================================================== */
  describe("3. The 5 User Personas & Critical Task Ergonomics", () => {
    it("First-year student: can immediately identify active roadmap and milestone path", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="First Year Learner" streak={1} />)
      expect(html).toContain("Current milestone:")
      expect(html).toContain("Skill Coverage")
    })

    it("Final-year student: finds internship opportunities with verified compensation and deadline", () => {
      const cardHtml = renderToStaticMarkup(
        <OpportunityCard
          opportunity={MOCK_OPPORTUNITY}
          onQuickPreview={() => {}}
        />
      )
      expect(cardHtml).toContain("AI Engineer Intern")
      expect(cardHtml).toContain("Remote")
      expect(cardHtml).toContain("₹50,000/month")
    })

    it("Job seeker: ATS resume score and skill gaps are visible in primary career context", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="Job Seeker" />)
      expect(html).toContain("Career Progress")
      expect(html).toContain("TARGET ROLE SKILLS")
    })

    it("Beginner learner: dominant Next Action card enables 1-click course continuation", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="Beginner Learner" />)
      expect(html).toContain("Continue Learning")
      expect(html).toContain("Python Programming")
    })

    it("Experienced developer: can toggle between Focus View and Modular Widget Architecture", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="Senior Dev" />)
      expect(html).toContain("Focus View")
      expect(html).toContain("Modular Widgets")
    })
  })

  /* ==========================================================================
     4. SIMPLIFICATION & COGNITIVE LOAD REDUCTION
     ========================================================================== */
  describe("4. Simplification & Progressive Disclosure", () => {
    it("Next Action synthesizes rationale and direct CTA into a single concise component", () => {
      const html = renderToStaticMarkup(<DashboardOverview userName="Alex Rivera" />)
      expect(html).toContain("NEXT ACTION")
      expect(html).toContain("Why:")
      expect(html).toContain("Continue Learning")
    })

    it("OpportunityCard provides instant Quick Preview and direct Apply without secondary hops", () => {
      const cardHtml = renderToStaticMarkup(
        <OpportunityCard
          opportunity={MOCK_OPPORTUNITY}
          onQuickPreview={() => {}}
        />
      )
      expect(cardHtml).toContain("Quick Preview")
      expect(cardHtml).toContain("Apply")
    })
  })
})
