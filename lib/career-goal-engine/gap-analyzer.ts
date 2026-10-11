/**
 * ASCI Goal Gap Analysis Engine
 * Compares a candidate's current career profile against a target role's
 * required skills, common tools, languages, and frameworks.
 * 
 * Strict Guideline: Do not present gaps as an objective judgment about the person's ability.
 * Always phrase missing skills as: "Not demonstrated in your current profile."
 */

import { normalizeSkillToCanonical } from "./taxonomy"
import { getTargetRoleBySlug, getAllTargetRoles } from "./roles-data"
import {
  getLearningRecommendationForSkill,
  buildGoalPipelineStep,
} from "./learning-pathways"
import type {
  GoalGapAnalysisResult,
  SkillGapEvaluation,
  SkillStatusTier,
  TargetRoleDefinition,
} from "./types"
import type { CareerProfile } from "@/types/career-profile"
import type { StructuredResumeData } from "@/lib/resume-analyzer/types"

export interface CandidateProfileInput {
  skills?: string[]
  tools?: string[]
  technologies?: string[]
  projects?: {
    title?: string
    name?: string
    description?: string
    technologies?: string[]
    impact?: string
  }[]
  experience?: {
    company?: string
    role?: string
    responsibilities?: string[]
    technologies?: string[]
  }[]
  certifications?: {
    title?: string
    certification?: string
    issuer?: string
  }[]
}

const NOT_DEMONSTRATED_LABEL = "Not demonstrated in your current profile" as const

/**
 * Normalizes any profile input (from CareerProfile or StructuredResumeData or custom object)
 */
export function extractCandidateProfileSignals(
  input: CandidateProfileInput | CareerProfile | StructuredResumeData | null | undefined
): {
  normalizedSkills: Set<string>
  skillsWithProjectProof: Set<string>
  skillsWithWorkProof: Set<string>
  evidenceMap: Map<string, { source: "experience" | "project" | "skill_list" | "certification" | "course"; detail: string }[]>
} {
  const normalizedSkills = new Set<string>()
  const skillsWithProjectProof = new Set<string>()
  const skillsWithWorkProof = new Set<string>()
  const evidenceMap = new Map<string, { source: "experience" | "project" | "skill_list" | "certification" | "course"; detail: string }[]>()

  if (!input) {
    return { normalizedSkills, skillsWithProjectProof, skillsWithWorkProof, evidenceMap }
  }

  function addEvidence(canonical: string, source: "experience" | "project" | "skill_list" | "certification" | "course", detail: string) {
    if (!evidenceMap.has(canonical)) {
      evidenceMap.set(canonical, [])
    }
    evidenceMap.get(canonical)!.push({ source, detail })
  }

  // 1. Process explicit skills list
  const rawSkillsList: string[] = []
  if ("skills" in input) {
    if (Array.isArray(input.skills)) {
      rawSkillsList.push(...input.skills)
    } else if (typeof input.skills === "object" && input.skills !== null) {
      // CategorizedSkills from resume analyzer
      const s = input.skills as unknown as Record<string, string[]>
      for (const val of Object.values(s)) {
        if (Array.isArray(val)) rawSkillsList.push(...val)
      }
    }
  }
  if ("tools" in input && Array.isArray(input.tools)) rawSkillsList.push(...input.tools)
  if ("technologies" in input && Array.isArray(input.technologies)) rawSkillsList.push(...input.technologies)

  for (const raw of rawSkillsList) {
    if (!raw) continue
    const matched = normalizeSkillToCanonical(raw)
    normalizedSkills.add(matched.canonical)
    addEvidence(matched.canonical, "skill_list", `Listed in technical profile as "${raw}"`)
  }

  // 2. Process Projects for deep demonstration proof
  const rawProjects = ("projects" in input && Array.isArray(input.projects)) ? input.projects : []
  for (const p of rawProjects) {
    const projTitle = (p as any).title || (p as any).name || "Project"
    const projDesc = p.description || ""
    const projTechs = p.technologies || []

    for (const tech of projTechs) {
      const matched = normalizeSkillToCanonical(tech)
      normalizedSkills.add(matched.canonical)
      skillsWithProjectProof.add(matched.canonical)
      addEvidence(matched.canonical, "project", `Demonstrated in project "${projTitle}" (${projDesc.slice(0, 70)}...)`)
    }

    // Inspect project description text for contextual skill mentions
    const textToScan = `${projTitle} ${projDesc}`.toLowerCase()
    for (const tech of ["pytorch", "fastapi", "react", "next.js", "docker", "kubernetes", "sql", "rag", "langchain", "deployment", "model evaluation"]) {
      if (textToScan.includes(tech)) {
        const matched = normalizeSkillToCanonical(tech)
        normalizedSkills.add(matched.canonical)
        skillsWithProjectProof.add(matched.canonical)
        addEvidence(matched.canonical, "project", `Demonstrated in project "${projTitle}"`)
      }
    }
  }

  // 3. Process Work Experience for production proof
  const rawExp: any[] = ("experience" in input && Array.isArray((input as any).experience)) ? (input as any).experience : []
  for (const exp of rawExp) {
    const roleTitle = exp.role || "Software Role"
    const compName = (exp as any).company || "Enterprise"
    const expTechs = exp.technologies || []
    const resps = exp.responsibilities || []

    for (const tech of expTechs) {
      const matched = normalizeSkillToCanonical(tech)
      normalizedSkills.add(matched.canonical)
      skillsWithWorkProof.add(matched.canonical)
      addEvidence(matched.canonical, "experience", `Applied at ${compName} as ${roleTitle}`)
    }

    const respText = resps.join(" ").toLowerCase()
    for (const tech of ["python", "go", "java", "sql", "apis", "api", "git", "docker", "kubernetes", "machine learning", "pytorch", "microservices"]) {
      if (respText.includes(tech)) {
        const matched = normalizeSkillToCanonical(tech)
        normalizedSkills.add(matched.canonical)
        skillsWithWorkProof.add(matched.canonical)
        addEvidence(matched.canonical, "experience", `Used at ${compName} (${roleTitle})`)
      }
    }
  }

  // 4. Process Certifications
  const rawCerts = input.certifications || []
  for (const c of rawCerts) {
    const certTitle = (c as any).title || (c as any).certification || ""
    const issuer = c.issuer || ""
    if (certTitle) {
      const matched = normalizeSkillToCanonical(certTitle)
      normalizedSkills.add(matched.canonical)
      addEvidence(matched.canonical, "certification", `Certified: "${certTitle}" by ${issuer}`)
    }
  }

  return {
    normalizedSkills,
    skillsWithProjectProof,
    skillsWithWorkProof,
    evidenceMap,
  }
}

