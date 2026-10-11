import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import {
  OpportunityBadge,
  OpportunityMeta,
  OpportunityCard,
  OpportunityGrid,
  OpportunityList,
  OpportunityRail,
  OpportunityDetail,
} from "@/components/opportunities"
import type { Opportunity } from "@/types/opportunities"

function stringifyReactElement(node: any): string {
  if (!node) return ""
  try {
    return renderToStaticMarkup(node)
  } catch {
    return ""
  }
}

describe("ASCI Opportunities Frontend Design System", () => {
  const mockOpportunity: Opportunity = {
    id: "opp-real-001",
    title: "National Smart City Innovation Hackathon 2026",
    slug: "national-smart-city-innovation-hackathon-2026",
    type: "hackathon",
    mode: "hybrid",
    status: "published",
    verification_status: "verified",
    verification_confidence: 0.95,
    verified_at: "2026-09-25T10:00:00.000Z",
    verified_by: "system_verification_engine",
    verification_notes: "Verified by ASCI Intelligence Engine",
    last_verified_at: "2026-09-25T10:00:00.000Z",
    source_id: "src-unstop-001",
    organizer_id: "org-meity-001",
    company_id: null,
    source_url: "https://unstop.com/hackathons/smart-city-2026",
    registration_url: "https://unstop.com/hackathons/smart-city-2026/register",
    logo_url: "https://unstop.com/logo.png",
    banner_url: "https://unstop.com/banner.png",
    location: "Bengaluru, Karnataka",
    country: "India",
    city: "Bengaluru",
    start_date: "2026-11-15T09:00:00.000Z",
    end_date: "2026-11-17T18:00:00.000Z",
    registration_deadline: "2026-10-31T23:59:59.000Z",
    expires_at: "2026-10-31T23:59:59.000Z",
    eligibility: "Open to all engineering students across India",
    education_requirements: ["B.Tech", "MCA"],
    experience_requirements: "All experience levels welcome",
    skills: ["AI", "TypeScript", "Python"],
    technologies: ["Next.js", "PyTorch"],
    categories: ["Smart Cities"],
    team_size_min: 2,
    team_size_max: 4,
    prize_pool: 500000,
    prize_pool_currency: "INR",
    prizes: [
      { rank: 1, title: "1st Place Winner", amount: 300000, currency: "INR", perks: ["Fast-track interview"] },
      { rank: 2, title: "Runner Up", amount: 200000, currency: "INR", perks: ["Mentorship"] },
    ],
    salary_min: null,
    salary_max: null,
    salary_currency: "INR",
    salary_period: "year",
    stipend_amount: null,
    stipend_currency: "INR",
    stipend_period: "month",
    description: "Build cutting-edge solutions for urban transportation and smart infrastructure.",
    short_description: "Premier national smart city hackathon.",
    rules: "All code must be committed to the official repository during the 48-hour event window.",
    judging_criteria: [],
    application_process: [
      { step: 1, title: "Idea Submission", duration: "10 mins" },
      { step: 2, title: "Grand Finale Sprint", duration: "48 hours" },
    ],
    problem_statement: "Tackle urban traffic gridlock using predictive routing algorithms.",
    content_hash: "hash001",
    featured: true,
    views_count: 120,
    saves_count: 45,
    applicants_count: 85,
    discovered_at: "2026-09-20T00:00:00.000Z",
    published_at: "2026-09-25T10:00:00.000Z",
    updated_at: "2026-09-25T10:00:00.000Z",
    organizer: {
      id: "org-meity-001",
      name: "Ministry of Electronics & IT",
      slug: "meity",
      logo_url: "https://meity.gov.in/logo.png",
      website_url: "https://meity.gov.in",
      is_verified: true,
      created_at: "2026-01-01T00:00:00.000Z",
      updated_at: "2026-01-01T00:00:00.000Z",
    },
    source: {
      id: "src-unstop-001",
      name: "Unstop",
      slug: "unstop",
      type: "API",
      base_url: "https://unstop.com",
      created_at: "2026-01-01T00:00:00.000Z",
      updated_at: "2026-01-01T00:00:00.000Z",
    },
  }

  // ============================================================================
  // 1. OpportunityBadge Tests
  // ============================================================================
  describe("1. OpportunityBadge", () => {
    it("renders badges for all supported opportunity types: Hackathons, Competitions, Internships, Jobs", () => {
      const hackathon = OpportunityBadge({ type: "hackathon" })
      expect(JSON.stringify(hackathon)).toContain("Hackathon")

      const competition = OpportunityBadge({ type: "competition" })
      expect(JSON.stringify(competition)).toContain("Competition")

      const internship = OpportunityBadge({ type: "internship" })
      expect(JSON.stringify(internship)).toContain("Internship")

      const job = OpportunityBadge({ type: "job" })
      expect(JSON.stringify(job)).toContain("Job")
    })

    it("renders badges for modes: Online, Hybrid, In-Person", () => {
      const online = OpportunityBadge({ mode: "online", variant: "mode" })
      expect(JSON.stringify(online)).toContain("Online")

      const hybrid = OpportunityBadge({ mode: "hybrid", variant: "mode" })
      expect(JSON.stringify(hybrid)).toContain("Hybrid")

      const inPerson = OpportunityBadge({ mode: "in-person", variant: "mode" })
      expect(JSON.stringify(inPerson)).toContain("In-Person")
    })
  })

  // ============================================================================
  // 2. OpportunityMeta Tests
  // ============================================================================
  describe("2. OpportunityMeta", () => {
    it("formats Indian currency prize pool, location, and deadline chips", () => {
      const meta = OpportunityMeta({
        deadline: "2026-10-31T23:59:59.000Z",
        prizePool: 500000,
        prizePoolCurrency: "INR",
        location: "Bengaluru, Karnataka",
        mode: "hybrid",
        teamSizeMin: 2,
        teamSizeMax: 4,
      })

      const json = JSON.stringify(meta)
      expect(json).toContain("₹5 Lakh Prize Pool")
      expect(json).toContain("Bengaluru, Karnataka")
      expect(json).toContain("2–4 Members")
    })

    it("formats salary ranges for engineering jobs", () => {
      const metaJob = OpportunityMeta({
        salaryMin: 1800000,
        salaryMax: 2400000,
        salaryCurrency: "INR",
        salaryPeriod: "year",
      })

      const json = JSON.stringify(metaJob)
      expect(json).toContain("₹18 Lakh–₹24 Lakh")
    })
  })

  // ============================================================================
  // 3. OpportunityCard Tests
  // ============================================================================
  // ============================================================================
  // 3. OpportunityCard Tests
  // ============================================================================
  describe("3. OpportunityCard Design Language", () => {
    it("prioritizes logo, title, organizer, deadline, type, context, and single primary action", () => {
      const card = React.createElement(OpportunityCard, { opportunity: mockOpportunity, variant: "card" })
      const json = stringifyReactElement(card)

      // 1. Logo/Banner
      expect(json).toContain("https://unstop.com/banner.png")
      expect(json).toContain("https://unstop.com/logo.png")

      // 2. Title
      expect(json).toContain("National Smart City Innovation Hackathon 2026")

      // 3. Organizer
      expect(json).toContain("Ministry of Electronics")

      // 4. Type & Mode
      expect(json).toContain("Hackathon")
      expect(json).toContain("Hybrid")

      // 5. Context / Reward
      expect(json).toContain("₹5 Lakh Prize Pool")

      // 6. Primary Action
      expect(json).toMatch(/View (opportunity|Details)/)
      expect(json).toContain("/opportunities/national-smart-city-innovation-hackathon-2026")

      // 7. Trust UI badge visible
      expect(json).toMatch(/Verified (source|by ASCI)/)
    })

    it("renders compact list variant", () => {
      const listCard = React.createElement(OpportunityCard, { opportunity: mockOpportunity, variant: "list" })
      const json = stringifyReactElement(listCard)
      expect(json).toContain("National Smart City Innovation Hackathon 2026")
      expect(json).toMatch(/View (opportunity|Details)/)
    })
  })

  // ============================================================================
  // 4. OpportunityGrid & OpportunityList (Strict Empty State Enforcement)
  // ============================================================================
  describe("4. OpportunityGrid & OpportunityList Empty State Behavior", () => {
    it("strictly displays 'No opportunities found' when list is empty (no fake/invented cards)", () => {
      const emptyGrid = React.createElement(OpportunityGrid, { opportunities: [] })
      const gridJson = stringifyReactElement(emptyGrid)
      expect(gridJson).toContain("No opportunities found")
      expect(gridJson).not.toContain("opportunity-card-")

      const emptyList = React.createElement(OpportunityList, { opportunities: [] })
      const listJson = stringifyReactElement(emptyList)
      expect(listJson).toContain("No opportunities found")
    })

    it("renders verified cards when opportunities exist", () => {
      const grid = React.createElement(OpportunityGrid, { opportunities: [mockOpportunity] })
      const json = stringifyReactElement(grid)
      expect(json).toContain("National Smart City Innovation Hackathon 2026")
      expect(json).not.toContain("No opportunities found")
    })
  })

  // ============================================================================
  // 5. OpportunityRail Tests
  // ============================================================================
  describe("5. OpportunityRail", () => {
    it("renders horizontal carousel with title, controls, and cards", () => {
      const rail = React.createElement(OpportunityRail, {
        title: "Featured Hackathons",
        subtitle: "Verified national competitions",
        opportunities: [mockOpportunity],
        viewAllHref: "/opportunities?type=hackathon",
      })

      const json = stringifyReactElement(rail)
      expect(json).toContain("Featured Hackathons")
      expect(json).toContain("View All")
      expect(json).toContain("National Smart City Innovation Hackathon 2026")
    })

    it("displays empty placeholder when rail has 0 opportunities", () => {
      const emptyRail = React.createElement(OpportunityRail, {
        title: "Upcoming Jobs",
        opportunities: [],
      })
      const json = stringifyReactElement(emptyRail)
      expect(json).toContain("No opportunities found")
    })
  })

  // ============================================================================
  // 6. OpportunityDetail Tests
  // ============================================================================
  describe("6. OpportunityDetail Structured Page View", () => {
    it("renders all required structured sections: overview, deadline, dates, eligibility, prizes, skills, rules, and primary Apply CTA", () => {
      const detail = React.createElement(OpportunityDetail, {
        opportunity: mockOpportunity,
        relatedOpportunities: [mockOpportunity],
      })

      const json = stringifyReactElement(detail)

      // Title & Organizer
      expect(json).toContain("National Smart City Innovation Hackathon 2026")
      expect(json).toContain("Ministry of Electronics")

      // Source Provenance
      expect(json).toContain("Unstop")

      // Primary CTA leading to external registration
      expect(json).toContain("Apply / Register")
      expect(json).toContain("https://unstop.com/hackathons/smart-city-2026/register")

      // Overview & Problem statement
      expect(json).toContain("Build cutting-edge solutions for urban transportation")
      expect(json).toContain("Problem Statement")

      // Rewards & Prizes
      expect(json).toContain("1st Place Winner")
      expect(json).toContain("₹3 Lakh")

      // Eligibility
      expect(json).toContain("Open to all engineering students across India")

      // Skills & Tech
      expect(json).toContain("PyTorch")
      expect(json).toContain("Next.js")

      // Application Stages
      expect(json).toContain("Idea Submission")
      expect(json).toContain("Grand Finale Sprint")

      // Rules
      expect(json).toContain("All code must be committed to the official repository")

      // Trust Banner
      expect(json).toMatch(/Verified (source|by ASCI)/)

      // Related Opportunities
      expect(json).toContain("Related Opportunities")
    })
  })
})
