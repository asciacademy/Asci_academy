import React from "react"
import { describe, it, expect } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import {
  NewUpdateTag,
  hasNewUpdate,
  isNewlyCreated,
} from "@/components/opportunities/new-update-tag"
import type { Opportunity } from "@/types/opportunities"

describe("NewUpdateTag Component", () => {
  const baseOpportunity: Partial<Opportunity> = {
    id: "opp-tag-test-1",
    title: "AI Global Innovation Challenge 2026",
    type: "hackathon",
    version_number: 1,
    discovered_at: new Date(Date.now() - 10 * 60 * 1000).toISOString(), // 10 minutes ago
    published_at: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
  }

  describe("1. hasNewUpdate helper function", () => {
    it("returns false for fresh opportunities with no updates or changes", () => {
      expect(hasNewUpdate(baseOpportunity)).toBe(false)
      expect(hasNewUpdate(null)).toBe(false)
    })

    it("returns true when latest_change_type is present", () => {
      const updatedOpp: Partial<Opportunity> = {
        ...baseOpportunity,
        latest_change_type: "deadline_extended",
        latest_change_at: new Date().toISOString(),
      }
      expect(hasNewUpdate(updatedOpp)).toBe(true)
    })

    it("returns true when version_number > 1", () => {
      const v2Opp: Partial<Opportunity> = {
        ...baseOpportunity,
        version_number: 2,
        updated_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      }
      expect(hasNewUpdate(v2Opp)).toBe(true)
    })

    it("returns false when update is older than maxAgeHours", () => {
      const oldUpdatedOpp: Partial<Opportunity> = {
        ...baseOpportunity,
        latest_change_type: "deadline_extended",
        latest_change_at: new Date(Date.now() - 200 * 60 * 60 * 1000).toISOString(), // 200 hours ago (> 168h default)
      }
      expect(hasNewUpdate(oldUpdatedOpp, 168)).toBe(false)
    })
  })

  describe("2. isNewlyCreated helper function", () => {
    it("returns true for opportunities created recently (< 48 hours)", () => {
      expect(isNewlyCreated(baseOpportunity)).toBe(true)
    })

    it("returns false for opportunities created long ago", () => {
      const oldOpp: Partial<Opportunity> = {
        ...baseOpportunity,
        published_at: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(), // 72 hours ago
      }
      expect(isNewlyCreated(oldOpp)).toBe(false)
    })
  })

  describe("3. Tag Rendering Variants", () => {
    it("renders Deadline Extended pill tag with pulse indicator", () => {
      const opp: Partial<Opportunity> = {
        ...baseOpportunity,
        version_number: 2,
        latest_change_type: "deadline_extended",
        latest_change_summary: "Registration extended to Nov 1",
        latest_change_at: new Date().toISOString(),
      }

      const html = renderToStaticMarkup(
        React.createElement(NewUpdateTag, { opportunity: opp, variant: "pill" })
      )

      expect(html).toContain("data-testid=\"new-update-tag\"")
      expect(html).toContain("Registration extended to Nov 1")
      expect(html).toContain("animate-ping")
    })

    it("renders Prize Pool Updated glow tag", () => {
      const opp: Partial<Opportunity> = {
        ...baseOpportunity,
        version_number: 2,
        latest_change_type: "prize_changed",
        latest_change_summary: "Prize pool increased to $50,000",
      }

      const html = renderToStaticMarkup(
        React.createElement(NewUpdateTag, { opportunity: opp, variant: "glow" })
      )

      expect(html).toContain("data-testid=\"new-update-tag\"")
      expect(html).toContain("Prize pool increased to $50,000")
      expect(html).toContain("shadow-")
    })

    it("renders compact tag variant for mobile or dense grids", () => {
      const opp: Partial<Opportunity> = {
        ...baseOpportunity,
        version_number: 2,
        latest_change_type: "mode_changed",
        latest_change_summary: "Updated to Hybrid",
      }

      const html = renderToStaticMarkup(
        React.createElement(NewUpdateTag, { opportunity: opp, variant: "compact" })
      )

      expect(html).toContain("data-testid=\"new-update-tag\"")
      expect(html).toContain("Updated to Hybrid")
    })

    it("renders ribbon variant for card corners", () => {
      const html = renderToStaticMarkup(
        React.createElement(NewUpdateTag, {
          changeType: "deadline_extended",
          label: "Deadline Extended",
          variant: "ribbon",
        })
      )

      expect(html).toContain("data-testid=\"new-update-tag\"")
      expect(html).toContain("Deadline Extended")
    })

    it("renders 'Just Added' tag for newly published opportunities with no prior updates", () => {
      const brandNewOpp: Partial<Opportunity> = {
        ...baseOpportunity,
        version_number: 1,
        published_at: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 mins ago
      }

      const html = renderToStaticMarkup(
        React.createElement(NewUpdateTag, { opportunity: brandNewOpp, variant: "pill" })
      )

      expect(html).toContain("Just Added")
      expect(html).toContain("animate-ping")
    })

    it("does not render when opportunity has no updates and is not newly created", () => {
      const oldOpp: Partial<Opportunity> = {
        ...baseOpportunity,
        version_number: 1,
        published_at: new Date(Date.now() - 500 * 60 * 60 * 1000).toISOString(),
        updated_at: new Date(Date.now() - 500 * 60 * 60 * 1000).toISOString(),
      }

      const html = renderToStaticMarkup(
        React.createElement(NewUpdateTag, { opportunity: oldOpp })
      )

      expect(html).toBe("")
    })
  })
})
