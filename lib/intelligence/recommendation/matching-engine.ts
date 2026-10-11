import type { Opportunity } from "@/types/opportunities"
import type {
  MatchExplanation,
  MatchLabel,
  MatchRuleType,
  OpportunityRecommendation,
  StudentRecommendationProfile,
} from "./types"
import { normalizeSkillToCanonical } from "@/lib/career-goal-engine/taxonomy"

/**
 * Normalizes string for fuzzy/case-insensitive keyword matching.
 */
function cleanString(str?: string | null): string {
  if (!str) return ""
  return str.toLowerCase().trim().replace(/[^a-z0-9]/g, "")
}

/**
 * Checks overlap between target array and candidate list using canonical skill resolution.
 */
function checkSkillOverlap(
  opportunitySkills: string[],
  studentSkills: string[]
): { matched: string[]; missing: string[] } {
  const studentCanonical = new Set(
    studentSkills.map((s) => normalizeSkillToCanonical(s).canonical.toLowerCase())
  )

  const matched: string[] = []
  const missing: string[] = []

  for (const oppSkill of opportunitySkills) {
    if (!oppSkill) continue
    const canonicalOpp = normalizeSkillToCanonical(oppSkill).canonical.toLowerCase()
    if (studentCanonical.has(canonicalOpp)) {
      matched.push(oppSkill)
    } else {
      missing.push(oppSkill)
    }
  }

  return { matched, missing }
}

/**
 * Checks if candidate keyword exists in target array of terms.
 */
function hasStringOverlap(targetList: string[], candidates: string[]): string[] {
  const matched: string[] = []
  const targetCleaned = targetList.map((t) => ({ original: t, clean: cleanString(t) }))

  for (const c of candidates) {
    const cClean = cleanString(c)
    if (!cClean) continue
    const found = targetCleaned.find(
      (t) => t.clean === cClean || t.clean.includes(cClean) || cClean.includes(t.clean)
    )
    if (found && !matched.includes(found.original)) {
      matched.push(found.original)
    }
  }

  return matched
}

/**
 * ASCI Explainable Opportunity Matching Engine.
 *
 * Evaluates candidate alignment using 12 transparent inputs:
 * Target role, Skills, Education, Experience, Technologies, Location,
 * Work mode, Career interests, Opportunity type, Eligibility, Resume evidence,
 * and Learning progress.
 *
 * Strictly eliminates fake precision ("97.43% match").
 * Displays: "Strong match", "Good match", "Some requirements missing", "Needs improvement".
 */
