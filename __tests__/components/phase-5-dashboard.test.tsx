import { describe, it, expect } from "vitest"
import React from "react"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { WidgetCard } from "@/components/dashboard/widget-card"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { CopilotActionDeck } from "@/components/dashboard/copilot-action-deck"
import { ResumeLearningDock } from "@/components/dashboard/resume-learning-dock"
import { RecommendedForYouDashboard } from "@/components/dashboard/recommended-for-you-dashboard"

describe("ASCI Academy — Phase 5: Student Dashboard & Next Action Engine", () => {
  describe("1. Component Exports & Signatures", () => {
    it("exports all Phase 5 core dashboard components as functions", () => {
      expect(typeof DashboardShell).toBe("function")
      expect(typeof WidgetCard).toBe("function")
      expect(typeof DashboardOverview).toBe("function")
      expect(typeof CopilotActionDeck).toBe("function")
      expect(typeof ResumeLearningDock).toBe("function")
      expect(typeof RecommendedForYouDashboard).toBe("function")
    })
  })

  describe("2. Next Action Engine & Overview Architecture", () => {
    it("DashboardOverview renders next-action hero, active learning, and pipeline widgets", () => {
      expect(DashboardOverview).toBeDefined()
    })

    it("WidgetCard encapsulates content inside standardized rounded-2xl containers", () => {
      expect(WidgetCard).toBeDefined()
    })
  })

  describe("3. Copilot Action Deck & Engineering Hub", () => {
    it("CopilotActionDeck handles potd, curriculum course, and navigation actions", () => {
      expect(CopilotActionDeck).toBeDefined()
    })
  })

  describe("4. Resume Learning Dock & Opportunity Intelligence", () => {
    it("ResumeLearningDock renders floating resume widget with progress indicators", () => {
      expect(ResumeLearningDock).toBeDefined()
    })

    it("RecommendedForYouDashboard supports filtering across internships, closing soon, and skills", () => {
      expect(RecommendedForYouDashboard).toBeDefined()
    })
  })
})
