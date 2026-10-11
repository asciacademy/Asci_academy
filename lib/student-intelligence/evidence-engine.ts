/**
 * ASCI Skill Evidence & Confidence-Weighted Mastery Engine
 * Never calculates skill mastery solely from course completion.
 * Blends Course (20%), Practice (30%), Project (35%), and Assessment (15%).
 */

import type { SkillEvidenceRecord, SkillEvidenceItem } from "./types"

export interface EvidenceRawInputs {
  lessonsCount?: number
  quizzesPassed?: number
  codingProblemsSolved?: number
  projectsCompleted?: Array<{ title: string; tech: string[] }>
  assessmentsPassed?: number
  certificatesEarned?: number
}

export function calculateSkillEvidence(
  skillName: string,
  inputs: EvidenceRawInputs = {}
): SkillEvidenceRecord {
  const evidenceList: SkillEvidenceItem[] = []

  // 1. Course Evidence (20% max contribution)
  // 1 lesson = 25% course evidence, max 100%
  const courseRaw = Math.min(100, (inputs.lessonsCount || 0) * 25 + (inputs.quizzesPassed || 0) * 20)
  if (inputs.lessonsCount && inputs.lessonsCount > 0) {
    evidenceList.push({
      type: "lesson",
      title: `${inputs.lessonsCount} ${skillName} curriculum lessons completed`,
      weight: Math.round(courseRaw * 0.2),
      date: new Date().toISOString().split("T")[0],
    })
  }

  // 2. Practice Evidence (30% max contribution)
  // 1 solved problem = 20% practice evidence, max 100%
  const practiceRaw = Math.min(100, (inputs.codingProblemsSolved || 0) * 20)
  if (inputs.codingProblemsSolved && inputs.codingProblemsSolved > 0) {
    evidenceList.push({
      type: "challenge",
      title: `${inputs.codingProblemsSolved} algorithmic challenges solved in ${skillName}`,
      weight: Math.round(practiceRaw * 0.3),
      date: new Date().toISOString().split("T")[0],
    })
  }

  // 3. Project Evidence (35% max contribution)
  // Matching project = 50% project evidence each
  const matchingProjects = (inputs.projectsCompleted || []).filter((p) =>
    p.tech.some((t) => t.toLowerCase() === skillName.toLowerCase())
  )
  const projectRaw = Math.min(100, matchingProjects.length * 50)
  if (matchingProjects.length > 0) {
    evidenceList.push({
      type: "project",
      title: `${matchingProjects.length} production capstone(s) proving ${skillName}`,
      weight: Math.round(projectRaw * 0.35),
      date: new Date().toISOString().split("T")[0],
    })
  }

  // 4. Assessment Evidence (15% max contribution)
  const assessmentRaw = Math.min(
    100,
    (inputs.assessmentsPassed || 0) * 50 + (inputs.certificatesEarned || 0) * 50
  )
  if (inputs.assessmentsPassed && inputs.assessmentsPassed > 0) {
    evidenceList.push({
      type: "assessment",
      title: `Verified technical assessment benchmark passed for ${skillName}`,
      weight: Math.round(assessmentRaw * 0.15),
      date: new Date().toISOString().split("T")[0],
    })
  }

  // Weighted overall formula: (Course * 0.20) + (Practice * 0.30) + (Project * 0.35) + (Assessment * 0.15)
  const overallMastery = Math.min(
    100,
    Math.round(
      courseRaw * 0.2 + practiceRaw * 0.3 + projectRaw * 0.35 + assessmentRaw * 0.15
    )
  )

  return {
    skillName,
    overallMastery,
    breakdown: {
      courseEvidence: courseRaw,
      practiceEvidence: practiceRaw,
      projectEvidence: projectRaw,
      assessmentEvidence: assessmentRaw,
    },
    evidenceList,
  }
}
