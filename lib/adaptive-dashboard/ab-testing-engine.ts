/**
 * ASCI ACADEMY — PHASE 8: A/B Testing & Experimentation Engine
 *
 * Implements rigorous, safe experimentation infrastructure for:
 * 1. CTA wording
 * 2. section ordering
 * 3. recommendation count
 * 4. layout density
 * 5. onboarding flow
 *
 * Strict Guardrail: "Do not A/B test essential navigation randomly."
 * Essential navigation (Dashboard, Courses, Practice, Projects, Career) is FROZEN.
 */

import type {
  ABExperimentId,
  ABExperimentDefinition,
  ABExperimentVariant,
} from "./types"

export const ACTIVE_EXPERIMENTS: Record<ABExperimentId, ABExperimentDefinition> = {
  cta_wording: {
    id: "cta_wording",
    name: "CTA Wording: Action vs Outcome",
    hypothesis:
      "Outcome-focused CTAs (e.g. 'Build Portfolio Evidence') increase project engagement compared to generic action verbs.",
    targetMetric: "project_completion",
    isNavigation: false,
    variants: [
      {
        id: "action_oriented",
        label: "Action Oriented",
        config: {
          projectCta: "Start Project",
          practiceCta: "Solve Problem",
          courseCta: "Continue Lesson",
        },
      },
      {
        id: "outcome_oriented",
        label: "Outcome Oriented",
        config: {
          projectCta: "Build Portfolio Evidence",
          practiceCta: "Prove Interview Readiness",
          courseCta: "Advance Role Milestone",
        },
      },
    ],
  },

  section_ordering: {
    id: "section_ordering",
    name: "Dashboard Section Ordering",
    hypothesis:
      "Surfacing urgent deadlines ahead of general next actions increases on-time application submissions without harming daily learning.",
    targetMetric: "applications_submitted",
    isNavigation: false,
    variants: [
      {
        id: "next_action_first",
        label: "Next Action First (Editorial Baseline)",
        config: {
          order: [
            "NEXT_ACTION",
            "UPCOMING_DEADLINES",
            "TODAY",
            "CURRENT_MILESTONE",
            "RECOMMENDED_FOR_YOU",
            "SKILL_GAPS",
            "OPPORTUNITIES",
            "WEEKLY_PROGRESS",
          ],
        },
      },
      {
        id: "deadlines_first",
        label: "Urgent Deadlines First",
        config: {
          order: [
            "UPCOMING_DEADLINES",
            "NEXT_ACTION",
            "TODAY",
            "RECOMMENDED_FOR_YOU",
            "CURRENT_MILESTONE",
            "SKILL_GAPS",
            "OPPORTUNITIES",
            "WEEKLY_PROGRESS",
          ],
        },
      },
      {
        id: "practice_first",
        label: "Practice Momentum First",
        config: {
          order: [
            "NEXT_ACTION",
            "TODAY",
            "RECOMMENDED_FOR_YOU",
            "CURRENT_MILESTONE",
            "UPCOMING_DEADLINES",
            "SKILL_GAPS",
            "OPPORTUNITIES",
            "WEEKLY_PROGRESS",
          ],
        },
      },
    ],
  },

  recommendation_count: {
    id: "recommendation_count",
    name: "Recommendation Count Density",
    hypothesis:
      "Displaying a single high-confidence recommendation minimizes decision fatigue and decreases time to first useful action.",
    targetMetric: "time_to_first_useful_action",
    isNavigation: false,
    variants: [
      {
        id: "curated_three",
        label: "Curated Trio (Project, Drill, Opportunity)",
        config: { maxRecommendations: 3 },
      },
      {
        id: "single_focus",
        label: "Singular High-Confidence Recommendation",
        config: { maxRecommendations: 1 },
      },
    ],
  },

  layout_density: {
    id: "layout_density",
    name: "Layout Density: Editorial Spacious vs Compact Technical",
    hypothesis:
      "Editorial spacious layouts improve daily focus for active students, whereas compact technical suits returning multi-taskers.",
    targetMetric: "returning_user_streak",
    isNavigation: false,
    variants: [
      {
        id: "editorial_spacious",
        label: "Editorial Spacious",
        config: { containerPadding: "py-6 sm:py-8", sectionGap: "space-y-8 sm:space-y-10" },
      },
      {
        id: "compact_technical",
        label: "Compact Technical",
        config: { containerPadding: "py-3 sm:py-4", sectionGap: "space-y-5 sm:space-y-6" },
      },
    ],
  },

  onboarding_flow: {
    id: "onboarding_flow",
    name: "Onboarding Flow Depth",
    hypothesis:
      "Fast 2-step role selection accelerates time-to-first-lesson without compromising recommendation accuracy.",
    targetMetric: "onboarding_completion",
    isNavigation: false,
    variants: [
      {
        id: "quick_goal_picker",
        label: "Quick Goal Picker (2 Steps)",
        config: { stepsCount: 2, skipDiagnostics: true },
      },
      {
        id: "deep_diagnostic",
        label: "Comprehensive Skill Diagnostic (5 Steps)",
        config: { stepsCount: 5, skipDiagnostics: false },
      },
    ],
  },
}

export class ABTestingEngine {
  /**
   * Deterministically resolves an experiment variant for a given user or visitor ID.
   * Ensures zero visual flicker across page reloads.
   */
  public static getVariant(
    experimentId: ABExperimentId,
    userId: string = "anonymous-student"
  ): ABExperimentVariant {
    const experiment = ACTIVE_EXPERIMENTS[experimentId]
    if (!experiment) {
      throw new Error(`Unknown experiment: ${experimentId}`)
    }

    // Safety check against navigation tampering
    this.assertSafeExperimentation(experiment)

    // Check for explicit local override (useful for developer QA & manual audit)
    if (typeof window !== "undefined") {
      try {
        const override = localStorage.getItem(`asci_ab_override_${experimentId}`)
        if (override) {
          const matched = experiment.variants.find((v) => v.id === override)
          if (matched) return matched
        }
      } catch {}
    }

    // Deterministic hash of userId + experimentId
    const hash = this.hashString(`${userId}:${experimentId}`)
    const variantIndex = Math.abs(hash) % experiment.variants.length
    return experiment.variants[variantIndex] || experiment.variants[0]
  }

  /**
   * Sets manual variant override for testing/auditing.
   */
  public static setVariantOverride(experimentId: ABExperimentId, variantId: string | null): void {
    if (typeof window === "undefined") return
    try {
      if (variantId === null) {
        localStorage.removeItem(`asci_ab_override_${experimentId}`)
      } else {
        localStorage.setItem(`asci_ab_override_${experimentId}`, variantId)
      }
      if (typeof CustomEvent !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("asci-ab-variant-updated", { detail: { experimentId, variantId } })
        )
      }
    } catch {}
  }

  /**
   * Enforces the hard rule: "Do not A/B test essential navigation randomly."
   */
  public static assertSafeExperimentation(experiment: ABExperimentDefinition): void {
    if ((experiment as any).isNavigation === true || experiment.id.toString().includes("navigation")) {
      throw new Error(
        "CRITICAL ERROR: A/B testing essential navigation is strictly prohibited by ASCI Academy architecture guidelines."
      )
    }
  }

  /**
   * Simple deterministic FNV-1a 32-bit hash.
   */
  private static hashString(str: string): number {
    let hash = 2166136261
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i)
      hash = Math.imul(hash, 16777619)
    }
    return hash
  }
}
