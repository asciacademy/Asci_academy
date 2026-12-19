import { describe, it, expect, vi, beforeEach } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import {
  UnifiedDiscoveryHub,
  NAV_PILLARS,
  POPULAR_SKILLS,
  DEADLINE_OPTIONS,
  ELIGIBILITY_OPTIONS,
  EXPERIENCE_OPTIONS,
  POPULAR_CITIES,
  POPULAR_COUNTRIES,
} from "@/components/opportunities/unified-discovery-hub"
import { queryOpportunitiesAction } from "@/app/actions/discovery"
import * as db from "@/lib/intelligence/db"
import type { Opportunity } from "@/types/opportunities"

// Mock Next.js navigation hooks
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => "/opportunities",
  useSearchParams: () => new URLSearchParams(),
}))

// Mock server action caller or db methods
vi.mock("@/lib/intelligence/db", () => ({
  getPublishedOpportunities: vi.fn(),
}))

describe("ASCI Unified Opportunity Discovery System", () => {
  const mockOpportunities: Opportunity[] = [
    {
      id: "opp-001",
      title: "Google AI Hackathon 2026",
      slug: "google-ai-hackathon-2026",
      type: "hackathon",
      mode: "hybrid",
      status: "published",
      verification_status: "verified",
      verification_confidence: 0.98,
      verified_at: "2026-09-25T10:00:00.000Z",
      verified_by: "system",
      verification_notes: null,
      last_verified_at: "2026-09-25T10:00:00.000Z",
      source_id: "src-devpost",
      organizer_id: "org-google",
      company_id: "comp-google",
      source_url: "https://devpost.com/hackathons/google-ai-2026",
      registration_url: "https://devpost.com/hackathons/google-ai-2026/register",
      logo_url: "https://images.unsplash.com/photo-1573164713988-8665fc963095",
      banner_url: null,
      location: "Bengaluru, India",
      country: "India",
      city: "Bengaluru",
      start_date: "2026-11-10T09:00:00.000Z",
      end_date: "2026-11-12T18:00:00.000Z",
      registration_deadline: new Date(Date.now() + 30 * 86_400_000).toISOString(),
      expires_at: new Date(Date.now() + 30 * 86_400_000).toISOString(),
      eligibility: "Student & Working Professionals",
      education_requirements: ["Undergraduate", "Postgraduate"],
      experience_requirements: "All experience levels",
      skills: ["Python", "AI", "Cloud", "Gemini"],
      technologies: ["TensorFlow", "React", "Next.js"],
      categories: ["Artificial Intelligence"],
      team_size_min: 1,
      team_size_max: 4,
      prize_pool: 1000000,
      currency: "INR",
      salary_min: null,
      salary_max: null,
      stipend_amount: null,
      stipend_currency: null,
      short_description: "Build cutting-edge multi-modal AI applications with Gemini & Cloud.",
      description: "Comprehensive hackathon description...",
      rules: "Rules and guidelines",
      prizes_description: "₹10,00,000 in cash awards + GCP credits",
      application_process: "Register via official portal",
      contact_info: { email: "hackathon@google.com" },
      featured: true,
      views_count: 1420,
      applicants_count: 240,
      saves_count: 85,
      version: 1,
      change_history: [],
      raw_source_data: {},
      ai_extracted_data: {},
      metadata: {},
      created_at: "2026-09-20T10:00:00.000Z",
      updated_at: "2026-09-25T10:00:00.000Z",
      published_at: "2026-09-21T10:00:00.000Z",
      company: {
        id: "comp-google",
        name: "Google Cloud",
        slug: "google-cloud",
        logo_url: "https://images.unsplash.com/photo-1573164713988-8665fc963095",
        website_url: "https://cloud.google.com",
        is_verified: true,
      },
    },
    {
      id: "opp-002",
      title: "Frontend Engineering Intern (React & Next.js)",
      slug: "frontend-engineering-intern-react-nextjs",
      type: "internship",
      mode: "online",
      status: "published",
      verification_status: "verified",
      verification_confidence: 0.94,
      verified_at: "2026-09-25T10:00:00.000Z",
      verified_by: "system",
      verification_notes: null,
      last_verified_at: "2026-09-25T10:00:00.000Z",
      source_id: "src-asci",
      organizer_id: "comp-zerodha",
      company_id: "comp-zerodha",
      source_url: "https://zerodha.tech/careers",
      registration_url: "https://zerodha.tech/careers/apply",
      logo_url: null,
      banner_url: null,
      location: "Remote / Hybrid",
      country: "India",
      city: "Bengaluru",
      start_date: "2026-12-01T09:00:00.000Z",
      end_date: "2027-05-31T18:00:00.000Z",
      registration_deadline: new Date(Date.now() + 45 * 86_400_000).toISOString(),
      expires_at: new Date(Date.now() + 45 * 86_400_000).toISOString(),
      eligibility: "Pre-final and final year students",
      education_requirements: ["B.Tech", "MCA", "B.Sc CS"],
      experience_requirements: "0-1 years",
      skills: ["React", "TypeScript", "Next.js"],
      technologies: ["TailwindCSS", "React 19"],
      categories: ["Frontend Development"],
      team_size_min: null,
      team_size_max: null,
      prize_pool: null,
      currency: "INR",
      salary_min: null,
      salary_max: null,
      stipend_amount: 85000,
      stipend_currency: "INR",
      short_description: "Build ultra-fast trading interfaces and fintech components.",
      description: "Full details...",
      rules: null,
      prizes_description: null,
      application_process: "Online coding test followed by interview",
      contact_info: null,
      featured: false,
      views_count: 890,
      applicants_count: 110,
      saves_count: 42,
      version: 1,
      change_history: [],
      raw_source_data: {},
      ai_extracted_data: {},
      metadata: {},
      created_at: "2026-09-22T10:00:00.000Z",
      updated_at: "2026-09-25T10:00:00.000Z",
      published_at: "2026-09-22T10:00:00.000Z",
      company: {
        id: "comp-zerodha",
        name: "Zerodha",
        slug: "zerodha",
        logo_url: null,
        website_url: "https://zerodha.tech",
        is_verified: true,
      },
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("1. Main Navigation: 5 Pillars Configuration & Rendering", () => {
    it("defines all 5 core navigation pillars: Explore, Learn, Practice, Compete, Career", () => {
      const pillarIds = NAV_PILLARS.map((p) => p.id)
      expect(pillarIds).toEqual(["explore", "learn", "practice", "compete", "career"])

      const pillarLabels = NAV_PILLARS.map((p) => p.label)
      expect(pillarLabels).toContain("Explore")
      expect(pillarLabels).toContain("Learn")
      expect(pillarLabels).toContain("Practice")
      expect(pillarLabels).toContain("Compete")
      expect(pillarLabels).toContain("Career")
    })

    it("renders all 5 core navigation pillars in the static DOM", () => {
      const html = renderToStaticMarkup(
        <UnifiedDiscoveryHub
          initialOpportunities={mockOpportunities}
          initialTotalCount={2}
          initialPillar="explore"
        />
      )

      expect(html).toContain("Explore")
      expect(html).toContain("Learn")
      expect(html).toContain("Practice")
      expect(html).toContain("Compete")
      expect(html).toContain("Career")
    })

    it("renders active pillar indicator and count", () => {
      const html = renderToStaticMarkup(
        <UnifiedDiscoveryHub
          initialOpportunities={mockOpportunities}
          initialTotalCount={2}
          initialPillar="compete"
        />
      )

      expect(html).toContain("Compete")
      expect(html).toContain("2")
      expect(html).toContain("opportunities")
    })
  })

  describe("2. Filter Configuration & Quick UI", () => {
    it("configures popular skills matching requirements (Python, Java, React, AI, ML, Cloud)", () => {
      expect(POPULAR_SKILLS).toContain("Python")
      expect(POPULAR_SKILLS).toContain("Java")
      expect(POPULAR_SKILLS).toContain("React")
      expect(POPULAR_SKILLS).toContain("AI")
      expect(POPULAR_SKILLS).toContain("ML")
      expect(POPULAR_SKILLS).toContain("Cloud")
    })

    it("configures deadline filter options (Closing today, This week, This month, Later)", () => {
      const deadlineValues = DEADLINE_OPTIONS.map((d) => d.value)
      expect(deadlineValues).toContain("closing_today")
      expect(deadlineValues).toContain("this_week")
      expect(deadlineValues).toContain("this_month")
      expect(deadlineValues).toContain("later")
    })

    it("configures eligibility and experience options", () => {
      const eligValues = ELIGIBILITY_OPTIONS.map((e) => e.value)
      expect(eligValues).toContain("student")
      expect(eligValues).toContain("graduate")
      expect(eligValues).toContain("professional")

      const expValues = EXPERIENCE_OPTIONS.map((e) => e.value)
      expect(expValues).toContain("0-1")
      expect(expValues).toContain("1-3")
      expect(expValues).toContain("3+")
    })

    it("configures popular cities and countries for quick selection", () => {
      expect(POPULAR_CITIES).toContain("Bengaluru")
      expect(POPULAR_CITIES).toContain("Hyderabad")
      expect(POPULAR_COUNTRIES).toContain("India")
      expect(POPULAR_COUNTRIES).toContain("Global")
    })

    it("renders popular skill quick-chips in the DOM", () => {
      const html = renderToStaticMarkup(
        <UnifiedDiscoveryHub
          initialOpportunities={mockOpportunities}
          initialTotalCount={2}
          initialPillar="explore"
        />
      )

      expect(html).toContain("Python")
      expect(html).toContain("React")
      expect(html).toContain("AI")
      expect(html).toContain("ML")
      expect(html).toContain("Cloud")
      expect(html).toContain("Java")
    })

    it("renders search input with clear placeholder", () => {
      const html = renderToStaticMarkup(
        <UnifiedDiscoveryHub
          initialOpportunities={mockOpportunities}
          initialTotalCount={2}
          initialPillar="explore"
        />
      )

      expect(html).toContain("Search across title, organizer, company, skills, or category...")
    })
  })

  describe("3. Opportunities Presentation & Cards", () => {
    it("renders opportunity cards with titles, company names, and badges", () => {
      const html = renderToStaticMarkup(
        <UnifiedDiscoveryHub
          initialOpportunities={mockOpportunities}
          initialTotalCount={2}
          initialPillar="explore"
        />
      )

      expect(html).toContain("Google AI Hackathon 2026")
      expect(html).toContain("Google Cloud")
      expect(html).toContain("Frontend Engineering Intern (React &amp; Next.js)")
      expect(html).toContain("Zerodha")
    })

    it("renders empty state gracefully when no opportunities match", () => {
      const html = renderToStaticMarkup(
        <UnifiedDiscoveryHub
          initialOpportunities={[]}
          initialTotalCount={0}
          initialPillar="explore"
        />
      )

      expect(html).toContain("No matching opportunities found")
      expect(html).toContain("We couldn&#x27;t find any opportunities matching your specific combination of filters")
      expect(html).toContain("Reset All Filters")
    })
  })

  describe("4. Database-Backed Server Action: queryOpportunitiesAction", () => {
    it("delegates to getPublishedOpportunities with normalized filters and paging", async () => {
      const mockResult = {
        opportunities: mockOpportunities,
        totalCount: 2,
        page: 1,
        limit: 18,
        hasMore: false,
      }
      vi.mocked(db.getPublishedOpportunities).mockResolvedValueOnce(mockResult)

      const result = await queryOpportunitiesAction({
        type: "hackathon",
        mode: "online",
        country: "India",
        city: "Bengaluru",
        skills: ["Python", "AI"],
        deadlineFilter: "this_week",
        organization: "Google",
        search: "multi-modal",
        sort: "closing_soon",
        limit: 18,
        offset: 0,
      })

      expect(db.getPublishedOpportunities).toHaveBeenCalledTimes(1)
      const callArgs = vi.mocked(db.getPublishedOpportunities).mock.calls[0][0]

      expect(callArgs.type).toBe("hackathon")
      expect(callArgs.mode).toBe("online")
      expect(callArgs.country).toBe("India")
      expect(callArgs.city).toBe("Bengaluru")
      expect(callArgs.skills).toEqual(["Python", "AI"])
      expect(callArgs.deadlineFilter).toBe("this_week")
      expect(callArgs.organization).toBe("Google")
      expect(callArgs.search).toBe("multi-modal")
      expect(callArgs.sort).toBe("closing_soon")
      expect(callArgs.limit).toBe(18)
      expect(callArgs.offset).toBe(0)
      expect(result.opportunities).toHaveLength(2)
      expect(result.totalCount).toBe(2)
    })

    it("supports pillar-level multi-type queries (e.g. Compete => [hackathon, competition])", async () => {
      vi.mocked(db.getPublishedOpportunities).mockResolvedValueOnce({
        opportunities: [mockOpportunities[0]],
        totalCount: 1,
        page: 1,
        limit: 18,
        hasMore: false,
      })

      await queryOpportunitiesAction({
        type: ["hackathon", "competition"],
        limit: 18,
        offset: 0,
      })

      const callArgs = vi.mocked(db.getPublishedOpportunities).mock.calls[0][0]
      expect(callArgs.type).toEqual(["hackathon", "competition"])
    })
  })
})