/**
 * Evaluates candidate readiness against a target role,
 * producing Strong, Developing, and "Not demonstrated in your current profile" tiers.
 */
export function analyzeGoalGap(
  targetRoleOrSlug: string | TargetRoleDefinition,
  candidateInput?: CandidateProfileInput | CareerProfile | StructuredResumeData | null
): GoalGapAnalysisResult {
  const role: TargetRoleDefinition =
    typeof targetRoleOrSlug === "string"
      ? getTargetRoleBySlug(targetRoleOrSlug) || getAllTargetRoles()[0]
      : targetRoleOrSlug

  const signals = extractCandidateProfileSignals(candidateInput)

  const strongList: SkillGapEvaluation[] = []
  const developingList: SkillGapEvaluation[] = []
  const notDemonstratedList: SkillGapEvaluation[] = []
  const learningPathways: ReturnType<typeof buildGoalPipelineStep>[] = []

  for (const rawReq of role.required_skills) {
    const canonicalMatch = normalizeSkillToCanonical(rawReq)
    const canonicalName = canonicalMatch.canonical
    const category = canonicalMatch.category

    const hasDirectMatch = signals.normalizedSkills.has(canonicalName)
    const hasProjectProof = signals.skillsWithProjectProof.has(canonicalName)
    const hasWorkProof = signals.skillsWithWorkProof.has(canonicalName)
    const evidenceList = signals.evidenceMap.get(canonicalName) || []

    let status: SkillStatusTier
    let statusLabel: "Strong" | "Developing" | "Not demonstrated in your current profile"

    if ((hasProjectProof && hasWorkProof) || (hasProjectProof && evidenceList.length >= 2) || (hasWorkProof && evidenceList.length >= 2)) {
      status = "strong"
      statusLabel = "Strong"
    } else if (hasProjectProof || hasWorkProof) {
      status = "strong"
      statusLabel = "Strong"
    } else if (hasDirectMatch) {
      status = "developing"
      statusLabel = "Developing"
    } else {
      status = "not_demonstrated"
      statusLabel = NOT_DEMONSTRATED_LABEL
    }

    const evaluation: SkillGapEvaluation = {
      skill: rawReq,
      canonicalSkill: canonicalName,
      category,
      status,
      statusLabel,
      evidence: evidenceList,
      recommendedCourse: getLearningRecommendationForSkill(canonicalName),
      proofRequirement: `Demonstrate ${canonicalName} in an evaluated capstone project or verified benchmark.`,
      targetOpportunity: `Direct consideration for ${role.role} positions.`,
    }

    if (status === "strong") {
      strongList.push(evaluation)
    } else if (status === "developing") {
      developingList.push(evaluation)
      learningPathways.push(buildGoalPipelineStep(role.role, canonicalName))
    } else {
      notDemonstratedList.push(evaluation)
      learningPathways.push(buildGoalPipelineStep(role.role, canonicalName))
    }
  }

  // Calculate readiness percentage (0 - 100)
  const totalRequired = role.required_skills.length
  const strongWeight = 1.0
  const developingWeight = 0.5
  const rawScore = (strongList.length * strongWeight + developingList.length * developingWeight) / (totalRequired || 1)
  const readinessScore = Math.min(100, Math.round(rawScore * 100))

  return {
    role,
    readinessScore,
    summary: {
      strongCount: strongList.length,
      developingCount: developingList.length,
      notDemonstratedCount: notDemonstratedList.length,
      totalRequired,
    },
    tiers: {
      strong: strongList,
      developing: developingList,
      notDemonstrated: notDemonstratedList,
    },
    learningPathways,
    disclaimer: "Skills identified as 'Not demonstrated in your current profile' reflect verifiable signals in your uploaded resume and ASCI profile. This does not judge your personal aptitude or unlisted capabilities.",
  }
}
