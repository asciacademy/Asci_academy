/**
 * ASCI Academy — Phase 6: Career Intelligence System Types
 * 
 * Core domain types for:
 * 1. Career Profile Readiness (Target role, Skills, Portfolio, Resume, Interview, Applications)
 * 2. Role Gap Analysis Pathway (Required skills -> Student evidence -> Missing skills -> Recommended action)
 * 3. Resume -> Opportunity Comparison (Strong matches, Missing evidence, Recommended improvements)
 * 4. 4-Pillar Application Preparation (Resume, Project, Skill, Interview)
 * 5. Targeted Interview Practice Generator
 * 6. Application Pipeline Lifecycle with Explicit User Approval
 */

import type { TargetRoleDefinition } from "@/lib/career-goal-engine/types"
import type { Opportunity, AsciOpportunityModel } from "@/types/opportunities"
import type { ApplicationTrackingStatus } from "@/lib/application-tracker/types"

// -----------------------------------------------------------------------------
// 1. CAREER PROFILE READINESS
// -----------------------------------------------------------------------------

export interface SkillReadinessSignal {
  name: string
  canonicalName: string
  status: "mastered" | "demonstrated" | "missing"
  evidence?: string
  priority: "core" | "secondary" | "bonus"
}

export interface PortfolioProjectSignal {
  title: string
  slug?: string
  skills: string[]
  hasRepo: boolean
  hasDemo: boolean
  hasProofToken: boolean
  benchmarkScore?: number
}

export interface CareerProfileReadiness {
  targetRole: string
  targetRoleSlug: string
  targetRoleDefinition?: TargetRoleDefinition
  
  // 1. Skill Readiness
  skillReadiness: {
    score: number // 0-100
    level: "Ready" | "Near-Ready" | "Developing"
    verifiedCount: number
    requiredCount: number
    skills: SkillReadinessSignal[]
  }

  // 2. Portfolio Readiness
  portfolioReadiness: {
    score: number // 0-100
    level: "Capstone Verified" | "Portfolio Active" | "Needs Evidence"
    completedProjectsCount: number
    liveDemosCount: number
    verifiedProofsCount: number
    projects: PortfolioProjectSignal[]
    missingEvidenceMessage?: string
  }

  // 3. Resume Readiness
  resumeReadiness: {
    score: number // 0-100
    level: "ATS Optimized" | "Strong Draft" | "Needs Review"
    impactScore: number // based on quantified metrics
    formatScore: number // ATS parsing friendliness
    keywordScore: number // target role keyword alignment
    roleAlignmentScore: number
    metricsFound: string[]
    potentialAtsIssues: string[]
    antiFabricationVerified: boolean
  }

  // 4. Interview Readiness
  interviewReadiness: {
    score: number // 0-100
    level: "Interview Ready" | "Practicing" | "Needs Preparation"
    completedPracticeCount: number
    topicsMastered: string[]
    recommendedNextTopic: string
  }

  // 5. Application Activity
  applicationActivity: {
    activeApplicationsCount: number
    upcomingDeadlinesCount: number
    stages: Record<ApplicationTrackingStatus, number>
    nearestDeadline: {
      opportunityId: string
      company: string
      role: string
      date: string
      daysRemaining: number
      isUrgent: boolean
    } | null
  }

  // Overall synthesized readiness
  overallReadinessScore: number
}

// -----------------------------------------------------------------------------
// 2. ROLE GAP ANALYSIS PATHWAY
// -----------------------------------------------------------------------------

export interface RoleGapStep {
  requiredSkill: string
  canonicalSkill: string
  importance: "mandatory" | "preferred"
  
  // Student Evidence
  studentEvidence: {
    hasEvidence: boolean
    evidenceType?: "course" | "practice" | "project" | "resume" | "assessment"
    description: string
  }

  // Missing Skills
  isMissing: boolean
  missingExplanation: string | null

  // Recommended Action
  recommendedAction: {
    type: "lesson" | "practice" | "project" | "assessment"
    title: string
    description: string
    href: string
    estimatedHours: number
    skillBadge: string
  }
}

export interface RoleGapPathway {
  targetRole: string
  targetRoleSlug: string
  matchPercentage: number
  totalRequired: number
  totalDemonstrated: number
  totalMissing: number
  steps: RoleGapStep[]
}

// -----------------------------------------------------------------------------
// 3. RESUME -> OPPORTUNITY COMPARISON
// -----------------------------------------------------------------------------

export interface ResumeOpportunityMatchItem {
  item: string
  evidence: string
  source: "skills" | "projects" | "resume"
  confidence: "high" | "medium"
}

export interface ResumeOpportunityGapItem {
  requirement: string
  gapExplanation: string
  importance: "critical" | "preferred"
}

export interface ResumeOpportunityImprovement {
  category: "resume" | "project" | "skill" | "interview"
  title: string
  suggestion: string
  actionHref?: string
  priority: "high" | "medium" | "low"
}

export interface ResumeOpportunityComparison {
  opportunityId: string
  opportunityTitle: string
  organization: string
  overallFitScore: number // 0-100
  strongMatches: ResumeOpportunityMatchItem[]
  missingEvidence: ResumeOpportunityGapItem[]
  recommendedImprovements: ResumeOpportunityImprovement[]
  antiFabricationNotice: string
}

// -----------------------------------------------------------------------------
// 4. APPLICATION PREPARATION (4 PILLARS)
// -----------------------------------------------------------------------------

export interface ResumeBulletTailoring {
  originalClaim: string
  optimizedBullet: string
  basisInFact: string // Strictly traceable fact from user profile/project
}

export interface ApplicationPreparationKit {
  opportunityId: string
  opportunityTitle: string
  organization: string

  // Pillar 1: Resume Preparation
  resumePrep: {
    tailoredBulletPoints: ResumeBulletTailoring[]
    missingKeywords: string[]
    antiFabricationGuarantee: string
  }

  // Pillar 2: Project Preparation
  projectPrep: {
    recommendedProjectsToHighlight: PortfolioProjectSignal[]
    suggestedCapstonesToBuild: Array<{
      title: string
      reason: string
      href: string
    }>
  }

  // Pillar 3: Skill Preparation
  skillPrep: {
    quickBridges: Array<{
      skill: string
      actionTitle: string
      durationMinutes: number
      href: string
    }>
  }

  // Pillar 4: Interview Preparation
  interviewPrep: {
    targetedQuestions: Array<{
      id: string
      question: string
      category: "technical" | "system-design" | "behavioral"
      purpose: string
      hint: string
      sampleResponseOutline: string
    }>
  }

  // Strict User Control & Non-Automatic Application Guardrail
  userApprovalGate: {
    isUserApproved: boolean
    userControlsSubmission: true
    disclaimer: string
  }
}

// -----------------------------------------------------------------------------
// 5. TARGETED INTERVIEW PRACTICE GENERATOR
// -----------------------------------------------------------------------------

export interface InterviewPracticeQuestion {
  id: string
  prompt: string
  category: "technical" | "system-design" | "coding" | "behavioral"
  difficulty: "junior" | "intermediate" | "advanced"
  targetedSkillOrGap: string
  suggestedFramework: string
  evaluationChecklist: string[]
}

export interface InterviewPracticeSession {
  id: string
  targetRole: string
  opportunityName?: string
  studentWeaknesses: string[]
  focusWeaknesses?: string[]
  questions: InterviewPracticeQuestion[]
  createdAt: string
}