export class OpportunityMatchingEngine {
  /**
   * Score and explain an individual opportunity against a student recommendation profile.
   */
  public static matchOpportunity(
    student: StudentRecommendationProfile,
    opportunity: Opportunity
  ): OpportunityRecommendation {
    const ruleContributions: Record<MatchRuleType, number> = {
      target_role: 0,
      skill_match: 0,
      technology_match: 0,
      experience_proof: 0,
      learning_match: 0,
      career_interest: 0,
      eligibility: 0,
      location: 0,
      work_mode: 0,
      company_affinity: 0,
      opportunity_type: 0,
      deadline_proximity: 0,
    }

    const matchedCourses: string[] = []
    const reasonSnippets: string[] = []
    let targetRoleMatched: string | undefined = undefined

    // -------------------------------------------------------------------------
    // 1. TARGET ROLE ALIGNMENT (Max 25 pts)
    // -------------------------------------------------------------------------
    const oppTitleClean = cleanString(opportunity.title)
    const oppCats = opportunity.categories || []

    const targetRoles = Array.from(
      new Set([...(student.targetRoles || []), ...(student.careerGoals || [])])
    )
    const oppFullText = cleanString(
      `${opportunity.title} ${opportunity.short_description || ""} ${oppCats.join(" ")}`
    )

    for (const role of targetRoles) {
      const roleClean = cleanString(role)
      const roleWords = role.toLowerCase().split(/\s+/).filter(Boolean)
      const matchesTitle =
        oppTitleClean.includes(roleClean) ||
        roleWords.some((w) => (w.length >= 2 && oppTitleClean.includes(w)))
      const matchesCategory = oppCats.some((c) => cleanString(c).includes(roleClean))
      const matchesFullText = oppFullText.includes(roleClean)

      if (matchesTitle || matchesCategory || matchesFullText) {
        ruleContributions.target_role = 25
        targetRoleMatched = role
        reasonSnippets.push(`Matches your targeted career goal as an ${role}`)
        break
      }
    }

    // -------------------------------------------------------------------------
    // 2. SKILLS & TECHNOLOGIES OVERLAP + GAP DETECTION (Max 30 pts)
    // -------------------------------------------------------------------------
    const oppSkills = opportunity.skills || []
    const studentAllSkills = [
      ...(student.skills || []),
      ...(student.technologies || []),
      ...(student.resumeEvidence?.skills || []),
    ]

    const { matched: matchedSkills, missing: missingSkills } = checkSkillOverlap(
      oppSkills,
      studentAllSkills
    )

    const oppTechs = opportunity.technologies || []
    const matchedTechs = hasStringOverlap(oppTechs, student.technologies || [])

    if (matchedSkills.length >= 3) {
      ruleContributions.skill_match = 30
      reasonSnippets.push(`Matches your core skills: ${matchedSkills.slice(0, 3).join(", ")}`)
    } else if (matchedSkills.length === 2) {
      ruleContributions.skill_match = 22
      reasonSnippets.push(`Matches your skills in ${matchedSkills.join(" and ")}`)
    } else if (matchedSkills.length === 1) {
      ruleContributions.skill_match = 14
      reasonSnippets.push(`Matches your skill in ${matchedSkills[0]}`)
    } else if (oppSkills.length === 0) {
      // General skill requirements
      ruleContributions.skill_match = 15
    }

    if (matchedTechs.length >= 2) {
      ruleContributions.technology_match = 15
      reasonSnippets.push(`Uses technologies you know: ${matchedTechs.slice(0, 2).join(", ")}`)
    } else if (matchedTechs.length === 1) {
      ruleContributions.technology_match = 8
      reasonSnippets.push(`Uses ${matchedTechs[0]}`)
    }

    // -------------------------------------------------------------------------
    // 3. EXPERIENCE & RESUME EVIDENCE (Max 15 pts)
    // -------------------------------------------------------------------------
    const studentExperience = student.experience || []
    const studentProjects = student.resumeEvidence?.projects || []

    let hasDemonstratedExperience = false
    for (const exp of studentExperience) {
      const expText = `${exp.role || ""} ${exp.responsibilities?.join(" ") || ""} ${exp.technologies?.join(" ") || ""}`.toLowerCase()
      for (const mSkill of matchedSkills) {
        if (expText.includes(mSkill.toLowerCase())) {
          hasDemonstratedExperience = true
          break
        }
      }
    }
    for (const proj of studentProjects) {
      const projText = `${proj.title} ${proj.technologies.join(" ")}`.toLowerCase()
      for (const mSkill of matchedSkills) {
        if (projText.includes(mSkill.toLowerCase())) {
          hasDemonstratedExperience = true
          break
        }
      }
    }

    if (hasDemonstratedExperience) {
      ruleContributions.experience_proof = 15
      reasonSnippets.push("Validated by verified project or work experience in your profile")
    } else if (studentProjects.length > 0) {
      ruleContributions.experience_proof = 8
    }

    // -------------------------------------------------------------------------
    // 4. LEARNING PROGRESS ALIGNMENT (Max 15 pts)
    // -------------------------------------------------------------------------
    for (const course of student.courseProgress || []) {
      const courseTitleLower = course.title.toLowerCase()
      const oppTitleLower = opportunity.title.toLowerCase()
      const oppSkillsLower = (opportunity.skills || []).map((s) => s.toLowerCase())

      const isMatchingCourse =
        oppSkillsLower.some((s) => courseTitleLower.includes(s)) ||
        (courseTitleLower.includes("python") && (oppTitleLower.includes("python") || oppSkillsLower.includes("python"))) ||
        (courseTitleLower.includes("machine learning") && (oppTitleLower.includes("ai") || oppTitleLower.includes("machine learning") || oppSkillsLower.includes("machine learning"))) ||
        (courseTitleLower.includes("algorithm") && (opportunity.type === "competition" || oppTitleLower.includes("dsa")))

      if (isMatchingCourse) {
        ruleContributions.learning_match = Math.max(ruleContributions.learning_match, 15)
        matchedCourses.push(course.title)
        reasonSnippets.push(`Directly connects to your learning in ${course.title}`)
        break
      }
    }

    // -------------------------------------------------------------------------
    // 5. LOCATION & WORK MODE ALIGNMENT (Max 10 pts)
    // -------------------------------------------------------------------------
    const oppMode = (opportunity.mode || "").toLowerCase()
    const studentModes = (student.preferredWorkModes || []).map((m) => m.toLowerCase())

    if (oppMode === "online" || oppMode === "remote") {
      ruleContributions.work_mode = 5
      ruleContributions.location = 5
      reasonSnippets.push("Remote / online participation supported")
    } else {
      if (studentModes.includes(oppMode)) {
        ruleContributions.work_mode = 5
      }

      const oppCity = cleanString(opportunity.city || opportunity.location)
      const preferredLocs = (student.location?.preferredLocations || [student.location?.city || ""]).map(cleanString)

      if (preferredLocs.some((pLoc) => pLoc && (oppCity.includes(pLoc) || pLoc.includes(oppCity)))) {
        ruleContributions.location = 5
        reasonSnippets.push(`Located in ${opportunity.city || opportunity.location}`)
      } else if (cleanString(opportunity.country) === "india") {
        ruleContributions.location = 3
      }
    }

    // -------------------------------------------------------------------------
    // 6. EDUCATION & ELIGIBILITY MATCH (Max 10 pts)
    // -------------------------------------------------------------------------
    const eduReqs = opportunity.education_requirements || []
    if (eduReqs.length === 0) {
      ruleContributions.eligibility = 10
    } else if (student.education?.degree) {
      const studentDegClean = cleanString(student.education.degree)
      const matchesDeg = eduReqs.some((req) => cleanString(req).includes(studentDegClean) || studentDegClean.includes(cleanString(req)))
      ruleContributions.eligibility = matchesDeg ? 10 : 4
    } else {
      ruleContributions.eligibility = 7
    }

    // -------------------------------------------------------------------------
    // 7. TARGET COMPANY AFFINITY (Max 10 pts)
    // -------------------------------------------------------------------------
    const orgName = opportunity.company?.name || opportunity.organizer?.name || ""
    const isTargetCompany = (student.targetCompanies || []).some(
      (tc) => cleanString(tc) === cleanString(orgName)
    )
    if (isTargetCompany) {
      ruleContributions.company_affinity = 10
      reasonSnippets.push(`At ${orgName}, one of your target companies`)
    }

    // -------------------------------------------------------------------------
    // 8. OPPORTUNITY TYPE PREFERENCE (Max 10 pts)
    // -------------------------------------------------------------------------
    if ((student.preferredTypes || []).includes(opportunity.type)) {
      ruleContributions.opportunity_type = 10
    } else {
      ruleContributions.opportunity_type = 5
    }

    // -------------------------------------------------------------------------
    // 9. DEADLINE PROXIMITY (Max 5 pts)
    // -------------------------------------------------------------------------
    if (opportunity.registration_deadline) {
      const deadlineMs = new Date(opportunity.registration_deadline).getTime()
      const diffDays = (deadlineMs - Date.now()) / (1000 * 60 * 60 * 24)
      if (diffDays > 0 && diffDays <= 7) {
        ruleContributions.deadline_proximity = 5
      } else if (diffDays > 7 && diffDays <= 21) {
        ruleContributions.deadline_proximity = 3
      }
    }

    // Calculate total internal raw score (0 - 100)
    const rawTotal = Object.values(ruleContributions).reduce((sum, val) => sum + val, 0)
    const totalScore = Math.min(100, rawTotal)

    // Interaction checks
    const isBookmarked = (student.previousBookmarks || []).includes(opportunity.id)
    const isApplied = (student.previousApplications || []).includes(opportunity.id)

    // -------------------------------------------------------------------------
    // 10. EXPLAINABLE RELEVANCE TIER & EXPLANATION SYNTHESIS
    // Strictly no fake precision ("97.43%").
    // Tier Display:
    //  - "Strong match"
    //  - "Good match"
    //  - "Some requirements missing"
    //  - "Needs improvement"
    // -------------------------------------------------------------------------
    let matchLabel: MatchLabel
    let primaryExplanation: string
    let gapWarning: string | undefined = undefined

    const hasRoleMatch = Boolean(targetRoleMatched)
    const hasMajorGaps = missingSkills.length > 0 && oppSkills.length >= 2

    if (hasMajorGaps && (hasRoleMatch || totalScore >= 45)) {
      // Prompt example: "This role matches your target career, but the listing asks for PyTorch, which is not currently demonstrated in your profile."
      matchLabel = "Some requirements missing"
      const missingSkillName = missingSkills[0]
      gapWarning = `This role matches your target career, but the listing asks for ${missingSkillName}, which is not currently demonstrated in your profile.`
      primaryExplanation = gapWarning
    } else if (totalScore >= 70 && !hasMajorGaps) {
      // Prompt example: "Recommended because you are targeting AI Engineering and have Python + Machine Learning experience."
      matchLabel = "Strong match"
      if (hasRoleMatch && matchedSkills.length >= 2) {
        primaryExplanation = `Recommended because you are targeting ${targetRoleMatched} and have ${matchedSkills.slice(0, 2).join(" + ")} experience.`
      } else if (hasRoleMatch && matchedSkills.length === 1) {
        primaryExplanation = `Recommended because you are targeting ${targetRoleMatched} and have ${matchedSkills[0]} experience.`
      } else {
        primaryExplanation = `Strong match because it aligns with your demonstrated skills in ${matchedSkills.slice(0, 2).join(" and ")}.`
      }
    } else if (totalScore >= 50) {
      matchLabel = "Good match"
      if (matchedCourses.length > 0 && ruleContributions.learning_match >= 10) {
        primaryExplanation = `Recommended because you are progressing in ${matchedCourses[0].replace(/—.*$/, "").trim()}${matchedSkills.length > 0 ? ` and have demonstrated ${matchedSkills[0]}` : ""}.`
      } else if (matchedSkills.length > 0) {
        primaryExplanation = `Good match for your skills in ${matchedSkills.slice(0, 2).join(", ")}.`
      } else if (targetRoleMatched) {
        primaryExplanation = `Good match for your target career as an ${targetRoleMatched}.`
      } else {
        primaryExplanation = "Good match based on your technical stack and career preferences."
      }
    } else if (totalScore >= 30) {
      matchLabel = "Some requirements missing"
      primaryExplanation = missingSkills.length > 0
        ? `The listing asks for ${missingSkills.slice(0, 2).join(" and ")}, which are not demonstrated in your profile.`
        : "Some prerequisites for this opportunity are not yet demonstrated in your profile."
    } else {
      matchLabel = "Needs improvement"
      primaryExplanation = "Requires additional prerequisite skills or coursework before applying."
    }

    const matchDetails: MatchExplanation = {
      primary: primaryExplanation,
      label: matchLabel,
      matchedSkills: Array.from(new Set(matchedSkills)),
      missingSkills: Array.from(new Set(missingSkills)),
      matchedTechnologies: Array.from(new Set(matchedTechs)),
      matchedCourses: Array.from(new Set(matchedCourses)),
      targetRoleMatch: targetRoleMatched,
      gapWarning,
      details: reasonSnippets,
    }

    return {
      opportunity,
      score: totalScore,
      matchLabel,
      explanation: primaryExplanation,
      matchDetails,
      ruleContributions,
      isBookmarked,
      isApplied,
    }
  }

  /**
   * Score, rank, and filter a list of candidate opportunities for a student.
   */
  public static rankOpportunities(
    student: StudentRecommendationProfile,
    opportunities: Opportunity[],
    options: { minScore?: number; limit?: number; type?: string } = {}
  ): OpportunityRecommendation[] {
    const { minScore = 20, limit = 20, type } = options

    const scored = opportunities
      .filter((opp) => opp.status !== "expired" && !opp.is_expired)
      .filter((opp) => (type ? opp.type === type : true))
      .map((opp) => this.matchOpportunity(student, opp))
      .filter((rec) => rec.score >= minScore)
      .sort((a, b) => b.score - a.score)

    return scored.slice(0, limit)
  }
}
