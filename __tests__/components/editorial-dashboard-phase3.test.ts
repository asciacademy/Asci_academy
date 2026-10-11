import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import {
  DashboardSkeleton,
  CourseSkeleton,
  PracticeSkeleton,
  ProjectSkeleton,
  CareerSkeleton,
  OpportunitiesSkeleton,
  ProfileSkeleton,
} from "@/components/skeleton"

let mockCareerPreferences: any = {
  headline: "AI Engineer Aspirant",
  targetRoles: ["AI Engineer"],
  skills: ["Python", "PyTorch"],
  preferredLocations: ["Remote", "Bengaluru"],
  experienceLevel: "entry-level",
  resumeFilename: "theja-resume.pdf",
}

// Mock career intelligence hook
vi.mock("@/lib/career-intelligence", () => ({
  useCareerIntelligence: () => ({
    preferences: mockCareerPreferences,
    isOnboarded: true,
  }),
}))

describe("ASCI Academy — Phase 3: Premium Editorial Student Growth Dashboard", () => {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. EDITORIAL HEADER & TYPOGRAPHY HIERARCHY
  // ──────────────────────────────────────────────────────────────────────────
  it("renders editorial typography hierarchy with greeting and milestone subtitle", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
        streak: 7,
      })
    )

    // Editorial greeting: "Good morning/afternoon/evening, Theja."
    expect(html).toContain("Theja.")
    expect(html).toMatch(/Good (morning|afternoon|evening), Theja\./)

    // Milestone metadata: "{Career Goal} · Current milestone: {Milestone}"
    expect(html).toContain("AI Engineer")
    expect(html).toContain("Current milestone:")

    // Immediate action clarity: NEXT ACTION hero follows
    expect(html).toContain("NEXT ACTION")
    expect(html).toContain("Why:")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. CARDS RULE: SECTIONS VS ACTUAL ENTITY CARDS
  // ──────────────────────────────────────────────────────────────────────────
  it("uses editorial sections/dividers for missions and milestone, reserving cards for actual entities", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    // 1. Today's mission is rendered as an editorial list with hairline dividers, not an enclosing card
    expect(html).toContain("TODAY&#x27;S MISSION")
    expect(html).toContain('role="list"')
    expect(html).toContain('role="listitem"')
    expect(html).toContain('role="checkbox"')

    // 2. Current milestone is an editorial section with inline progress
    expect(html).toContain("CURRENT MILESTONE")
    expect(html).toContain("completed")

    // 3. Target role skills is an editorial list with hairline dividers
    expect(html).toContain("TARGET ROLE SKILLS")

    // 4. Weekly commitment avoids decorative statistics boxes and provides inline pacing narrative
    expect(html).toContain("WEEKLY COMMITMENT")
    expect(html).toContain("Target:")
    expect(html).toContain("hrs/week")
    expect(html).toContain("Active Streak:")

    // 5. Actual entities are represented as article cards
    expect(html).toContain("<article")
    expect(html).toContain("Capstone Project")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. ACTION-ORIENTED EMPTY STATES
  // ──────────────────────────────────────────────────────────────────────────
  it("provides explicit next actions in every empty state instead of 'No data'", () => {
    mockCareerPreferences = {
      headline: "",
      targetRoles: [],
      skills: [],
      preferredLocations: [],
      experienceLevel: "entry-level",
    }

    // Test with empty goal
    const emptyGoalHtml = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "NewStudent",
      })
    )

    // Must never contain generic "No data"
    expect(emptyGoalHtml).not.toContain("No data")

    // Must contain action-oriented empty state guidance
    expect(emptyGoalHtml).toContain("Choose a Goal")

    // Restore preferences
    mockCareerPreferences = {
      headline: "AI Engineer Aspirant",
      targetRoles: ["AI Engineer"],
      skills: ["Python", "PyTorch"],
      preferredLocations: ["Remote", "Bengaluru"],
      experienceLevel: "entry-level",
      resumeFilename: "theja-resume.pdf",
    }
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. MOBILE PRIORITIZATION & PROGRESSIVE DISCLOSURE
  // ──────────────────────────────────────────────────────────────────────────
  it("implements progressive disclosure for mobile viewports", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    // Contains progressive disclosure button for mobile screens
    expect(html).toContain("View skill gaps &amp; full recommendations")
    expect(html).toContain("sm:hidden")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. ACCESSIBILITY & SEMANTIC MARKUP
  // ──────────────────────────────────────────────────────────────────────────
  it("implements keyboard navigation, ARIA attributes, and semantic landmarks", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    // Semantic landmark headers and sections
    expect(html).toContain("<header")
    expect(html).toContain("<section")

    // ARIA live region for task completion
    expect(html).toContain('aria-live="polite"')

    // ARIA labelledby relationships
    expect(html).toContain('aria-labelledby="today-heading"')
    expect(html).toContain('aria-labelledby="next-action-heading"')

    // Accessible focus visible rings
    expect(html).toContain("focus-visible:ring-2")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 6. ALL 7 LOADING SKELETON SYSTEMS
  // ──────────────────────────────────────────────────────────────────────────
  it("exports and renders all 7 domain skeleton systems matching final component geometries", () => {
    // 1. Dashboard Skeleton
    const dashHtml = renderToStaticMarkup(React.createElement(DashboardSkeleton))
    expect(dashHtml).toContain('aria-busy="true"')
    expect(dashHtml).toContain("Loading student workspace")

    // 2. Course Skeleton
    const courseHtml = renderToStaticMarkup(React.createElement(CourseSkeleton))
    expect(courseHtml).toContain('aria-busy="true"')
    expect(courseHtml).toContain("Loading course")

    // 3. Practice Skeleton
    const practiceHtml = renderToStaticMarkup(React.createElement(PracticeSkeleton))
    expect(practiceHtml).toContain('aria-busy="true"')
    expect(practiceHtml).toContain("Loading coding practice arena")

    // 4. Project Skeleton
    const projectHtml = renderToStaticMarkup(React.createElement(ProjectSkeleton))
    expect(projectHtml).toContain('aria-busy="true"')
    expect(projectHtml).toContain("Loading project capstone")

    // 5. Career Skeleton
    const careerHtml = renderToStaticMarkup(React.createElement(CareerSkeleton))
    expect(careerHtml).toContain('aria-busy="true"')
    expect(careerHtml).toContain("Loading career intelligence")

    // 6. Opportunities Skeleton
    const oppsHtml = renderToStaticMarkup(React.createElement(OpportunitiesSkeleton))
    expect(oppsHtml).toContain('aria-busy="true"')
    expect(oppsHtml).toContain("Loading opportunities feed")

    // 7. Profile Skeleton
    const profileHtml = renderToStaticMarkup(React.createElement(ProfileSkeleton))
    expect(profileHtml).toContain('aria-busy="true"')
  })
})
