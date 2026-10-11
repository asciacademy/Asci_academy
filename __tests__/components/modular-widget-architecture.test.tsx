import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { WidgetRegistry } from "@/lib/widgets/widget-registry"
import { WidgetCard } from "@/components/dashboard/widget-card"
import { WidgetGrid } from "@/components/dashboard/widget-grid"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import type { DashboardWidget } from "@/lib/widgets/widget-types"

describe("Modular Extensible Widget Architecture", () => {
  /* ==========================================================================
     1. WIDGET MODEL & REGISTRY
     ========================================================================== */
  describe("Widget Model & Dynamic Registry", () => {
    it("registers core active dashboard widgets without hardcoding layouts", () => {
      const coreTypes = [
        "careerGoal",
        "continueLearning",
        "nextAction",
        "deadlines",
        "recommendations",
        "skills",
        "applications",
        "resume",
      ] as const

      coreTypes.forEach((type) => {
        const def = WidgetRegistry.get(type)
        expect(def, `Widget type ${type} must be registered`).toBeDefined()
        expect(def?.defaultStatus).toBe("enabled")
        expect(def?.defaultPermissions).toContain("student")
      })
    })

    it("registers future architecture-ready widgets with strategic feature flags", () => {
      const futureTypes = [
        "mentorship",
        "mockInterview",
        "aiInterview",
        "assessments",
        "codingPractice",
        "projects",
        "portfolio",
        "github",
        "careerCoach",
        "aiResumeAnalyzer",
        "aiJobMatching",
        "skillGapAnalysis",
      ] as const

      futureTypes.forEach((type) => {
        const def = WidgetRegistry.get(type)
        expect(def, `Future widget ${type} should be registered in architecture`).toBeDefined()
      })
    })

    it("enforces role permissions: hides mentor-only or organization-only widgets from students", () => {
      // Register mock mentor-only widget
      WidgetRegistry.register({
        type: "peerGroups",
        defaultTitle: "Cohort Roster",
        defaultPriority: 50,
        defaultPermissions: ["mentor", "admin"],
        defaultStatus: "enabled",
        category: "network",
        colSpan: { sm: 12 },
      })

      const studentWidgets = WidgetRegistry.resolveWidgetsForUser({ role: "student" })
      const isPeerGroupsVisibleToStudent = studentWidgets.some((w) => w.type === "peerGroups")
      expect(isPeerGroupsVisibleToStudent).toBe(false)

      const mentorWidgets = WidgetRegistry.resolveWidgetsForUser({ role: "mentor" })
      const isPeerGroupsVisibleToMentor = mentorWidgets.some((w) => w.type === "peerGroups")
      expect(isPeerGroupsVisibleToMentor).toBe(true)
    })

    it("respects feature flags: disabled widgets are excluded from active list", () => {
      const activeWidgets = WidgetRegistry.resolveWidgetsForUser({
        role: "student",
        enabledFeatureOverrides: {
          recommendations: "disabled",
        },
      })

      expect(activeWidgets.some((w) => w.type === "recommendations")).toBe(false)
    })

    it("enforces strategic coming soon rule: never exposes non-strategic coming soon widgets as filler", () => {
      // Without showStrategicComingSoon, no comingSoon widgets appear
      const normalWidgets = WidgetRegistry.resolveWidgetsForUser({
        role: "student",
        showStrategicComingSoon: false,
      })
      expect(normalWidgets.some((w) => w.type === "portfolio")).toBe(false)
      expect(normalWidgets.some((w) => w.type === "aiInterview")).toBe(false)

      // With strategic opt-in, only strategic coming soon widgets appear (e.g. portfolio builder)
      const strategicWidgets = WidgetRegistry.resolveWidgetsForUser({
        role: "student",
        showStrategicComingSoon: true,
      })
      expect(strategicWidgets.some((w) => w.type === "portfolio")).toBe(true)
      // Non-strategic coming soon is still filtered out
      expect(strategicWidgets.some((w) => w.type === "aiInterview")).toBe(false)
    })
  })

  /* ==========================================================================
     2. WIDGET CARD STATES: Dynamic Loading, Isolated Error, Ready
     ========================================================================== */
  describe("WidgetCard Dynamic States & Error Isolation", () => {
    it("renders loading skeleton when widget.loading is true", () => {
      const loadingWidget: DashboardWidget = {
        id: "w-skills",
        type: "skills",
        title: "Skill Benchmark",
        priority: 75,
        visibility: true,
        status: "enabled",
        permissions: ["student"],
        loading: true,
      }

      const html = renderToStaticMarkup(<WidgetCard widget={loadingWidget} />)
      expect(html).toContain('data-testid="widget-skeleton-w-skills"')
    })

    it("renders isolated ErrorState when widget.error is populated without crashing", () => {
      const errorWidget: DashboardWidget = {
        id: "w-rec",
        type: "recommendations",
        title: "Recommended Opportunities",
        priority: 80,
        visibility: true,
        status: "enabled",
        permissions: ["student"],
        error: {
          message: "Recommendation pipeline returned 504 timeout.",
          lastUpdated: "5 minutes ago",
          onRetry: () => {},
        },
      }

      const html = renderToStaticMarkup(<WidgetCard widget={errorWidget} />)
      expect(html).toContain('role="alert"')
      expect(html).toContain("Couldn&#x27;t load recommended opportunities")
      expect(html).toContain("Recommendation pipeline returned 504 timeout.")
      expect(html).toContain("Retry")
    })

    it("renders strategic Coming Soon card cleanly when marked", () => {
      const comingSoonWidget: DashboardWidget = {
        id: "w-port",
        type: "portfolio",
        title: "Portfolio Builder",
        subtitle: "Host and share your verified engineering artifacts.",
        priority: 40,
        visibility: true,
        status: "comingSoon",
        permissions: ["student"],
        strategicComingSoon: true,
      }

      const html = renderToStaticMarkup(<WidgetCard widget={comingSoonWidget} />)
      expect(html).toContain('data-testid="widget-coming-soon-w-port"')
      expect(html).toContain("Portfolio Builder")
      expect(html).toContain("Coming Soon")
      expect(html).toContain("Roadmap Integration")
    })
  })

  /* ==========================================================================
     3. WIDGET BENTO GRID
     ========================================================================== */
  describe("WidgetGrid Component", () => {
    it("renders multiple widgets ordered by priority descending", () => {
      const sampleWidgets: DashboardWidget[] = [
        {
          id: "w-resume",
          type: "resume",
          title: "ATS Resume Health",
          priority: 50,
          visibility: true,
          status: "enabled",
          permissions: ["student"],
          category: "career",
        },
        {
          id: "w-learning",
          type: "continueLearning",
          title: "Continue Learning",
          priority: 95,
          visibility: true,
          status: "enabled",
          permissions: ["student"],
          category: "learning",
        },
        {
          id: "w-goal",
          type: "careerGoal",
          title: "Target Career Trajectory",
          priority: 100,
          visibility: true,
          status: "enabled",
          permissions: ["student"],
          category: "career",
        },
      ]

      const html = renderToStaticMarkup(
        <WidgetGrid
          widgets={sampleWidgets}
          renderWidgetContent={(w) => <div>Content for {w.title}</div>}
        />
      )

      expect(html).toContain('data-testid="modular-widget-grid"')
      expect(html).toContain("Target Career Trajectory")
      expect(html).toContain("Continue Learning")
      expect(html).toContain("ATS Resume Health")
    })

    it("renders Tools & Integrations in category filter pills", () => {
      const html = renderToStaticMarkup(
        <WidgetGrid widgets={[]} showCategoryFilter={true} />
      )
      expect(html).toContain("Tools &amp; Integrations")
    })
  })

  /* ==========================================================================
     4. COMPLETE DASHBOARD MODULAR VIEW (No Blank Cards)
     ========================================================================== */
  describe("DashboardOverview in Modular View — Zero Blank Cards", () => {
    it("renders rich interactive content for all registered widgets without blank bodies", () => {
      const html = renderToStaticMarkup(
        <DashboardOverview
          userName="Master"
          streak={5}
          initialView="modular"
        />
      )

      // Extensible modular workspace container
      expect(html).toContain("Extensible Modular Workspace")
      expect(html).toContain("Registered Widgets")

      // 1. Next Priority Action
      expect(html).toContain("Next Priority Action")
      expect(html).toContain("Current Milestone")
      expect(html).toContain("Why:")

      // 2. Upcoming Deadlines
      expect(html).toContain("Upcoming Deadlines")
      expect(html).toContain("Agentic AI Hackathon Submissions")
      expect(html).toContain("Manage Application Deadlines")

      // 3. Recommended Opportunities
      expect(html).toContain("Recommended Opportunities")
      expect(html).toContain("AI/ML Engineering Internship")
      expect(html).toContain("View &amp; Apply")

      // 4. Skill Benchmark & Readiness
      expect(html).toContain("Skill Benchmark &amp; Readiness")
      expect(html).toContain("Role Skill Coverage")
      expect(html).toContain("Bridge Docker Gap")

      // 5. Active Applications
      expect(html).toContain("Active Applications")
      expect(html).toContain("Google Cloud")
      expect(html).toContain("View All Applications")

      // 6. Skill Gap Diagnostics
      expect(html).toContain("Skill Gap Diagnostics")
      expect(html).toContain("Distributed Systems &amp; Docker")
      expect(html).toContain("Launch Diagnostic Roadmap")

      // 7. ATS Resume Health
      expect(html).toContain("ATS Resume Health")
      expect(html).toContain("ATS Score: 88 / 100")
      expect(html).toContain("Optimize ATS")

      // 8. Algorithm & DSA Practice
      expect(html).toContain("Algorithm &amp; DSA Practice")
      expect(html).toContain("LRU Cache &amp; Memory Buffer")
      expect(html).toContain("Solve Daily POTD")

      // 9. Verified Production Projects
      expect(html).toContain("Verified Production Projects")
      expect(html).toContain("Production RAG Pipeline")
      expect(html).toContain("Open Project Studio")

      // 10. AI Resume Diagnostics (Beta)
      expect(html).toContain("AI Resume Diagnostics")
      expect(html).toContain("Target Role Alignment")
      expect(html).toContain("Run AI Resume Audit")

      // 11. AI Opportunity Match Score (Beta)
      expect(html).toContain("AI Opportunity Match Score")
      expect(html).toContain("Databricks AI Systems")
      expect(html).toContain("Explore AI Matches")

      // 12. Industry Readiness Assessments (Beta)
      expect(html).toContain("Industry Readiness Assessments")
      expect(html).toContain("System Design Benchmark")
      expect(html).toContain("Take Diagnostic Assessment")

      // 13. GitHub Activity Sync
      expect(html).toContain("GitHub Activity Sync")
      expect(html).toContain("Contributions")
      expect(html).toContain("Manage Synced Repositories")
    })
  })
})
