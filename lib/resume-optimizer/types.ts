/**
 * ASCI AI-Assisted Resume Optimization System
 * Type definitions for target job matching, traceable rewrite suggestions,
 * multi-version management, and ATS exports.
 */

import type { StructuredResumeData } from "@/lib/resume-analyzer/types"

export type ResumeVersionType =
  | "master"
  | "ai_engineer"
  | "software_engineer"
  | "frontend"
  | "backend"
  | "custom"

export interface ResumeVersion {
  id: string
  name: string
  type: ResumeVersionType
  targetRole: string
  targetCompany?: string
  isMaster: boolean
  createdAt: string
  updatedAt: string
  data: StructuredResumeData
}

export interface TargetJobDefinition {
  id: string
  title: string
  company: string
  location?: string
  workMode?: "remote" | "hybrid" | "onsite"
  roleCategory: "ai" | "backend" | "frontend" | "general"
  requiredSkills: string[]
  preferredSkills: string[]
  keyResponsibilities?: string[]
  experienceLevel?: "Internship" | "Entry-Level" | "Mid-Level" | "Senior"
  description?: string
}

export type SuggestionCategory =
  | "action_verb"
  | "terminology"
  | "metric_quantification"
  | "technology_highlight"
  | "role_relevance"

export type SuggestionStatus = "pending" | "accepted" | "rejected" | "modified"

export interface ResumeRewriteSuggestion {
  id: string
  section: "personal" | "education" | "experience" | "projects" | "skills"
  itemIndex: number
  bulletIndex?: number
  originalText: string
  suggestedRewrite: string
  category: SuggestionCategory
  rationale: string
  targetRoleImpact: string
  sourceTrace: string
  isMetricFromSource: boolean
  verifiedFactsUsed: string[]
  status: SuggestionStatus
  userModifiedText?: string
}

export interface TerminologyGap {
  colloquialTerm: string
  recommendedCanonicalTerm: string
  reason: string
  occurrences: { section: string; lineText: string }[]
}

export interface OptimizationAnalysisResult {
  targetJob: TargetJobDefinition
  overallMatchScore: number // 0 to 100
  skillsMatch: {
    matched: string[]
    missing: string[]
    matchPercentage: number
  }
  technologiesMatch: {
    matched: string[]
    missing: string[]
  }
  experienceRelevance: {
    score: number
    levelAssessment: string
    alignmentNotes: string[]
  }
  projectRelevance: {
    score: number
    strongProjectsCount: number
    gapNotes: string[]
  }
  terminologyGaps: TerminologyGap[]
  metricsAnalysis: {
    bulletPointsWithMetrics: number
    totalBulletPoints: number
    measurablePercentage: number
    extractedSourceMetrics: string[]
  }
  suggestions: ResumeRewriteSuggestion[]
  traceabilityReport: {
    totalSuggestions: number
    verifiedTraceableCount: number
    zeroFabricationConfirmed: boolean
  }
}
