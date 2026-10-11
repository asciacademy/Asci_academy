/**
 * ============================================================================
 * ASCI ACADEMY CAREER READINESS DATA CONTRACTS (PHASE 6)
 * ============================================================================
 * 
 * Strict data contracts for:
 * 1. The 8-Stage Career Journey (LEARN → OPPORTUNITY)
 * 2. The 11 Practical Career Preparation Features
 * 3. The Prepared Candidate Proof-of-Work Dossier (Opportunity UI)
 */

export interface CareerStage {
  id: string
  stepNumber: number
  name: string
  headline: string
  explanation: string
  deliverable: string
  activationKey: "learning" | "project" | "portfolio" | "resume" | "interview" | "opportunity"
}

export type CareerFeatureCategory =
  | "evidence"
  | "resume_ats"
  | "interview_prep"
  | "market_discovery"

export interface CareerFeature {
  id: string
  title: string
  category: CareerFeatureCategory
  description: string
  concreteDeliverable: string
  iconName: string
}

export interface PreparedCandidateData {
  candidateTitle: string
  targetRole: string
  verifiedSkills: {
    name: string
    benchmark: string
    status: "verified" | "proficient"
  }[]
  productionProjects: {
    title: string
    stack: string[]
    repoUrl: string
    ciStatus: "passing"
  }[]
  portfolioDetails: {
    domain: string
    lighthouseScore: number
    caseStudiesCount: number
  }
  resumeDetails: {
    format: "LaTeX / Typst ATS-Optimized"
    atsMatchRate: number
    bulletFormula: "XYZ Metric Backed"
  }
  interviewReadiness: {
    dsaProficiency: string
    systemDesignMock: string
    behavioralScore: string
  }
}
