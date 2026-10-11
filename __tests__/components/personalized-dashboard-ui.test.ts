import { describe, it, expect } from "vitest"
import React from "react"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { PersonalizationEngine } from "@/lib/student-intelligence/personalization-service"
import type { StudentProfileModel } from "@/lib/student-intelligence/types"

describe("ASCI Academy — Phase 2: Dynamic Personalized Dashboard UI", () => {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. DASHBOARD COMPONENT INTEGRITY
  // ──────────────────────────────────────────────────────────────────────────
  it("exports DashboardOverview component and accepts initial props cleanly", () => {
    expect(DashboardOverview).toBeDefined()
    expect(typeof DashboardOverview).toBe("function")

    const element = React.createElement(DashboardOverview, {
      userName: "Theja",
      enrollments: [],
      streak: 5,
    })
    expect(element).toBeDefined()
    expect(element.props.userName).toBe("Theja")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. 3-SECOND ACTION CLARITY (NEXT ACTION)
  // ──────────────────────────────────────────────────────────────────────────
  it("computes exactly ONE primary Next Best Action with explicit reason and time estimate", () => {
    const learnerProfile: Partial<StudentProfileModel> = {
      user_id: "user-active",
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer"],
      active_courses: [
        {
          id: "c-1",
          title: "Neural Network Fundamentals",
          slug: "deep-learning",
          progress: 55,
          currentLesson: "Backpropagation & Loss Optimization",
          estimatedMinutesRemaining: 12,
        },
      ],
      last_active_at: new Date().toISOString(),
    }

    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-active", learnerProfile)

    // Next action must be instantly understandable in < 3 seconds
    expect(dashboard.nextAction).toBeDefined()
    expect(dashboard.nextAction.title).toContain("Backpropagation")
    expect(dashboard.nextAction.estimatedMinutes).toBe(12)
    expect(dashboard.nextAction.reason).toContain("AI Engineer")
    expect(dashboard.nextAction.actionHref).toBe("/courses/deep-learning/learn")
    expect(dashboard.nextAction.actionLabel).toBe("Continue")
    expect(dashboard.nextAction.badge).toBe("Current Milestone")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. DYNAMIC TODAY TASKS
  // ──────────────────────────────────────────────────────────────────────────
  it("generates dynamic Today tasks with duration and interactive progress ratio", () => {
    const profile: Partial<StudentProfileModel> = {
      user_id: "user-today",
      career_goal: "Software Engineer",
      target_roles: ["Software Engineer"],
      practice_history: [{ id: "p-1", topic: "Arrays", difficulty: "Medium", solvedAt: new Date().toISOString() }],
    }

    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-today", profile)

    expect(dashboard.todayTasks.length).toBeGreaterThanOrEqual(2)
    const totalMinutes = dashboard.todayTasks.reduce((sum, t) => sum + t.durationMinutes, 0)
    expect(totalMinutes).toBeGreaterThan(0)

    // Tasks contain realistic types (lesson, practice, project)
    const taskTypes = dashboard.todayTasks.map((t) => t.type)
    expect(taskTypes.some((t) => t === "practice" || t === "project" || t === "lesson")).toBe(true)
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. CURRENT MILESTONE DISCLOSURE
  // ──────────────────────────────────────────────────────────────────────────
  it("discloses milestone status (completed, current, next) without dumping entire roadmap", () => {
    const profile: Partial<StudentProfileModel> = {
      user_id: "user-milestone",
      career_goal: "AI Engineer",
      current_milestone: {
        title: "Machine Learning Foundations",
        completedItems: 7,
        totalItems: 10,
        nextItem: "Model Evaluation",
      },
    }

    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-milestone", profile)

    expect(dashboard.currentMilestone).not.toBeNull()
    expect(dashboard.currentMilestone?.title).toBe("Machine Learning Foundations")
    expect(dashboard.currentMilestone?.completedItems).toBe(7)
    expect(dashboard.currentMilestone?.totalItems).toBe(10)
    expect(dashboard.currentMilestone?.nextItem).toBe("Model Evaluation")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. HIGH-IMPACT SKILL GAPS
  // ──────────────────────────────────────────────────────────────────────────
  it("identifies highest-impact skill gaps with actionable reasons for the target role", () => {
    const profile: Partial<StudentProfileModel> = {
      user_id: "user-gaps",
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer"],
      skills: ["Python"], // Missing Math Foundations, Machine Learning, etc.
    }

    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-gaps", profile)

    expect(dashboard.skillGaps.length).toBeGreaterThan(0)
    expect(dashboard.skillGaps.length).toBeLessThanOrEqual(4) // Only high-impact items

    const firstGap = dashboard.skillGaps[0]
    expect(firstGap.skill).toBeDefined()
    expect(firstGap.reason.length).toBeGreaterThan(10)
    expect(firstGap.priority).toMatch(/high|medium/)
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 6. EXPLAINABLE RECOMMENDATIONS (MAX 3-5)
  // ──────────────────────────────────────────────────────────────────────────
  it("supplies explainable recommendations with Why and Impact reasons", () => {
    const profile: Partial<StudentProfileModel> = {
      user_id: "user-recs",
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer"],
      skills: ["Python", "Machine Learning"],
    }

    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-recs", profile)
    const allRecs = [
      ...dashboard.recommendedProjects,
      ...dashboard.recommendedLearning,
      ...dashboard.recommendedPractice,
    ]

    expect(allRecs.length).toBeGreaterThan(0)
    expect(allRecs.length).toBeLessThanOrEqual(5)

    allRecs.forEach((rec) => {
      // Must have mandatory WHY reason
      expect(rec.reason).toBeDefined()
      expect(rec.reason.length).toBeGreaterThan(10)
      // Must specify matchScore and time
      expect(rec.matchScore).toBeGreaterThanOrEqual(80)
      expect(rec.estimatedMinutes).toBeGreaterThan(0)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 7. FILTERED OPPORTUNITIES
  // ──────────────────────────────────────────────────────────────────────────
  it("surfaces matched opportunities with verified source badges and match reasons", () => {
    const profile: Partial<StudentProfileModel> = {
      user_id: "user-opps",
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer"],
    }

    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-opps", profile)

    expect(dashboard.recommendedOpportunities.length).toBeGreaterThan(0)
    const opp = dashboard.recommendedOpportunities[0]
    expect(opp.organization).toBeTruthy()
    expect(opp.role).toContain("AI")
    expect(opp.verified).toBe(true)
    expect(opp.matchReason).toBeTruthy()
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 8. ADAPTIVE SECTION PRIORITY
  // ──────────────────────────────────────────────────────────────────────────
  it("reorders dashboard sections dynamically according to student state", () => {
    // 1. Job Seeker prioritizes deadlines and opportunities
    const jobOrder = PersonalizationEngine.calculateSectionOrder("JOB_SEARCH")
    expect(jobOrder[0]).toBe("NEXT_ACTION")
    expect(jobOrder[1]).toBe("UPCOMING_DEADLINES")
    expect(jobOrder[2]).toBe("OPPORTUNITIES")

    // 2. Builder prioritizes projects and skill gaps
    const buildOrder = PersonalizationEngine.calculateSectionOrder("BUILDING")
    expect(buildOrder[0]).toBe("NEXT_ACTION")
    expect(buildOrder[1]).toBe("RECOMMENDED_PROJECTS")
    expect(buildOrder[2]).toBe("SKILL_GAPS")

    // 3. Beginner prioritizes roadmap and foundational learning
    const beginnerOrder = PersonalizationEngine.calculateSectionOrder("NEW_USER")
    expect(beginnerOrder[0]).toBe("NEXT_ACTION")
    expect(beginnerOrder[1]).toBe("CURRENT_MILESTONE")
    expect(beginnerOrder[2]).toBe("RECOMMENDED_FOR_YOU")

    // 4. Active learner prioritizes today's tasks and milestone
    const learnOrder = PersonalizationEngine.calculateSectionOrder("LEARNING")
    expect(learnOrder[0]).toBe("NEXT_ACTION")
    expect(learnOrder[1]).toBe("TODAY")
    expect(learnOrder[2]).toBe("CURRENT_MILESTONE")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 9. ZERO-HALLUCINATION PROTECTION
  // ──────────────────────────────────────────────────────────────────────────
  it("hides irrelevant sections and prompts goal definition for empty profiles", () => {
    const emptyProfile: Partial<StudentProfileModel> = {
      user_id: "empty-user",
      career_goal: "",
      target_roles: [],
    }

    const dashboard = PersonalizationEngine.getPersonalizedDashboard("empty-user", emptyProfile)

    expect(dashboard.studentState).toBe("NEW_USER")
    expect(dashboard.careerGoal).toBe("")
    expect(dashboard.contextHeadline).toBe("Tell us what you're working toward.")
    expect(dashboard.skillGaps).toHaveLength(0)
    expect(dashboard.recommendedProjects).toHaveLength(0)
    expect(dashboard.recommendedOpportunities).toHaveLength(0)
    expect(dashboard.currentMilestone).toBeNull()
  })
})
