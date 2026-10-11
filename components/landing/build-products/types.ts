/**
 * ============================================================================
 * ASCI ACADEMY BUILD REAL PRODUCTS DATA CONTRACTS
 * ============================================================================
 * 
 * Strict data-driven contracts for curriculum blueprints and the
 * scroll-driven project evolution pipeline.
 * Zero fabricated claims: explicitly labeled as Curriculum Blueprints.
 */

export type ProjectCategory =
  | "websites"
  | "SaaS"
  | "mobile apps"
  | "AI applications"
  | "APIs"
  | "automations"
  | "developer tools"
  | "digital products"

export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced"

export interface CurriculumProject {
  id: string
  title: string
  category: ProjectCategory
  objective: string
  difficulty: DifficultyLevel
  technologies: string[]
  whatYouLearn: string[]
  architectureType: string
  estimatedHours: number
  blueprintSlug: string
}

export type EvolutionPhase =
  | "Idea"
  | "Research"
  | "Design"
  | "Code"
  | "Test"
  | "Deploy"
  | "Portfolio"

export interface EvolutionStep {
  phase: EvolutionPhase
  stepNumber: number
  headline: string
  subhead: string
  artifactType: string
  previewData: {
    badge: string
    title: string
    details: string[]
    codeOrDiagram?: string
  }
}
