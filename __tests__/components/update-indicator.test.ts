import React from "react"
import { describe, it, expect } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import {
  OpportunityUpdateIndicator,
  OpportunityCard,
  OpportunityDetail,
} from "@/components/opportunities"
import type { Opportunity } from "@/types/opportunities"

describe("Opportunity UI Update Indicator System", () => {
  const baseOpportunity: Opportunity = {
    id: "opp-ui-test-1",
    type: "hackathon",
    title: "National Smart City AI Hackathon 2026",
    slug: "national-smart-city-ai-hackathon-2026",
    description: "An intensive 48-hour buildathon for high-impact urban AI systems.",
    short_description: "Build cutting-edge urban AI infrastructure.",
    organizer_id: "org-1",
    company_id: "org-1",
    source_id: "src-unstop",
    source_url: "https://unstop.com/hackathons/smart-city-2026",
    registration_url: "https://unstop.com/hackathons/smart-city-2026/apply",
    logo_url: "https://example.com/logo.png",
    banner_url: "https://example.com/banner.png",
    location: "Bengaluru, Karnataka",
    country: "India",
    city: "Bengaluru",
    mode: "in-person",
    start_date: "2026-11-01T09:00:00.000Z",
    end_date: "2026-11-03T18:00:00.000Z",
    registration_deadline: "2026-10-10T23:59:59.000Z",
    expires_at: "2026-10-10T23:59:59.000Z",
    eligibility: "Open to enrolled engineering students.",
    education_requirements: ["B.Tech", "M.Tech"],
    experience_requirements: null,
    skills: ["Python", "FastAPI"],
    technologies: ["React", "PostgreSQL"],
    categories: ["Artificial Intelligence"],
    team_size_min: 2,
    team_size_max: 4,
    prize_pool: 100000,
    prize_pool_currency: "INR",
    prizes: [{ rank: 1, title: "Winner", amount: 100000, currency: "INR" }],
    salary_min: null,
    salary_max: null,
    salary_currency: "INR",
    salary_period: "year",
    stipend_amount: null,
    stipend_currency: "INR",
    stipend_period: "month",
    application_process: [{ step: 1, title: "Submission" }],
    rules: "Valid code only",
    judging_criteria: [{ name: "Impact", weight: 100, description: "Real-world impact" }],
    problem_statement: "Urban Mobility",
    status: "published",
    verification_status: "verified",
    verification_confidence: 0.95,
    verified_at: "2026-09-01T12:00:00.000Z",
    verified_by: null,
    verification_notes: "Verified",
    last_verified_at: "2026-09-01T12:00:00.000Z",
    content_hash: "hash-ui",
    featured: false,
    views_count: 10,
    saves_count: 5,
    applicants_count: 2,
    discovered_at: "2026-08-30T10:00:00.000Z",
    published_at: "2026-09-01T12:00:00.000Z",
    updated_at: "2026-09-01T12:00:00.000Z",
    version_number: 1,
  }

  // -------------------------------------------------------------------------
  // 1. OpportunityUpdateIndicator Unit Tests
  // -------------------------------------------------------------------------

  describe("1. OpportunityUpdateIndicator Component Variants", () => {
    it("renders Deadline Extended pill indicator", () => {
      const el = React.createElement(OpportunityUpdateIndicator, {
        changeType: "deadline_extended",
        label: "Deadline extended",
      })
      const html = renderToStaticMarkup(el)
      expect(html).toContain("Deadline extended")
      expect(html).toContain("opportunity-update-indicator")
    })

    it("renders Prize Updated indicator", () => {
      const el = React.createElement(OpportunityUpdateIndicator, {
        changeType: "prize_changed",
        label: "Prize updated",
      })
      const html = renderToStaticMarkup(el)
      expect(html).toContain("Prize updated")
    })

    it("renders Eligibility Updated indicator", () => {
      const el = React.createElement(OpportunityUpdateIndicator, {
        changeType: "eligibility_changed",
        label: "Eligibility updated",
      })
      const html = renderToStaticMarkup(el)
      expect(html).toContain("Eligibility updated")
    })

    it("renders banner variant with details", () => {
      const el = React.createElement(OpportunityUpdateIndicator, {
        changeType: "deadline_extended",
        label: "Deadline extended",
        details: "Registration deadline extended by 5 days until Oct 25",
        variant: "banner",
      })
      const html = renderToStaticMarkup(el)
      expect(html).toContain("opportunity-update-banner")
      expect(html).toContain("Registration deadline extended by 5 days")
    })

    it("renders compact variant for dense lists", () => {
      const el = React.createElement(OpportunityUpdateIndicator, {
        changeType: "application_link_changed",
        label: "Link updated",
        variant: "compact",
      })
      const html = renderToStaticMarkup(el)
      expect(html).toContain("opportunity-update-compact")
      expect(html).toContain("Link updated")
    })

    it("returns null when no changeType or label is provided", () => {
      const el = React.createElement(OpportunityUpdateIndicator, {})
      const html = renderToStaticMarkup(el)
      expect(html).toBe("")
    })
  })

  // -------------------------------------------------------------------------
  // 2. Integration with OpportunityCard
  // -------------------------------------------------------------------------

  describe("2. OpportunityCard Integration with Update Indicators", () => {
    it("renders Deadline Extended update indicator on card variant", () => {
      const updatedOpp: Opportunity = {
        ...baseOpportunity,
        version_number: 2,
        latest_change_type: "deadline_extended",
        latest_change_summary: "Deadline extended",
      }

      const el = React.createElement(OpportunityCard, {
        opportunity: updatedOpp,
        variant: "card",
      })
      const html = renderToStaticMarkup(el)
      expect(html).toContain("Deadline extended")
      expect(html).toContain("opportunity-update-indicator")
    })

    it("renders Prize Updated update indicator on list row variant", () => {
      const updatedOpp: Opportunity = {
        ...baseOpportunity,
        version_number: 2,
        latest_change_type: "prize_changed",
        latest_change_summary: "Prize updated",
      }

      const el = React.createElement(OpportunityCard, {
        opportunity: updatedOpp,
        variant: "list",
      })
      const html = renderToStaticMarkup(el)
      expect(html).toContain("Prize updated")
    })

    it("does not render update indicator on untouched opportunity card", () => {
      const el = React.createElement(OpportunityCard, {
        opportunity: baseOpportunity,
        variant: "card",
      })
      const html = renderToStaticMarkup(el)
      expect(html).not.toContain("opportunity-update-indicator")
    })
  })

  // -------------------------------------------------------------------------
  // 3. Integration with OpportunityDetail
  // -------------------------------------------------------------------------

  describe("3. OpportunityDetail Integration with Update Indicators", () => {
    it("renders real-time update banner and pill in detail view", () => {
      const updatedOpp: Opportunity = {
        ...baseOpportunity,
        version_number: 2,
        latest_change_type: "eligibility_changed",
        latest_change_summary: "Eligibility updated",
        latest_change_at: "2026-09-20T10:00:00.000Z",
      }

      const el = React.createElement(OpportunityDetail, {
        opportunity: updatedOpp,
      })
      const html = renderToStaticMarkup(el)
      expect(html).toContain("Eligibility updated")
      expect(html).toContain("opportunity-update-banner")
    })
  })
})
