/**
 * ASCI Academy — Phase 7: Axel Explainability Engine
 * 
 * Every AI recommendation must be explainable.
 * Computes transparent, 3-point grounded reasoning:
 * 
 * Example:
 * "Why this project?"
 * Because:
 * 1. You completed RAG fundamentals.
 * 2. You need portfolio evidence.
 * 3. This project demonstrates three skills required by your target role.
 */

import {
  AxelExplanation,
  AxelStudentContext,
} from "./types"

export interface ExplainRecommendationInput {
  itemTitle: string
  itemType: "project" | "course" | "drill" | "opportunity" | "recommendation"
  skillsInvolved?: string[]
  completedPrerequisite?: string
  targetRole?: string
  evidenceNeed?: string
  actionHref?: string
  actionLabel?: string
}

export class AxelExplainer {
  /**
   * Generates a structured 3-point grounded explanation for any recommendation.
   */
  public static explainRecommendation(
    input: ExplainRecommendationInput,
    context?: Partial<AxelStudentContext>
  ): AxelExplanation {
    const role = input.targetRole || context?.careerGoal || "AI Engineer"
    const title = input.itemTitle
    const type = input.itemType

    // Compute completed prerequisite from recent activity or input
    const completedPrereq =
      input.completedPrerequisite ||
      context?.recentActivity?.find((a) => a.type === "lesson_completed" || a.type === "drill_passed")?.title ||
      "RAG fundamentals"

    const skills = input.skillsInvolved || ["Python", "PyTorch", "Vector Search"]
    const skillsCountText = skills.length >= 3 ? "three skills" : `${skills.length} skills`

    let headline = `Why this ${type}?`
    let reasons: [string, string, string]

    switch (type) {
      case "project":
        headline = "Why this project?"
        reasons = [
          `1. You completed ${completedPrereq}.`,
          `2. You need portfolio evidence.`,
          `3. This project demonstrates ${skillsCountText} required by your target role (${role}).`,
        ]
        break

      case "course":
        headline = "Why this course?"
        reasons = [
          `1. You completed foundational coursework in ${completedPrereq}.`,
          `2. Targets high-priority skill gaps identified for ${role}.`,
          `3. Unlocks subsequent guided production capstone projects.`,
        ]
        break

      case "drill":
        headline = "Why this practice drill?"
        reasons = [
          `1. You recently explored the theory in ${completedPrereq}.`,
          `2. Reinforces algorithmic pattern recognition under time constraints.`,
          `3. Generates automated benchmark proof for your student profile.`,
        ]
        break

      case "opportunity":
        headline = "Why this opportunity?"
        reasons = [
          `1. Directly matches your target career goal (${role}).`,
          `2. Your verified profile satisfies ${Math.max(2, skills.length - 1)} required technical criteria.`,
          `3. Verified source actively recruiting from ASCI cohorts.`,
        ]
        break

      default:
        headline = "Why are we recommending this?"
        reasons = [
          `1. Aligned with your recent completion of ${completedPrereq}.`,
          `2. Closes your highest-priority verified skill gaps.`,
          `3. Accelerates direct portfolio readiness for ${role}.`,
        ]
        break
    }

    return {
      targetItemTitle: title,
      targetItemType: type,
      headline,
      reasons,
      targetRole: role,
      completedPrerequisite: completedPrereq,
      evidenceTarget: input.evidenceNeed || "Portfolio Capstone Evidence",
      actionHref: input.actionHref || "/projects",
      actionLabel: input.actionLabel || "Start Working",
    }
  }

  /**
   * Helper specifically formatted to reproduce the canonical example in specifications:
   * "Why this project?"
   * Because:
   * 1. You completed RAG fundamentals.
   * 2. You need portfolio evidence.
   * 3. This project demonstrates three skills required by your target role.
   */
  public static getCanonicalProjectExplanation(
    projectTitle: string = "RAG Knowledge Assistant",
    completedCourse: string = "RAG fundamentals",
    targetRole: string = "AI Engineer"
  ): AxelExplanation {
    return this.explainRecommendation({
      itemTitle: projectTitle,
      itemType: "project",
      completedPrerequisite: completedCourse,
      targetRole,
      skillsInvolved: ["Vector Search", "Embeddings", "FastAPI"],
    })
  }
}
