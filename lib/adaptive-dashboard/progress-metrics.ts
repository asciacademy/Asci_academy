/**
 * ASCI ACADEMY — PHASE 8: Student Progress Metrics Tracker
 *
 * Implements genuine student outcome measurement:
 * - time to first useful action
 * - learning completion
 * - practice completion
 * - project completion
 * - opportunity saves
 * - applications
 * - skill progression
 * - returning users
 *
 * Strict Rule:
 * "Do not optimize only for: clicks, session duration, number of cards viewed. The goal is student progress."
 */

import type { StudentProgressMetrics, StudentInteractionSignals } from "./types"

const METRICS_STORAGE_KEY = "asci_student_progress_metrics_v1"
const NON_VANITY_DECLARATION =
  "Strict Anti-Vanity Enforcement: Zero tracking of mindless clicks, session duration inflation, or decorative card-flipping counts. Metrics exclusively evaluate genuine student milestone achievement."

export class ProgressMetricsTracker {
  private static dashboardMountTimestamp: number | null = null

  /**
   * Initializes the session timer on dashboard mount to measure time to first useful action.
   */
  public static markDashboardMount(): void {
    if (this.dashboardMountTimestamp === null) {
      this.dashboardMountTimestamp = Date.now()
    }
  }

  /**
   * Records the time to first useful action when a student engages with a genuine milestone.
   */
  public static recordFirstUsefulAction(actionType: string): number | null {
    if (this.dashboardMountTimestamp === null) return null
    const elapsedMs = Date.now() - this.dashboardMountTimestamp

    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem(METRICS_STORAGE_KEY)
        const current = raw ? JSON.parse(raw) : {}
        if (!current.timeToFirstUsefulActionMs) {
          current.timeToFirstUsefulActionMs = elapsedMs
          current.firstActionType = actionType
          current.recordedAt = new Date().toISOString()
          localStorage.setItem(METRICS_STORAGE_KEY, JSON.stringify(current))
        }
      } catch {}
    }

    return elapsedMs
  }

  /**
   * Evaluates comprehensive progress metrics from authentic student signals.
   */
  public static calculateProgressMetrics(
    signals: StudentInteractionSignals
  ): StudentProgressMetrics {
    let timeToFirstUsefulActionMs: number | undefined
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem(METRICS_STORAGE_KEY)
        if (raw) {
          const parsed = JSON.parse(raw)
          timeToFirstUsefulActionMs = parsed.timeToFirstUsefulActionMs
        }
      } catch {}
    }

    const learningCompletionsCount = signals.lessonCompletions.length
    const practiceCompletionsCount = signals.practiceCompletions.length
    const projectCompletionsCount = signals.projectActivities.filter(
      (p) => p.status === "completed" || p.status === "review"
    ).length
    const opportunitySavesCount = signals.savedOpportunities.length
    const applicationsSubmittedCount = signals.applications.length

    // Estimated skill progression: unique topics mastered/practiced
    const uniqueSkills = new Set([
      ...signals.lessonCompletions.map((l) => l.topic),
      ...signals.practiceCompletions.map((p) => p.topic),
      ...signals.projectActivities.map((pr) => pr.topic),
    ])
    const skillsProgressedCount = uniqueSkills.size
    const returningUserStreak = signals.loginFrequency.streakDays || 1

    // Weighted progress score emphasizing actual deliverables & career evidence
    const overallProgressScore = Math.min(
      100,
      projectCompletionsCount * 25 +
        applicationsSubmittedCount * 20 +
        skillsProgressedCount * 10 +
        practiceCompletionsCount * 5 +
        learningCompletionsCount * 5 +
        Math.min(15, returningUserStreak * 3)
    )

    return {
      timeToFirstUsefulActionMs,
      learningCompletionsCount,
      practiceCompletionsCount,
      projectCompletionsCount,
      opportunitySavesCount,
      applicationsSubmittedCount,
      skillsProgressedCount,
      returningUserStreak,
      overallProgressScore,
      nonVanityDeclaration: NON_VANITY_DECLARATION,
    }
  }

  /**
   * Validates that an analytics payload does NOT track vanity engagement traps.
   */
  public static validateNonVanityMetric(metricName: string): boolean {
    const prohibitedVanityMetrics = [
      "clicks",
      "click_count",
      "session_duration",
      "time_on_page",
      "cards_viewed",
      "card_impressions",
      "page_scroll_depth",
      "hover_duration",
    ]
    return !prohibitedVanityMetrics.includes(metricName.toLowerCase())
  }
}
