import { describe, it, expect } from "vitest"
import {
  PersonalizationEngine,
  calculateStudentState,
  calculateSkillEvidence,
  getGoalSkillGraph,
  CANONICAL_SKILL_CATALOG,
  StudentUserControls,
} from "@/lib/student-intelligence"
import type { StudentProfileModel } from "@/lib/student-intelligence"

describe("ASCI Academy — Phase 1: Student Intelligence & Personalization Foundation", () => {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. CANONICAL SKILL TAXONOMY
  // ──────────────────────────────────────────────────────────────────────────
  it("provides a unified canonical skill taxonomy with prerequisites and difficulty", () => {
    expect(CANONICAL_SKILL_CATALOG.length).toBeGreaterThanOrEqual(15)

    const skillNames = CANONICAL_SKILL_CATALOG.map((s) => s.name)
    expect(skillNames).toContain("Python")
    expect(skillNames).toContain("JavaScript")
    expect(skillNames).toContain("TypeScript")
    expect(skillNames).toContain("DSA")
    expect(skillNames).toContain("SQL")
    expect(skillNames).toContain("Machine Learning")
    expect(skillNames).toContain("Deep Learning")
    expect(skillNames).toContain("LLM Engineering")
    expect(skillNames).toContain("RAG")
    expect(skillNames).toContain("AI Agents")
    expect(skillNames).toContain("System Design")
    expect(skillNames).toContain("Docker")
    expect(skillNames).toContain("Cloud")
    expect(skillNames).toContain("Git")
    expect(skillNames).toContain("React")
    expect(skillNames).toContain("Next.js")
    expect(skillNames).toContain("FastAPI")

    const ragSkill = CANONICAL_SKILL_CATALOG.find((s) => s.name === "RAG")
    expect(ragSkill?.prerequisites).toContain("LLM Engineering")
    expect(ragSkill?.difficulty).toBe("Advanced")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. SKILL EVIDENCE CALCULATION
  // ──────────────────────────────────────────────────────────────────────────
  it("never calculates skill mastery solely from course completion, weighting practice & projects heavily", () => {
    // Student with only course completion (20% max contribution)
    const onlyCourse = calculateSkillEvidence("Python", {
      lessonsCount: 4,
      quizzesPassed: 2,
    })
    expect(onlyCourse.overallMastery).toBeLessThanOrEqual(25)
    expect(onlyCourse.breakdown.courseEvidence).toBe(100)
    expect(onlyCourse.breakdown.practiceEvidence).toBe(0)
    expect(onlyCourse.breakdown.projectEvidence).toBe(0)

    // Student with practice & production capstones
    const richEvidence = calculateSkillEvidence("Python", {
      lessonsCount: 4,
      quizzesPassed: 2,
      codingProblemsSolved: 5,
      projectsCompleted: [
        { title: "RAG Agent", tech: ["Python", "FastAPI"] },
        { title: "Distributed Queue", tech: ["Python"] },
      ],
      assessmentsPassed: 1,
    })
    expect(richEvidence.overallMastery).toBeGreaterThanOrEqual(80)
    expect(richEvidence.evidenceList.length).toBeGreaterThanOrEqual(3)
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. GOAL -> SKILL GRAPH
  // ──────────────────────────────────────────────────────────────────────────
  it("structures goal-to-skill graph progression sequentially for AI Engineer", () => {
    const aiGraph = getGoalSkillGraph("AI Engineer")
    expect(aiGraph.goal).toBe("AI Engineer")
    const skillsInPath = aiGraph.pathway.map((p) => p.skill)
    expect(skillsInPath).toEqual([
      "Python",
      "Math Foundations",
      "Machine Learning",
      "Deep Learning",
      "LLM Engineering",
      "RAG",
      "AI Agents",
      "Docker",
      "System Design",
    ])
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. PERSONA TESTS: NEW USER
  // ──────────────────────────────────────────────────────────────────────────
  it("handles a NEW USER by guiding them to define goal without hallucinated content", () => {
    const newUserProfile: Partial<StudentProfileModel> = {
      user_id: "user-new",
    }
    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-new", newUserProfile)

    expect(dashboard.studentState).toBe("NEW_USER")
    expect(dashboard.contextHeadline).toBe("Tell us what you're working toward.")
    expect(dashboard.nextAction.type).toBe("COMPLETE_PROFILE")
    expect(dashboard.nextAction.actionLabel).toBe("Choose Career Goal")
    expect(dashboard.todayTasks.length).toBeGreaterThan(0)
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. PERSONA TESTS: BEGINNER
  // ──────────────────────────────────────────────────────────────────────────
  it("handles a BEGINNER with a career goal but no courses started", () => {
    const beginnerProfile: Partial<StudentProfileModel> = {
      user_id: "user-beg",
      career_goal: "Software Engineer",
      target_roles: ["Software Engineer"],
      skills: [],
      active_courses: [],
    }
    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-beg", beginnerProfile)

    expect(dashboard.studentState).toBe("CAREER_PREPARATION")
    expect(dashboard.careerGoal).toBe("Software Engineer")
    expect(dashboard.nextAction.type).toBe("UPDATE_RESUME")
    expect(dashboard.skillGaps.length).toBeGreaterThan(0)
    expect(dashboard.skillGaps[0].skill).toBe("Python")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 6. PERSONA TESTS: ACTIVE LEARNER
  // ──────────────────────────────────────────────────────────────────────────
  it("handles an ACTIVE LEARNER with in-progress course, prioritizing continuation", () => {
    const activeProfile: Partial<StudentProfileModel> = {
      user_id: "user-act",
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer"],
      skills: ["Python", "Math Foundations"],
      active_courses: [
        {
          id: "c-dl",
          title: "Deep Learning Foundations",
          slug: "deep-learning-specialization",
          progress: 45,
          currentLesson: "Backpropagation & Gradient Flow",
          estimatedMinutesRemaining: 14,
        },
      ],
      last_active_at: new Date().toISOString(),
    }
    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-act", activeProfile)

    expect(dashboard.studentState).toBe("LEARNING")
    expect(dashboard.nextAction.type).toBe("CONTINUE_LESSON")
    expect(dashboard.nextAction.title).toContain("Backpropagation")
    expect(dashboard.nextAction.estimatedMinutes).toBe(14)
    expect(dashboard.nextAction.reason).toContain("AI Engineer")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 7. PERSONA TESTS: JOB SEEKER
  // ──────────────────────────────────────────────────────────────────────────
  it("handles a JOB SEEKER with resume and saved opportunities, prioritizing opportunities and deadlines", () => {
    const jobSeekerProfile: Partial<StudentProfileModel> = {
      user_id: "user-job",
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer", "ML Engineer"],
      resume_status: "analyzed",
      resume_filename: "theja-ai-engineer.pdf",
      saved_opportunities: ["opp-google-ai", "opp-amazon-ml"],
      skills: ["Python", "PyTorch", "FastAPI", "Docker"],
      last_active_at: new Date().toISOString(),
    }
    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-job", jobSeekerProfile)

    expect(dashboard.studentState).toBe("JOB_SEARCH")
    // Section order puts opportunities and deadlines first!
    expect(dashboard.sectionOrder[0]).toBe("NEXT_ACTION")
    expect(dashboard.sectionOrder[1]).toBe("UPCOMING_DEADLINES")
    expect(dashboard.sectionOrder[2]).toBe("OPPORTUNITIES")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 8. PERSONA TESTS: INACTIVE & RETURNING USER
  // ──────────────────────────────────────────────────────────────────────────
  it("handles INACTIVE and RETURNING users appropriately with streak recovery actions", () => {
    const twentyDaysAgo = new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
    const inactiveProfile: Partial<StudentProfileModel> = {
      user_id: "user-inact",
      career_goal: "Backend Developer",
      last_active_at: twentyDaysAgo,
      active_courses: [
        {
          id: "c-go",
          title: "Go Distributed Systems",
          slug: "golang",
          progress: 30,
          currentLesson: "Concurrency & Channels",
          estimatedMinutesRemaining: 20,
        },
      ],
    }
    const inactDashboard = PersonalizationEngine.getPersonalizedDashboard("user-inact", inactiveProfile)
    expect(inactDashboard.studentState).toBe("INACTIVE")
    expect(inactDashboard.nextAction.badge).toBe("Streak Recovery")

    // Returning user
    const returningProfile: Partial<StudentProfileModel> = {
      user_id: "user-ret",
      career_goal: "Backend Developer",
      last_active_at: new Date().toISOString(),
      current_streak: 1,
      completed_courses: [
        {
          id: "c-python",
          title: "Python Programming",
          slug: "python",
          completedAt: twentyDaysAgo,
        },
      ],
    }
    const retState = calculateStudentState(returningProfile)
    expect(retState).toBe("RETURNING")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 9. PERSONA TESTS: STUDENT WITH MULTIPLE GOALS
  // ──────────────────────────────────────────────────────────────────────────
  it("handles students with multiple target roles without layout collisions", () => {
    const multiGoalProfile: Partial<StudentProfileModel> = {
      user_id: "user-multi",
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer", "Software Engineer", "Backend Developer"],
      skills: ["Python", "React", "Go"],
      active_courses: [],
    }
    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-multi", multiGoalProfile)

    expect(dashboard.careerGoal).toBe("AI Engineer")
    expect(dashboard.skillGaps.length).toBeGreaterThan(0)
    // Every recommendation has a non-empty why reason
    dashboard.recommendedLearning.forEach((rec) => {
      expect(rec.reason).toBeDefined()
      expect(rec.reason.length).toBeGreaterThan(10)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 10. PERSONA TESTS: STUDENT WITH NO CAREER GOAL (ZERO HALLUCINATION)
  // ──────────────────────────────────────────────────────────────────────────
  it("strictly obeys zero-hallucination safety rule when student has no career goal", () => {
    const uncommittedProfile: Partial<StudentProfileModel> = {
      user_id: "user-nogoal",
      career_goal: "",
      target_roles: [],
      skills: ["Git"],
      active_courses: [],
    }
    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-nogoal", uncommittedProfile)

    // Must show exact safety prompt
    expect(dashboard.contextHeadline).toBe("Tell us what you're working toward.")
    expect(dashboard.careerGoal).toBe("")
    expect(dashboard.currentMilestone).toBeNull()

    // Must NEVER invent career recommendations or opportunities without user's goal
    expect(dashboard.skillGaps).toHaveLength(0)
    expect(dashboard.recommendedLearning).toHaveLength(0)
    expect(dashboard.recommendedProjects).toHaveLength(0)
    expect(dashboard.recommendedOpportunities).toHaveLength(0)

    // Next best action must clearly guide to define a goal
    expect(dashboard.nextAction.type).toBe("COMPLETE_PROFILE")
    expect(dashboard.nextAction.actionLabel).toBe("Choose Career Goal")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 11. PERSONA TESTS: STUDENT WITH NO COURSES
  // ──────────────────────────────────────────────────────────────────────────
  it("provides sensible starter recommendations and milestone for a student with no courses", () => {
    const noCoursesProfile: Partial<StudentProfileModel> = {
      user_id: "user-nocourses",
      career_goal: "Frontend Developer",
      target_roles: ["Frontend Developer"],
      skills: [],
      active_courses: [],
      completed_courses: [],
    }
    const dashboard = PersonalizationEngine.getPersonalizedDashboard("user-nocourses", noCoursesProfile)

    expect(dashboard.careerGoal).toBe("Frontend Developer")
    expect(dashboard.currentMilestone).not.toBeNull()
    expect(dashboard.currentMilestone?.title).toBe("JavaScript Foundations")
    expect(dashboard.currentMilestone?.completedItems).toBe(0)

    // Identifies beginner skill gap (JavaScript)
    expect(dashboard.skillGaps.length).toBeGreaterThan(0)
    expect(dashboard.skillGaps[0].skill).toBe("JavaScript")

    // Project recommendation is frontend specific
    expect(dashboard.recommendedProjects[0].title).toContain("Collaborative Canvas")
    expect(dashboard.recommendedProjects[0].skillImpact).toContain("React")
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 12. USER CONTROL OPERATIONS
  // ──────────────────────────────────────────────────────────────────────────
  it("empowers student with full user control over career goals, recommendations, weekly goals, and roadmap state", () => {
    let student: StudentProfileModel = {
      id: "prof-1",
      user_id: "user-control-test",
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer"],
      target_companies: [],
      target_industries: [],
      target_locations: ["Remote"],
      remote_preference: "remote",
      experience_level: "entry-level",
      learning_goals: ["Master RAG"],
      weekly_learning_hours: 8,
      preferred_learning_style: "project-based",
      skills: ["Python"],
      skill_evidence: {},
      interests: ["Artificial Intelligence"],
      current_roadmap: "ai-engineer",
      current_milestone: {
        title: "Python Foundations",
        completedItems: 1,
        totalItems: 9,
        nextItem: "Math Foundations",
      },
      active_courses: [],
      completed_courses: [],
      practice_history: [],
      project_history: [],
      resume_status: "none",
      github_status: "disconnected",
      portfolio_status: "empty",
      applications: [],
      saved_opportunities: [],
      last_active_at: new Date().toISOString(),
      current_streak: 3,
      weekly_goal: {
        targetMinutes: 480,
        completedMinutes: 120,
        targetTasks: 5,
        completedTasks: 1,
      },
      weekly_progress: 25,
      roadmap_status: "active",
      dismissed_recommendations: [],
      saved_recommendations: [],
      irrelevant_recommendations: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    // 1. Change Career Goal
    student = StudentUserControls.changeCareerGoal(student, "Backend Developer", ["Backend Developer", "Systems Engineer"])
    expect(student.career_goal).toBe("Backend Developer")
    expect(student.target_roles).toContain("Systems Engineer")
    expect(student.current_roadmap).toBe("backend-developer")

    // 2. Dismiss Recommendation
    student = StudentUserControls.dismissRecommendation(student, "rec-proj-gateway")
    expect(student.dismissed_recommendations).toContain("rec-proj-gateway")

    // Verify dismissed recommendation does NOT appear in dashboard output
    const dashAfterDismiss = PersonalizationEngine.getPersonalizedDashboard(student.user_id, student)
    const hasDismissed = dashAfterDismiss.recommendedProjects.some((r) => r.id === "rec-proj-gateway")
    expect(hasDismissed).toBe(false)

    // 3. Save Recommendation
    student = StudentUserControls.saveRecommendation(student, "rec-practice-dsa")
    expect(student.saved_recommendations).toContain("rec-practice-dsa")
    const dashAfterSave = PersonalizationEngine.getPersonalizedDashboard(student.user_id, student)
    const savedRec = dashAfterSave.recommendedPractice.find((r) => r.id === "rec-practice-dsa")
    expect(savedRec?.isSaved).toBe(true)

    // 4. Mark Recommendation Irrelevant
    student = StudentUserControls.markRecommendationIrrelevant(student, "rec-skill-sql")
    expect(student.irrelevant_recommendations).toContain("rec-skill-sql")
    expect(student.dismissed_recommendations).toContain("rec-skill-sql")

    // 5. Change Weekly Goal
    student = StudentUserControls.changeWeeklyGoal(student, { targetMinutes: 600, targetTasks: 8 })
    expect(student.weekly_goal.targetMinutes).toBe(600)
    expect(student.weekly_goal.targetTasks).toBe(8)
    expect(student.weekly_learning_hours).toBe(10)
    expect(student.weekly_progress).toBe(20) // 120 / 600 = 20%

    // 6. Change Learning Time
    student = StudentUserControls.changeLearningTime(student, 15)
    expect(student.weekly_learning_hours).toBe(15)
    expect(student.weekly_goal.targetMinutes).toBe(900)

    // 7. Pause Roadmap
    student = StudentUserControls.pauseRoadmap(student)
    expect(student.roadmap_status).toBe("paused")
    const pausedDashboard = PersonalizationEngine.getPersonalizedDashboard(student.user_id, student)
    expect(pausedDashboard.contextHeadline).toContain("[Paused]")
    expect(pausedDashboard.nextAction.badge).toBe("Roadmap Paused")

    // 8. Resume Roadmap
    student = StudentUserControls.resumeRoadmap(student)
    expect(student.roadmap_status).toBe("active")

    // 9. Choose Another Roadmap
    student = StudentUserControls.chooseAnotherRoadmap(student, "devops-engineer", "DevOps Engineer")
    expect(student.current_roadmap).toBe("devops-engineer")
    expect(student.career_goal).toBe("DevOps Engineer")
    expect(student.current_milestone.nextItem).toBe("Linux")
  })
})

