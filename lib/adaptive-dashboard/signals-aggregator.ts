/**
 * ASCI ACADEMY — PHASE 8: Signals Aggregator
 *
 * Ingests 11 legitimate learning signals without over-tracking:
 * 1. course progress
 * 2. lesson completion
 * 3. practice completion
 * 4. project activity
 * 5. saved opportunities
 * 6. dismissed recommendations
 * 7. applications
 * 8. career goal
 * 9. time availability
 * 10. login frequency
 * 11. deadline proximity
 *
 * Strict Rule: "Do not over-track."
 * Captures only intentional educational milestones, not vanity surveillance.
 */

import type {
  StudentInteractionSignals,
  CourseProgressSignal,
  LessonCompletionSignal,
  PracticeCompletionSignal,
  ProjectActivitySignal,
  SavedOpportunitySignal,
  DismissedRecommendationSignal,
  ApplicationSignal,
  DeadlineProximitySignal,
  LoginFrequencySignal,
} from "./types"

export class SignalsAggregator {
  /**
   * Aggregates live student signals from local stores and inputs.
   */
  public static aggregateSignals(
    options: {
      userId?: string
      careerGoal?: string
      timeAvailabilityHours?: number
      customLessonCompletions?: LessonCompletionSignal[]
      customPracticeCompletions?: PracticeCompletionSignal[]
      customProjectActivities?: ProjectActivitySignal[]
      customCourseProgress?: CourseProgressSignal[]
      customApplications?: ApplicationSignal[]
      customSavedOpportunities?: SavedOpportunitySignal[]
      customDismissals?: DismissedRecommendationSignal[]
      customDeadlines?: DeadlineProximitySignal[]
      customLoginFrequency?: LoginFrequencySignal
    } = {}
  ): StudentInteractionSignals {
    // 1. Career Goal
    let careerGoal = options.careerGoal || ""
    if (!careerGoal && typeof window !== "undefined") {
      try {
        const rawPref = localStorage.getItem("asci_career_profile_v2")
        if (rawPref) {
          const parsed = JSON.parse(rawPref)
          careerGoal = parsed.targetRoles?.[0] || ""
        }
      } catch {}
    }
    if (!careerGoal) {
      careerGoal = "AI Engineer"
    }

    // 2. Lesson Completions (Recency source)
    const lessonCompletions: LessonCompletionSignal[] =
      options.customLessonCompletions || this.readStoredLessonCompletions()

    // 3. Practice Completions (Habit source)
    const practiceCompletions: PracticeCompletionSignal[] =
      options.customPracticeCompletions || this.readStoredPracticeCompletions()

    // 4. Project Activities
    const projectActivities: ProjectActivitySignal[] =
      options.customProjectActivities || this.readStoredProjectActivities()

    // 5. Course Progress
    const courseProgress: CourseProgressSignal[] =
      options.customCourseProgress || this.readStoredCourseProgress()

    // 6. Applications
    const applications: ApplicationSignal[] =
      options.customApplications || this.readStoredApplications()

    // 7. Saved Opportunities
    const savedOpportunities: SavedOpportunitySignal[] =
      options.customSavedOpportunities || this.readStoredSavedOpportunities()

    // 8. Dismissed Recommendations
    const dismissedRecommendations: DismissedRecommendationSignal[] =
      options.customDismissals || this.readStoredDismissals()

    // 9. Time Availability
    const timeAvailabilityHours = options.timeAvailabilityHours ?? 10

    // 10. Login Frequency & Streak
    const loginFrequency: LoginFrequencySignal =
      options.customLoginFrequency || this.readStoredLoginFrequency()

    // 11. Deadline Proximity
    const deadlineProximity: DeadlineProximitySignal[] =
      options.customDeadlines || this.readStoredDeadlines()

    return {
      courseProgress,
      lessonCompletions,
      practiceCompletions,
      projectActivities,
      savedOpportunities,
      dismissedRecommendations,
      applications,
      careerGoal,
      timeAvailabilityHours,
      loginFrequency,
      deadlineProximity,
    }
  }

