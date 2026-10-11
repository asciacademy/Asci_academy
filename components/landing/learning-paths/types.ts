/**
 * ============================================================================
 * ASCI ACADEMY LEARNING PATHS DATA CONTRACTS
 * ============================================================================
 * 
 * Editorial progression system:
 * START → FOUNDATION → PRACTICE → BUILD → ADVANCED → CAREER
 */

export type ProgressionTier =
  | "START"
  | "FOUNDATION"
  | "PRACTICE"
  | "BUILD"
  | "ADVANCED"
  | "CAREER"

export interface PathStage {
  id: string
  title: string
  tier: ProgressionTier
  stepIndex: number
  description: string
  skillsLearned: string[]
  tools: string[]
  practicalMilestone: string
}

export interface LearningPath {
  id: string
  title: string
  category: string
  headline: string
  description: string
  estimatedWeeks: string
  targetRoles: string[]
  capstoneProject: {
    title: string
    summary: string
  }
  stages: PathStage[]
}
