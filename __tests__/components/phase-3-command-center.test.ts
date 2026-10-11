import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { PersonalizationEngine } from "@/lib/student-intelligence/personalization-service"
import type { StudentProfileModel } from "@/lib/student-intelligence/types"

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

describe("ASCI ACADEMY — PHASE 3: Personal Command Center Dashboard", () => {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. FIRST SCREEN & HEADER
  // ──────────────────────────────────────────────────────────────────────────
  it("renders first screen viewport with greeting, career goal, and non-cliché milestone proximity", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
        streak: 5,
      })
    )

    // Greeting: Good morning/afternoon/evening, Theja.
    expect(html).toContain("Theja.")
    expect(html).toMatch(/Good (morning|afternoon|evening), Theja\./)

    // Career goal and current milestone: AI Engineer · Machine Learning Foundations
    expect(html).toContain("AI Engineer")
    expect(html).toContain("Current milestone:")

    // Small supporting line: "You're 2 actions away from your next milestone." (no motivational clichés)
    expect(html).toContain("actions away from your next milestone.")
    expect(html).not.toContain("rockstar")
    expect(html).not.toContain("grind")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. NEXT ACTION (Hero Focus — The Strongest Component)
  // ──────────────────────────────────────────────────────────────────────────
  it("renders Next Action as the strongest hero component with duration, reason, Continue, and Change action", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    // Section landmark and title
    expect(html).toContain("NEXT ACTION")
    expect(html).toContain("Complete:")
    expect(html).toContain("Neural Network Fundamentals")

    // Duration and reason
    expect(html).toContain("12 min")
    expect(html).toContain("Why:")
    expect(html).toContain("Completes your current ML milestone")

    // Primary CTA and Secondary CTA
    expect(html).toContain("Continue")
    expect(html).toContain("Change action")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. TODAY'S MISSION (Checklist & Total Estimated Time)
  // ──────────────────────────────────────────────────────────────────────────
  it("renders Today checklist with 1 / 3 complete and 42 min total estimated time", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    // TODAY heading and summary
    expect(html).toContain("TODAY")
    expect(html).toContain("1")
    expect(html).toContain("3")
    expect(html).toContain("complete")

    // Total estimated time: 42 min
    expect(html).toContain("42 min")

    // Tasks checklist
    expect(html).toContain("Python lesson")
    expect(html).toContain("DSA challenge")
    expect(html).toContain("Project milestone")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. CURRENT PATH (Nearby Roadmap Context Only)
  // ──────────────────────────────────────────────────────────────────────────
  it("renders Current Path with 7 / 10 milestones and nearby roadmap context only", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    // Path details
    expect(html).toContain("CURRENT PATH")
    expect(html).toContain("Machine Learning Foundations")
    expect(html).toContain("7")
    expect(html).toContain("10")
    expect(html).toContain("milestones completed")

    // Nearby roadmap context only (Previous, Current, Next)
    expect(html).toContain("Previous")
    expect(html).toContain("Current")
    expect(html).toContain("Next")
    expect(html).toContain("Python Foundations")
    expect(html).toContain("Model Evaluation")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. SKILL GAP (2–3 High-Impact Gaps)
  // ──────────────────────────────────────────────────────────────────────────
  it("renders 2–3 high-impact skill gaps with explanatory caption and Bridge Gap CTA", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    // Next skills heading and explanation
    expect(html).toContain("Next skills")
    expect(html).toContain("These are the highest-impact gaps for your current goal.")

    // Key high-impact gaps
    expect(html).toContain("Deep Learning")
    expect(html).toContain("Docker")
    expect(html).toContain("Bridge Gap")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 6. OPPORTUNITIES (Unstop-Inspired Opportunity Discovery Pattern)
  // ──────────────────────────────────────────────────────────────────────────
  it("renders Unstop-inspired opportunities with logo, type, deadline, location, match score, why, and missing skills", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    // Heading
    expect(html).toContain("OPPORTUNITIES")

    // Opportunity card entity (<article>)
    expect(html).toContain("<article")
    expect(html).toContain("AI/ML Internship")
    expect(html).toContain("87% match")
    expect(html).toContain("Remote")
    expect(html).toContain("Deadline in 3 days")
    expect(html).toContain("Python + ML match")
    expect(html).toContain("Missing:")
    expect(html).toContain("Docker")
    expect(html).toContain("View")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 7. WEEKLY SUMMARY (Compact, Not a Giant Analytics Dashboard)
  // ──────────────────────────────────────────────────────────────────────────
  it("renders compact weekly summary with Learning 4h 32m, Practice 18 problems, Projects 1 milestone, Career 3 applications", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    // Heading
    expect(html).toContain("WEEKLY SUMMARY")

    // 4 metrics
    expect(html).toContain("Learning")
    expect(html).toContain("4h 32m")
    expect(html).toContain("Practice")
    expect(html).toContain("18 problems")
    expect(html).toContain("Projects")
    expect(html).toContain("1 milestone")
    expect(html).toContain("Career")
    expect(html).toContain("3 applications")

    // Pacing and streak
    expect(html).toContain("Target:")
    expect(html).toContain("hrs/week")
    expect(html).toContain("Active Streak:")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 8. RECOMMENDATIONS (Max 3–5, Every One With "Why")
  // ──────────────────────────────────────────────────────────────────────────
  it("renders recommendations with explicit 'Why' reasons", () => {
    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Theja",
      })
    )

    expect(html).toContain("RECOMMENDATIONS")
    expect(html).toContain("Why:")
    expect(html).toContain("RAG")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 9. EMPTY USER (New Students)
  // ──────────────────────────────────────────────────────────────────────────
  it("renders welcoming choice for new students without empty cards", () => {
    mockCareerPreferences = {
      headline: "",
      targetRoles: [],
      skills: [],
      preferredLocations: [],
      experienceLevel: "entry-level",
    }

    const html = renderToStaticMarkup(
      React.createElement(DashboardOverview, {
        userName: "Alex",
        enrollments: [],
      })
    )

    expect(html).toContain("Welcome to ASCI")
    expect(html).toContain("What do you want to become?")
    expect(html).toContain("Choose your path")
    expect(html).toContain("AI Engineer")
    expect(html).toContain("Full-Stack Systems")
    expect(html).not.toContain("No data available")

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
  // 10. INACTIVE USER (Returning After Inactivity)
  // ──────────────────────────────────────────────────────────────────────────
  it("generates inactive user welcome back state with stopped-at lesson and missed updates", () => {
    const inactiveProfile: Partial<StudentProfileModel> = {
      user_id: "returning-student",
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer"],
      last_active_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(), // 20 days ago
      active_courses: [
        {
          id: "c-ml",
          title: "Machine Learning",
          slug: "ml",
          progress: 50,
          currentLesson: "Machine Learning — Model Evaluation",
          estimatedMinutesRemaining: 15,
        },
      ],
    }

    const personalized = PersonalizationEngine.getPersonalizedDashboard("returning-student", inactiveProfile)

    expect(personalized.studentState).toBe("INACTIVE")
    expect(personalized.inactiveStateInfo).toBeDefined()
    expect(personalized.inactiveStateInfo?.lastLesson).toBe("Machine Learning — Model Evaluation")
    expect(personalized.inactiveStateInfo?.newOpportunitiesCount).toBe(2)
    expect(personalized.inactiveStateInfo?.newProjectsCount).toBe(1)
    expect(personalized.inactiveStateInfo?.upcomingDeadlinesCount).toBe(1)
  })
})
