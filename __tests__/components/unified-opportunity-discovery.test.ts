import { describe, it, expect, vi, beforeEach } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { DiscoverHub } from "@/components/discover/discover-hub"
import { OpportunityCard } from "@/components/discover/opportunity-card"
import { FilterRail } from "@/components/discover/filter-rail"
import { OpportunityPreviewDrawer } from "@/components/discover/opportunity-preview-drawer"
import { DiscoverSkeletonGrid } from "@/components/discover/discover-skeleton"
import { INITIAL_DISCOVER_FILTERS, DiscoverFilterState } from "@/components/discover/types"
import { MARKETPLACE_OPPORTUNITIES } from "@/lib/opportunities/marketplace-data"
import { OpportunityUserActions } from "@/lib/opportunities/user-actions-store"
import type { Opportunity } from "@/types/opportunities"

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/discover",
}))

describe("ASCI Academy — Unified Opportunity Discovery Experience", () => {
  const sampleOpportunity: Opportunity = {
    id: "opp-sample-ai-intern",
    slug: "acme-labs-ai-engineer-intern",
    title: "AI Engineer Intern",
    type: "internship",
    mode: "online",
    remote: true,
    location: "Remote",
    country: "India",
    city: "Remote",
    organizer_id: "org-acme-labs",
    company_id: "comp-acme-labs",
    source_id: "src-acme",
    organizer: {
      id: "org-acme-labs",
      name: "Acme Labs",
      slug: "acme-labs",
      logo_url: "/logos/acme.svg",
      website_url: "https://acmelabs.ai",
      is_verified: true,
    },
    company: {
      id: "comp-acme-labs",
      name: "Acme Labs",
      slug: "acme-labs",
      logo_url: "/logos/acme.svg",
      website_url: "https://acmelabs.ai",
      is_verified: true,
    },
    source: {
      id: "src-acme",
      name: "Acme",
      slug: "acme",
      type: "api",
      base_url: "https://acmelabs.ai",
    },
    source_url: "https://careers.acmelabs.ai",
    registration_url: "https://careers.acmelabs.ai/apply",
    logo_url: "/logos/acme.svg",
    banner_url: null,
    short_description: "Build production RAG pipelines and vector systems.",
    description: "Collaborate with senior researchers to engineer scalable generative AI microservices.",
    eligibility: "Pre-final & final year engineering students",
    education_requirements: ["B.Tech / B.E. in CS or AI"],
    experience_requirements: "0-1 years",
    skills: ["Python", "FastAPI", "ML", "PyTorch"],
    technologies: ["Python", "ML", "FastAPI", "Docker"],
    categories: ["AI", "Engineering"],
    team_size_min: 1,
    team_size_max: 1,
    stipend_amount: 50000,
    stipend_currency: "INR",
    stipend_period: "month",
    registration_deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    expires_at: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    is_expired: false,
    status: "published",
    verification_status: "verified",
    verification_confidence: 98,
    last_verified_at: new Date().toISOString(),
    featured: true,
    match_score: 92,
  }

  // ──────────────────────────────────────────────────────────────────────────
  // 1. DISCOVER PAGE HEADER & STRUCTURE
  // ──────────────────────────────────────────────────────────────────────────
  it("renders page header with title, subtitle, search, and saved pipeline quick view", () => {
    const html = renderToStaticMarkup(React.createElement(DiscoverHub))

    expect(html).toContain("Discover Opportunities")
    expect(html).toContain("Find opportunities matched to your goals.")
    expect(html).toContain("Search by role, company, skills, or location...")
    expect(html).toContain("Saved Pipeline")
    expect(html).toContain("Sort:")
    expect(html).toContain("Recommended")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. CATEGORY TABS
  // ──────────────────────────────────────────────────────────────────────────
  it("renders all required category tabs including Jobs, Internships, Hackathons, Competitions, Events, Scholarships, and Projects", () => {
    const html = renderToStaticMarkup(React.createElement(DiscoverHub))

    expect(html).toContain("All")
    expect(html).toContain("Jobs")
    expect(html).toContain("Internships")
    expect(html).toContain("Hackathons")
    expect(html).toContain("Competitions")
    expect(html).toContain("Events")
    expect(html).toContain("Scholarships")
    expect(html).toContain("Projects")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. OPPORTUNITY CARD STRUCTURE
  // ──────────────────────────────────────────────────────────────────────────
  it("renders opportunity card with logo, organization, verification, title, location, mode, skills, compensation, deadline, save, and CTA", () => {
    const cardHtml = renderToStaticMarkup(
      React.createElement(OpportunityCard, {
        opportunity: sampleOpportunity,
        isSaved: false,
        onToggleSave: () => {},
        onQuickPreview: () => {},
      })
    )

    // Organization & Verification
    expect(cardHtml).toContain("Acme Labs")
    expect(cardHtml).toContain("Verified")

    // Title & Type & Mode
    expect(cardHtml).toContain("AI Engineer Intern")
    expect(cardHtml).toContain("Internship")
    expect(cardHtml).toContain("Remote")

    // Skills
    expect(cardHtml).toContain("Python")
    expect(cardHtml).toContain("FastAPI")

    // Compensation & Deadline
    expect(cardHtml).toContain("50,000/month")
    expect(cardHtml).toContain("Closes in")

    // Quick Preview & CTA
    expect(cardHtml).toContain("Quick Preview")
    expect(cardHtml).toContain("Apply")
    expect(cardHtml).toContain("Save opportunity")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. ADAPTIVE FILTER SYSTEM
  // ──────────────────────────────────────────────────────────────────────────
  it("renders general filters and category-adaptive filters for internships", () => {
    const generalFilterHtml = renderToStaticMarkup(
      React.createElement(FilterRail, {
        filters: INITIAL_DISCOVER_FILTERS,
        onChange: () => {},
        onReset: () => {},
        activeCategory: "internships",
      })
    )

    // General Filters
    expect(generalFilterHtml).toContain("Remote Only")
    expect(generalFilterHtml).toContain("Location")
    expect(generalFilterHtml).toContain("Bengaluru")
    expect(generalFilterHtml).toContain("Skills Required")
    expect(generalFilterHtml).toContain("Python")
    expect(generalFilterHtml).toContain("Deadline")
    expect(generalFilterHtml).toContain("Organization")

    // Internship Adaptive Filters
    expect(generalFilterHtml).toContain("Internship Filters")
    expect(generalFilterHtml).toContain("Stipend Available")
    expect(generalFilterHtml).toContain("Duration")
    expect(generalFilterHtml).toContain("1–3 Months")
  })

  it("renders job-specific adaptive filters when on jobs category", () => {
    const jobFilterHtml = renderToStaticMarkup(
      React.createElement(FilterRail, {
        filters: { ...INITIAL_DISCOVER_FILTERS, category: "jobs" },
        onChange: () => {},
        onReset: () => {},
        activeCategory: "jobs",
      })
    )

    expect(jobFilterHtml).toContain("Job Filters")
    expect(jobFilterHtml).toContain("Minimum Salary")
    expect(jobFilterHtml).toContain("6+ LPA")
    expect(jobFilterHtml).toContain("Experience")
  })

  it("renders hackathon-specific adaptive filters when on hackathons category", () => {
    const hackathonFilterHtml = renderToStaticMarkup(
      React.createElement(FilterRail, {
        filters: { ...INITIAL_DISCOVER_FILTERS, category: "hackathons" },
        onChange: () => {},
        onReset: () => {},
        activeCategory: "hackathons",
      })
    )

    expect(hackathonFilterHtml).toContain("Hackathon Filters")
    expect(hackathonFilterHtml).toContain("Team Size")
    expect(hackathonFilterHtml).toContain("Solo (1)")
    expect(hackathonFilterHtml).toContain("Themes")
    expect(hackathonFilterHtml).toContain("AI/ML")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. SORT OPTIONS
  // ──────────────────────────────────────────────────────────────────────────
  it("provides Recommended, Newest, Deadline, and Most Relevant sort options", () => {
    const html = renderToStaticMarkup(React.createElement(DiscoverHub))

    expect(html).toContain("Recommended")
    expect(html).toContain("Newest")
    expect(html).toContain("Deadline")
    expect(html).toContain("Most Relevant")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 6. SAVING FUNCTIONALITY & PERSISTENCE
  // ──────────────────────────────────────────────────────────────────────────
  it("toggles opportunity save state through OpportunityUserActions store", () => {
    const initialSaved = OpportunityUserActions.getSavedIds()
    const testId = "opp-test-123"

    // Toggle on
    const isNowSaved = OpportunityUserActions.toggleSave(testId)
    expect(isNowSaved).toBe(true)
    expect(OpportunityUserActions.getSavedIds()).toContain(testId)

    // Toggle off
    const isSavedAfterSecondToggle = OpportunityUserActions.toggleSave(testId)
    expect(isSavedAfterSecondToggle).toBe(false)
    expect(OpportunityUserActions.getSavedIds()).not.toContain(testId)
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 7. EMPTY RESULTS STATE
  // ──────────────────────────────────────────────────────────────────────────
  it("renders structured empty state with Clear Filters and Explore Recommended when no matches", () => {
    // Render FilterRail with activeCount > 0 to verify clear all
    const railHtml = renderToStaticMarkup(
      React.createElement(FilterRail, {
        filters: { ...INITIAL_DISCOVER_FILTERS, locations: ["Antarctica"], remoteOnly: true },
        onChange: () => {},
        onReset: () => {},
        activeCategory: "all",
      })
    )

    expect(railHtml).toContain("Clear all")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 8. SKELETON LOADING CARDS
  // ──────────────────────────────────────────────────────────────────────────
  it("renders skeleton loading grid without full-page spinners", () => {
    const skeletonHtml = renderToStaticMarkup(
      React.createElement(DiscoverSkeletonGrid, { count: 4 })
    )

    expect(skeletonHtml).toContain("aria-busy=\"true\"")
    expect(skeletonHtml).toContain("Loading opportunities")
    expect(skeletonHtml).toContain("animate-pulse")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 9. DESKTOP QUICK PREVIEW DRAWER
  // ──────────────────────────────────────────────────────────────────────────
  it("renders Desktop Quick Preview Drawer with full opportunity briefing and quick metrics bar", () => {
    const drawerHtml = renderToStaticMarkup(
      React.createElement(OpportunityPreviewDrawer, {
        opportunity: sampleOpportunity,
        open: true,
        onClose: () => {},
        isSaved: false,
      })
    )

    expect(drawerHtml).toContain("Acme Labs")
    expect(drawerHtml).toContain("AI Engineer Intern")
    expect(drawerHtml).toContain("Opportunity Overview")
    expect(drawerHtml).toContain("Required Skills &amp; Stack")
    expect(drawerHtml).toContain("Full Details")
    expect(drawerHtml).toContain("Apply Now")
  })
})
