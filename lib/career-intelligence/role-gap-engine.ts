/**
 * ASCI Academy — Phase 6: Role Gap Analysis Engine
 * 
 * Implements the canonical 4-step pathway:
 * 
 * Required skills
 *       ↓
 * Student evidence
 *       ↓
 * Missing skills
 *       ↓
 * Recommended action
 */

import { TARGET_ROLE_DEFINITIONS } from "@/lib/career-goal-engine/roles-data"
import { normalizeSkillToCanonical } from "@/lib/career-goal-engine/taxonomy"
import { GUIDED_PROJECTS } from "@/lib/projects-data"
import type { RoleGapPathway, RoleGapStep } from "./types"

export interface StudentEvidenceSignals {
  skills?: string[]
  completedLessons?: string[]
  completedProjects?: string[]
  resumeKeywords?: string[]
  certifications?: string[]
}

export class RoleGapEngine {
  /**
   * Generates a concrete 4-step role gap pathway for any target role.
   */
  public static analyzeRoleGap(
    targetRoleInput: string,
    signals: StudentEvidenceSignals
  ): RoleGapPathway {
    const lower = (targetRoleInput || "ai-engineer").toLowerCase()
    const roleDef =
      TARGET_ROLE_DEFINITIONS.find(
        (r) =>
          r.slug.toLowerCase() === lower ||
          r.role.toLowerCase() === lower ||
          lower.includes(r.slug.toLowerCase()) ||
          lower.includes(r.role.toLowerCase())
      ) || TARGET_ROLE_DEFINITIONS[0]

    const studentSkills = (signals.skills || []).map((s) => s.trim())
    const studentCanonical = new Set(
      studentSkills.map((s) => normalizeSkillToCanonical(s).canonical.toLowerCase())
    )

    const completedProjects = new Set((signals.completedProjects || []).map((p) => p.toLowerCase()))
    const completedLessons = new Set((signals.completedLessons || []).map((l) => l.toLowerCase()))
    const resumeKeywords = new Set((signals.resumeKeywords || []).map((k) => k.toLowerCase()))

    const steps: RoleGapStep[] = []
    let demonstratedCount = 0

    roleDef.required_skills.forEach((reqSkill, idx) => {
      const canonical = normalizeSkillToCanonical(reqSkill).canonical
      const lowerCanonical = canonical.toLowerCase()

      // 1. Evidence Checking across all student surfaces
      let hasEvidence = false
      let evidenceType: RoleGapStep["studentEvidence"]["evidenceType"] = undefined
      let evidenceDesc = "Not demonstrated in your current profile or capstone projects."

      // Check verified projects
      const matchingProject = GUIDED_PROJECTS.find(
        (gp) =>
          (completedProjects.has(gp.id.toLowerCase()) || completedProjects.has(gp.slug.toLowerCase())) &&
          gp.skills.some((ps) => normalizeSkillToCanonical(ps).canonical.toLowerCase() === lowerCanonical)
      )

      if (matchingProject) {
        hasEvidence = true
        evidenceType = "project"
        evidenceDesc = `Demonstrated with proof token in Capstone: "${matchingProject.title}"`
      } else if (studentCanonical.has(lowerCanonical)) {
        hasEvidence = true
        evidenceType = "course"
        evidenceDesc = `Demonstrated via verified curriculum mastery and skill endorsement.`
      } else if (resumeKeywords.has(lowerCanonical)) {
        hasEvidence = true
        evidenceType = "resume"
        evidenceDesc = `Found in resume experience bullets (requires automated capstone proof to advance).`
      }

      const isMissing = !hasEvidence
      if (hasEvidence) {
        demonstratedCount++
      }

      // 2. Action Recommendation mapping
      const action = this.getRecommendedActionForSkill(reqSkill, roleDef.slug)

      steps.push({
        requiredSkill: reqSkill,
        canonicalSkill: canonical,
        importance: idx < 4 ? "mandatory" : "preferred",
        studentEvidence: {
          hasEvidence,
          evidenceType,
          description: evidenceDesc,
        },
        isMissing,
        missingExplanation: isMissing
          ? `Missing verified evidence for ${reqSkill}. Top recruiters require practical proof.`
          : null,
        recommendedAction: action,
      })
    })

    const totalRequired = roleDef.required_skills.length
    const totalMissing = totalRequired - demonstratedCount
    const matchPercentage = Math.round((demonstratedCount / totalRequired) * 100)

    return {
      targetRole: roleDef.role,
      targetRoleSlug: roleDef.slug,
      matchPercentage,
      totalRequired,
      totalDemonstrated: demonstratedCount,
      totalMissing,
      steps,
    }
  }

  /**
   * Resolves direct educational / building action for a missing skill.
   */
  public static getRecommendedActionForSkill(
    skill: string,
    roleSlug: string
  ): RoleGapStep["recommendedAction"] {
    const s = skill.toLowerCase()

    if (s.includes("docker") || s.includes("deploy") || s.includes("container")) {
      return {
        type: "project",
        title: "Deploy Containerized Inference Pipeline",
        description: "Package a high-throughput API with Docker Compose, health checks, and multi-stage builds.",
        href: "/projects?filter=docker",
        estimatedHours: 4,
        skillBadge: "DevOps & Deployment",
      }
    }

    if (s.includes("rag") || s.includes("retrieval") || s.includes("vector")) {
      return {
        type: "project",
        title: "Build Production RAG Knowledge Assistant",
        description: "Implement hybrid dense + sparse retrieval with LangChain, Milvus/pgvector, and rerankers.",
        href: "/projects/rag-knowledge-assistant",
        estimatedHours: 6,
        skillBadge: "AI & Vector Search",
      }
    }

    if (s.includes("fastapi") || s.includes("api") || s.includes("rest") || s.includes("grpc")) {
      return {
        type: "practice",
        title: "Async API Routing & Pydantic Validation Drills",
        description: "Practice streaming responses, schema models, and error middleware.",
        href: "/practice?topic=api-design",
        estimatedHours: 2,
        skillBadge: "Backend Engineering",
      }
    }

    if (s.includes("pytorch") || s.includes("machine learning") || s.includes("deep learning")) {
      return {
        type: "lesson",
        title: "Foundation Model Fine-Tuning & Evaluation",
        description: "Learn LoRA/QLoRA parameter-efficient adaptation and automated benchmarking harnesses.",
        href: "/courses/deep-learning",
        estimatedHours: 3,
        skillBadge: "Machine Learning",
      }
    }

    if (s.includes("sql") || s.includes("postgres") || s.includes("database")) {
      return {
        type: "practice",
        title: "Query Optimization & Indexing Benchmark",
        description: "Analyze EXPLAIN ANALYZE execution trees, write CTEs, and eliminate N+1 queries.",
        href: "/practice?topic=sql-performance",
        estimatedHours: 2,
        skillBadge: "Databases & Storage",
      }
    }

    // Default fallback
    return {
      type: "lesson",
      title: `Master ${skill} Principles & Production Patterns`,
      description: `Complete the official ASCI ${skill} curriculum module with automated test evaluation.`,
      href: `/skills/${encodeURIComponent(skill.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}`,
      estimatedHours: 3,
      skillBadge: "Core Technical Competency",
    }
  }
}
