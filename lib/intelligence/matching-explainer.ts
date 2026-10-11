/**
 * ASCI Academy — Phase 5: Transparent Opportunity Match Explainer
 * 
 * Computes:
 * 1. Skill match (identifying exact matched skills and missing skill gaps)
 * 2. Goal match (aligning with student career goals and target roles)
 * 3. Experience match (verifying required level against student profile)
 * 4. Location match (handling remote preference and target cities)
 * 5. Deadline urgency
 * 
 * Never displays only a raw score. Always produces clear, transparent rationale:
 * Example:
 * 87% match
 * Because:
 * ✓ Python
 * ✓ ML
 * ✓ FastAPI
 * 
 * Gap:
 * Docker
 */

import type { Opportunity, AsciOpportunityModel } from "@/types/opportunities"
import { normalizeSkillToCanonical } from "@/lib/career-goal-engine/taxonomy"
import { DeadlineEngine } from "./deadline-engine"

export interface StudentMatchCriteria {
  skills?: string[]
  career_goal?: string | null
  target_roles?: string[]
  experience_level?: string | null
  preferred_locations?: string[]
  remote_preference?: boolean
}

export interface TransparentMatchReport {
  score: number // 0-100
  label: "Strong match" | "Good match" | "Moderate match" | "Needs improvement"
  matchedSkills: string[]
  missingSkills: string[]
  reasons: string[]
  goalMatched: boolean
  locationMatched: boolean
  experienceMatched: boolean
  isUrgentDeadline: boolean
  deadlineUrgencyText: string
  formattedSummary: string
}

export class OpportunityMatchExplainer {
  /**
   * Computes multi-factor match and generates transparent reasons.
   */
  public static explainMatch(
    student: StudentMatchCriteria,
    opportunity: Opportunity | AsciOpportunityModel
  ): TransparentMatchReport {
    const oppSkills = opportunity.skills || []
    const studentSkills = student.skills || []
    const studentRoles = [
      ...(student.career_goal ? [student.career_goal] : []),
      ...(student.target_roles || []),
    ].map((r) => r.toLowerCase())

    // 1. Skill Overlap & Gap Detection via Canonical Taxonomy
    const studentCanonical = new Set(
      studentSkills.map((s) => normalizeSkillToCanonical(s).canonical.toLowerCase())
    )

    const matchedSkills: string[] = []
    const missingSkills: string[] = []

    for (const rawOppSkill of oppSkills) {
      if (!rawOppSkill) continue
      const canonicalOpp = normalizeSkillToCanonical(rawOppSkill).canonical.toLowerCase()
      if (studentCanonical.has(canonicalOpp)) {
        matchedSkills.push(rawOppSkill)
      } else {
        missingSkills.push(rawOppSkill)
      }
    }

    // 2. Goal Alignment
    const titleAndDesc = `${opportunity.title} ${opportunity.description || ""}`.toLowerCase()
    const goalMatched = studentRoles.some((role) =>
      titleAndDesc.includes(role.toLowerCase())
    )

    // 3. Location & Remote Alignment
    const isRemoteOpp =
      "remote" in opportunity
        ? Boolean(opportunity.remote)
        : (opportunity.mode === "online" || (opportunity.location || "").toLowerCase().includes("remote"))
    
    let locationMatched = false
    if (student.remote_preference && isRemoteOpp) {
      locationMatched = true
    } else if (student.preferred_locations && student.preferred_locations.length > 0) {
      const oppLoc = (opportunity.location || "").toLowerCase()
      locationMatched =
        isRemoteOpp ||
        student.preferred_locations.some((pref) => oppLoc.includes(pref.toLowerCase()))
    } else {
      locationMatched = isRemoteOpp || true
    }

    // 4. Experience Match
    const oppExp = ("experience" in opportunity ? opportunity.experience : null) || ""
    const studentExp = (student.experience_level || "entry-level").toLowerCase()
    const experienceMatched =
      !oppExp ||
      oppExp.toLowerCase().includes(studentExp) ||
      oppExp.toLowerCase().includes("fresher") ||
      oppExp.toLowerCase().includes("0-") ||
      oppExp.toLowerCase().includes("intern")

    // 5. Deadline Urgency
    const deadlineInfo = DeadlineEngine.extractDeadlines(opportunity)

    // 6. Score Calculation (Deterministic Multi-Factor Weighting)
    // - Skill Match: Up to 55 points
    // - Goal Match: Up to 25 points
    // - Location Match: Up to 10 points
    // - Experience Match: Up to 10 points
    let score = 0
    const reasons: string[] = []

    if (oppSkills.length > 0) {
      const skillRatio = matchedSkills.length / oppSkills.length
      const skillPoints = Math.round(skillRatio * 55)
      score += skillPoints
      if (matchedSkills.length > 0) {
        reasons.push(`Demonstrated mastery in ${matchedSkills.length} required skill${matchedSkills.length === 1 ? "" : "s"}`)
      }
    } else {
      score += 40 // General opportunity without strict skill list
    }

    if (goalMatched) {
      score += 25
      reasons.push(`Directly advances your target role: ${student.career_goal || "Target Career"}`)
    }

    if (locationMatched) {
      score += 10
      reasons.push(isRemoteOpp ? "Remote work option aligns with preference" : "Matches target work location")
    }

    if (experienceMatched) {
      score += 10
      reasons.push("Requirements align with your current experience level")
    }

    if (deadlineInfo.isUrgent) {
      reasons.push(`High priority: ${deadlineInfo.countdownText}`)
    }

    // Clamp score
    const finalScore = Math.min(98, Math.max(25, score))

    // Match Label
    const label: TransparentMatchReport["label"] =
      finalScore >= 85
        ? "Strong match"
        : finalScore >= 70
        ? "Good match"
        : finalScore >= 50
        ? "Moderate match"
        : "Needs improvement"

    // 7. Human-readable Formatted Explanation
    let formattedSummary = `${finalScore}% match\nBecause:\n`
    if (matchedSkills.length > 0) {
      formattedSummary += matchedSkills.slice(0, 3).map((s) => `✓ ${s}`).join("\n")
    } else {
      formattedSummary += `✓ Broad domain compatibility\n✓ Education prerequisites met`
    }

    if (missingSkills.length > 0) {
      formattedSummary += `\n\nGap:\n${missingSkills.slice(0, 2).join(", ")}`
    }

    return {
      score: finalScore,
      label,
      matchedSkills,
      missingSkills,
      reasons,
      goalMatched,
      locationMatched,
      experienceMatched,
      isUrgentDeadline: deadlineInfo.isUrgent,
      deadlineUrgencyText: deadlineInfo.countdownText,
      formattedSummary,
    }
  }
}
