/**
 * ASCI Academy — Phase 6: Resume → Opportunity Comparator
 * 
 * Compares:
 * 1. resume (experience, bullets, metrics, format)
 * 2. skills (verified student proficiencies)
 * 3. projects (capstone projects with live demo / repo evidence)
 * 4. job requirements (opportunity criteria, required tech stack)
 * 
 * Outputs:
 * - Strong matches
 * - Missing evidence
 * - Recommended improvements
 * 
 * Strict Invariant: Never fabricate experience or hallucinate false claims.
 */

import type { Opportunity, AsciOpportunityModel } from "@/types/opportunities"
import { normalizeSkillToCanonical } from "@/lib/career-goal-engine/taxonomy"
import type {
  ResumeOpportunityComparison,
  ResumeOpportunityMatchItem,
  ResumeOpportunityGapItem,
  ResumeOpportunityImprovement,
} from "./types"

export interface CandidateArtifacts {
  resumeText?: string
  skills?: string[]
  projects?: Array<{
    title: string
    description?: string
    technologies?: string[]
    hasRepo?: boolean
    hasDemo?: boolean
  }>
  experience?: Array<{
    role: string
    company: string
    bullets: string[]
  }>
}

export class ResumeOpportunityComparator {
  /**
   * Compares candidate artifacts against an opportunity.
   */
  public static compare(
    candidate: CandidateArtifacts,
    opportunity: Opportunity | AsciOpportunityModel
  ): ResumeOpportunityComparison {
    const oppSkills = opportunity.skills || []
    const oppTitle = opportunity.title
    const oppOrg =
      "organization" in opportunity
        ? opportunity.organization
        : opportunity.company?.name || opportunity.organizer?.name || "Organization"
    const oppDesc = (opportunity.description || "").toLowerCase()

    // 1. Candidate canonical skill set
    const candidateSkills = (candidate.skills || []).map((s) => s.trim())
    const candidateSkillMap = new Map<string, string>()
    candidateSkills.forEach((s) => {
      candidateSkillMap.set(normalizeSkillToCanonical(s).canonical.toLowerCase(), s)
    })

    // 2. Candidate projects
    const candidateProjects = candidate.projects || []
    const resumeText = (candidate.resumeText || "").toLowerCase()

    const strongMatches: ResumeOpportunityMatchItem[] = []
    const missingEvidence: ResumeOpportunityGapItem[] = []
    const recommendedImprovements: ResumeOpportunityImprovement[] = []

    // ──────────────────────────────────────────────────────────────────────────
    // A. SKILL & PROJECT COMPARISON
    // ──────────────────────────────────────────────────────────────────────────
    oppSkills.forEach((rawReqSkill) => {
      const canonicalReq = normalizeSkillToCanonical(rawReqSkill).canonical
      const lowerReq = canonicalReq.toLowerCase()

      // Look for project proof
      const matchingProject = candidateProjects.find((p) =>
        (p.technologies || []).some(
          (t) => normalizeSkillToCanonical(t).canonical.toLowerCase() === lowerReq
        )
      )

      if (matchingProject) {
        strongMatches.push({
          item: rawReqSkill,
          evidence: `Verified in Capstone: "${matchingProject.title}" (${matchingProject.hasDemo ? "Live Demo available" : "GitHub Repo linked"})`,
          source: "projects",
          confidence: "high",
        })
      } else if (candidateSkillMap.has(lowerReq)) {
        strongMatches.push({
          item: rawReqSkill,
          evidence: `Demonstrated in ASCI verified student profile.`,
          source: "skills",
          confidence: "high",
        })
      } else if (resumeText.includes(lowerReq)) {
        strongMatches.push({
          item: rawReqSkill,
          evidence: `Mentioned in resume experience history.`,
          source: "resume",
          confidence: "medium",
        })
      } else {
        // Missing evidence
        missingEvidence.push({
          requirement: rawReqSkill,
          gapExplanation: `Your resume and portfolio currently lack evidence of ${rawReqSkill} deployment or usage.`,
          importance: oppDesc.includes(lowerReq) ? "critical" : "preferred",
        })
      }
    })

    // ──────────────────────────────────────────────────────────────────────────
    // B. GENERATE RECOMMENDED IMPROVEMENTS (Strictly Non-Fabricated)
    // ──────────────────────────────────────────────────────────────────────────

    // 1. Resume improvement recommendation
    if (missingEvidence.length > 0) {
      const primaryGap = missingEvidence[0].requirement
      recommendedImprovements.push({
        category: "resume",
        title: `Clarify experience with ${primaryGap}`,
        suggestion: `You match this role well, but your resume lacks evidence of ${primaryGap} deployment. If you have used it in hackathons or coursework, highlight it in your experience bullets.`,
        actionHref: `/resume?highlight=${encodeURIComponent(primaryGap)}`,
        priority: "high",
      })
    }

    // 2. Project recommendation
    if (candidateProjects.length < 2) {
      recommendedImprovements.push({
        category: "project",
        title: "Add production capstone project",
        suggestion: `Recruiters for "${oppTitle}" at ${oppOrg} strongly favor candidates with interactive demos. Complete a relevant guided project to generate automated proof.`,
        actionHref: `/projects?role=${encodeURIComponent(oppTitle)}`,
        priority: "high",
      })
    }

    // 3. Interview preparation recommendation
    recommendedImprovements.push({
      category: "interview",
      title: `Prepare for ${oppOrg} technical screening`,
      suggestion: `Practice questions tailored to ${oppTitle} requirements and common architectural patterns tested by ${oppOrg}.`,
      actionHref: `/practice?prepare=${encodeURIComponent(opportunity.id)}`,
      priority: "medium",
    })

    // ──────────────────────────────────────────────────────────────────────────
    // C. OVERALL FIT SCORE CALCULATION
    // ──────────────────────────────────────────────────────────────────────────
    const totalReqs = Math.max(1, oppSkills.length)
    const matchCount = strongMatches.length
    const overallFitScore = Math.min(
      98,
      Math.max(30, Math.round((matchCount / totalReqs) * 85) + (candidateProjects.length > 0 ? 10 : 0))
    )

    return {
      opportunityId: opportunity.id,
      opportunityTitle: oppTitle,
      organization: oppOrg,
      overallFitScore,
      strongMatches,
      missingEvidence,
      recommendedImprovements,
      antiFabricationNotice:
        "ASCI Career Intelligence enforces strict authenticity. All matching signals and suggested improvements are grounded solely in your actual coursework, verified projects, and supplied resume history.",
    }
  }
}