  /**
   * Identifies the most recent learning milestone completed within `maxAgeHours`.
   */
  public static getMostRecentCompletion(
    signals: StudentInteractionSignals,
    maxAgeHours = 48
  ): { topic: string; title: string; completedAt: string; hoursAgo: number } | null {
    const now = Date.now()
    const candidates: Array<{ topic: string; title: string; completedAt: string; hoursAgo: number }> = []

    for (const lesson of signals.lessonCompletions) {
      const time = new Date(lesson.completedAt).getTime()
      if (!isNaN(time)) {
        const hoursAgo = (now - time) / (1000 * 60 * 60)
        if (hoursAgo <= maxAgeHours) {
          candidates.push({
            topic: lesson.topic,
            title: lesson.lessonTitle,
            completedAt: lesson.completedAt,
            hoursAgo,
          })
        }
      }
    }

    candidates.sort((a, b) => a.hoursAgo - b.hoursAgo)
    return candidates[0] || null
  }

  /**
   * Determines if the student exhibits an active coding practice habit (>= 2 problems recently).
   */
  public static hasPracticeMomentum(
    signals: StudentInteractionSignals,
    lookbackDays = 7
  ): boolean {
    const now = Date.now()
    const cutoffMs = now - lookbackDays * 24 * 60 * 60 * 1000

    const recentPractice = signals.practiceCompletions.filter((p) => {
      const time = new Date(p.completedAt).getTime()
      return !isNaN(time) && time >= cutoffMs
    })

    return recentPractice.length >= 2
  }

  /**
   * Returns urgent unexpired deadlines (<= 72 hours remaining).
   */
  public static getUrgentDeadlines(signals: StudentInteractionSignals): DeadlineProximitySignal[] {
    return signals.deadlineProximity.filter(
      (d) => !d.isExpired && d.hoursRemaining <= 72 && d.hoursRemaining > 0
    )
  }

  /**
   * Returns completely expired deadlines that must be removed.
   */
  public static getExpiredDeadlines(signals: StudentInteractionSignals): DeadlineProximitySignal[] {
    return signals.deadlineProximity.filter((d) => d.isExpired || d.hoursRemaining <= 0)
  }

  /**
   * Checks if an item has been repeatedly ignored or dismissed (count >= 2).
   */
  public static isRecommendationIgnored(
    signals: StudentInteractionSignals,
    itemId: string
  ): boolean {
    const match = signals.dismissedRecommendations.find((d) => d.id === itemId)
    return Boolean(match && match.dismissedCount >= 2)
  }

  // ──────────────────────────────────────────────────────────────────────────
  // INTERNAL STORE HYDRATION (Safely reads local client state with zero bloat)
  // ──────────────────────────────────────────────────────────────────────────
  private static readStoredLessonCompletions(): LessonCompletionSignal[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem("asci_completed_lessons_v1")
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  private static readStoredPracticeCompletions(): PracticeCompletionSignal[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem("asci_practice_history_v1")
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  private static readStoredProjectActivities(): ProjectActivitySignal[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem("asci_project_activities_v1")
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  private static readStoredCourseProgress(): CourseProgressSignal[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem("asci_course_progress_v1")
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  private static readStoredApplications(): ApplicationSignal[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem("asci_applications_v1")
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  private static readStoredSavedOpportunities(): SavedOpportunitySignal[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem("asci_saved_opportunities_v1")
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  private static readStoredDismissals(): DismissedRecommendationSignal[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem("asci_dismissed_recommendations_v1")
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  private static readStoredLoginFrequency(): LoginFrequencySignal {
    if (typeof window === "undefined") {
      return { streakDays: 3, totalVisits: 8, lastLoginAt: new Date().toISOString(), daysSinceLastActive: 0 }
    }
    try {
      const raw = localStorage.getItem("asci_login_frequency_v1")
      return raw
        ? JSON.parse(raw)
        : { streakDays: 3, totalVisits: 8, lastLoginAt: new Date().toISOString(), daysSinceLastActive: 0 }
    } catch {
      return { streakDays: 3, totalVisits: 8, lastLoginAt: new Date().toISOString(), daysSinceLastActive: 0 }
    }
  }

  private static readStoredDeadlines(): DeadlineProximitySignal[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem("asci_deadlines_v1")
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }
}
