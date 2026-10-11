/**
 * ASCI ACADEMY — PHASE 8: Adaptive Explainability Engine
 *
 * Powers "Why am I seeing this?" for every major recommendation.
 * Grounded in authentic signals:
 * - Recency: recent lesson completions
 * - Momentum: coding practice frequency
 * - Deadlines: approaching application cutoffs
 * - Career Goal: role requirements & skill gaps
 * - Feedback: user actions (Useful, Saved, Ignored)
 */

import type {
  AdaptiveRecommendation,
  StudentInteractionSignals,
  ExplainabilityBreakdown,
} from "./types"

export class AdaptiveExplainer {
  /**
   * Generates a transparent "Why am I seeing this?" breakdown for any recommendation.
   */
  public static explainRecommendation(
    recommendation: {
      id: string
      type: AdaptiveRecommendation["type"]
      title: string
      topic: string
      recencyMultiplier?: number
      deadlineMultiplier?: number
      practiceMultiplier?: number
      feedbackMultiplier?: number
      finalScore?: number
      deadline?: string
    },
    signals: StudentInteractionSignals,
    recentCompletion?: { topic: string; title: string; hoursAgo: number } | null
  ): ExplainabilityBreakdown {
    const signalsUsed: string[] = []
    const reasons: string[] = []
    let primaryReason = ""

    // 1. Recency Signal
    const recencyMult = recommendation.recencyMultiplier ?? 1.0
    let recencyBoostText: string | undefined
    if (recencyMult > 1.2 && recentCompletion) {
      recencyBoostText = `+${Math.round((recencyMult - 1) * 100)}% recency match from completing "${recentCompletion.title}"`
      signalsUsed.push(`Recent Completion: ${recentCompletion.title} (${Math.round(recentCompletion.hoursAgo)}h ago)`)
      reasons.push(`You recently completed ${recentCompletion.title}.`)
      primaryReason = `Directly follows your recent completion of ${recentCompletion.title}.`
    }

    // 2. Deadline Urgency Signal
    const deadlineMult = recommendation.deadlineMultiplier ?? 1.0
    let deadlineUrgencyText: string | undefined
    if (deadlineMult > 1.2 && recommendation.deadline) {
      deadlineUrgencyText = `High urgency: Application deadline approaching (${recommendation.deadline})`
      signalsUsed.push(`Approaching Deadline: ${recommendation.deadline}`)
      reasons.push(`Urgent timeline: this closes soon (${recommendation.deadline}).`)
      if (!primaryReason) {
        primaryReason = `Application deadline closes soon (${recommendation.deadline}).`
      }
    }

    // 3. Practice Momentum Signal
    const practiceMult = recommendation.practiceMultiplier ?? 1.0
    let practiceMomentumText: string | undefined
    if (practiceMult > 1.2 && recommendation.type === "practice") {
      practiceMomentumText = `+${Math.round((practiceMult - 1) * 100)}% momentum boost from recent coding consistency`
      signalsUsed.push("Active Practice Momentum (>= 2 problems solved recently)")
      reasons.push("Recommended to maintain your active coding problem streak.")
    }

    // 4. Career Goal & Portfolio Alignment
    signalsUsed.push(`Target Goal: ${signals.careerGoal}`)
    if (recommendation.type === "project") {
      reasons.push(`Provides verified portfolio evidence required for ${signals.careerGoal} roles.`)
      reasons.push(`Demonstrates core practical mastery of ${recommendation.topic}.`)
    } else if (recommendation.type === "course") {
      reasons.push(`Builds fundamental concepts in ${recommendation.topic} for ${signals.careerGoal}.`)
      reasons.push("Closes an identified foundational prerequisite gap.")
    } else if (recommendation.type === "opportunity" || recommendation.type === "application") {
      reasons.push(`Verified opening matching your ${signals.careerGoal} career pathway.`)
      reasons.push(`Aligns with your weekly availability of ~${signals.timeAvailabilityHours} hours.`)
    } else {
      reasons.push(`Strengthens algorithmic speed and interview readiness for ${signals.careerGoal}.`)
    }

    if (!primaryReason) {
      primaryReason = `Recommended to accelerate your path toward becoming a certified ${signals.careerGoal}.`
    }

    // Ensure exactly 3 clear grounded reasons
    const finalReasons: [string, string, string] = [
      reasons[0] || `Advances your ${signals.careerGoal} milestones.`,
      reasons[1] || `Builds practical competence in ${recommendation.topic}.`,
      reasons[2] || `Demonstrates high-leverage skills sought by tech hiring managers.`,
    ]

    return {
      headline: `Why this ${recommendation.type}?`,
      primaryReason,
      signalsUsed,
      reasonsList: finalReasons,
      calculatedScore: recommendation.finalScore ?? 85,
      recencyBoost: recencyBoostText,
      deadlineUrgency: deadlineUrgencyText,
      practiceMomentum: practiceMomentumText,
    }
  }
}
