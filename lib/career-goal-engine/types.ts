/**
 * ASCI Skills & Career Goal Engine - Type Definitions
 * Canonical skill taxonomy, target role definitions, goal gap analysis,
 * and Goal -> Gap -> Learning -> Proof -> Opportunity pipelines.
 */

export type SkillStatusTier = "strong" | "developing" | "not_demonstrated"

export interface CanonicalSkill {
  id: string
  name: string // Canonical name, e.g. "JavaScript", "React", "Machine Learning"
  category: "Programming" | "Web" | "Backend" | "Databases" | "Cloud & DevOps" | "AI/ML" | "Tools & Methods" | "Core CS"
  parentCategory?: string
  aliases: string[] // e.g. ["JS", "es6", "ecmascript"]
  description?: string
}

export interface SkillMatch {
  raw: string // Preserved original resume / profile wording
  canonical: string // Mapped canonical name
  category: string
  matchedViaAlias?: string
}

export interface RoleProjectArchetype {
  title: string
  description: string
  technologies: string[]
  proofArtifact: string
}

export interface RoleExperienceExpectations {
  fresher: string // 0-1 yrs
  intermediate: string // 1-3 yrs
  senior: string // 3+ yrs
}

export interface TargetRoleDefinition {
  id: string
  slug: string
  role: string
  headline: string
  description: string
  required_skills: string[]
  common_tools: string[]
  common_languages: string[]
  common_frameworks: string[]
  typical_projects: RoleProjectArchetype[]
  experience_expectations: RoleExperienceExpectations
  marketDemand?: string
  salaryBenchmark?: string
}

export interface LearningRecommendation {
  courseId: string
  slug: string
  title: string
  category: string
  duration: string
  badge?: string
  enrollUrl: string
}

export interface SkillGapEvaluation {
  skill: string
  canonicalSkill: string
  category: string
  status: SkillStatusTier
  statusLabel: "Strong" | "Developing" | "Not demonstrated in your current profile"
  evidence?: {
    source: "experience" | "project" | "skill_list" | "certification" | "course"
    detail: string
  }[]
  recommendedCourse?: LearningRecommendation
  proofRequirement?: string
  targetOpportunity?: string
}

export interface GoalPipelineStep {
  careerGoal: string
  skillGap: string
  asciRecommendation: string
  courseSlug: string
  proofProject: string
  targetOpportunity: string
}

export interface GoalGapAnalysisResult {
  role: TargetRoleDefinition
  readinessScore: number // 0-100
  summary: {
    strongCount: number
    developingCount: number
    notDemonstratedCount: number
    totalRequired: number
  }
  tiers: {
    strong: SkillGapEvaluation[]
    developing: SkillGapEvaluation[]
    notDemonstrated: SkillGapEvaluation[]
  }
  learningPathways: GoalPipelineStep[]
  disclaimer: string
}
