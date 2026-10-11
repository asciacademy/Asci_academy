/**
 * ASCI Application Preparation Assistant - Normalized Application Model
 * Single canonical data structure with strict isolation from source-specific ATS schemas.
 */

import type { ResumeVersion } from "@/lib/resume-optimizer/types"

export type ApplicationSourceType =
  | "greenhouse"
  | "lever"
  | "workday"
  | "ashby"
  | "unstop"
  | "direct"

export interface OpportunityHeader {
  id: string
  company: string
  companyLogo?: string
  role: string
  roleCategory: "ai" | "backend" | "frontend" | "general"
  deadline: string
  location: string
  workMode: "Remote" | "Hybrid" | "On-site"
  source: ApplicationSourceType
  sourceName: string
  applicationUrl: string
  compensation?: string
  requiredSkills: string[]
  preferredSkills: string[]
  description: string
  requirements: string[]
}

export interface CandidateInformation {
  firstName: string
  lastName: string
  fullName: string
  email: string
  phone: string
  location: string
  linkedinUrl: string
  githubUrl: string
  portfolioUrl: string
  headline: string
}

export interface RecommendedResumeSection {
  recommendedVersionId: string
  recommendedVersionName: string
  selectedVersionId: string
  selectedVersionName: string
  recommendationReason: string
  matchScore: number
  matchedSkills: string[]
  missingSkills: string[]
}

export interface TailoredCoverLetter {
  draftText: string
  tailoredForCompany: string
  tailoredForRole: string
  verifiedFactsUsed: string[]
  isEdited: boolean
  wordCount: number
}

export interface ProfileQuestionItem {
  id: string
  question: string
  category: "background" | "why_company" | "technical_depth" | "compensation_availability"
  suggestedAnswer: string
  userAnswer: string
  sourceFactTrace: string
  isAccepted: boolean
}

export interface ScreeningQuestionItem {
  id: string
  question: string
  type: "text" | "choice" | "boolean" | "number"
  options?: string[]
  suggestedAnswer: string
  userAnswer: string
  sourceFactTrace: string
  required: boolean
}

export interface NormalizedEducationItem {
  institution: string
  degree: string
  field: string
  graduationYear: number | string
  gpa?: string
}

export interface NormalizedExperienceItem {
  company: string
  role: string
  dates: string
  highlights: string[]
  technologies: string[]
}

export interface ApplicationDeclarations {
  legallyAuthorized: boolean
  requiresSponsorship: boolean
  earliestStartDate: string
  noticePeriod: string
  workModePreference: "remote" | "hybrid" | "onsite"
  acknowledgementAgreed: boolean
  electronicSignature: string
}

export interface ReadyChecklist {
  resumeSelected: boolean
  coverLetterReady: boolean
  profileAnswered: boolean
  screeningAnswered: boolean
  declarationsAgreed: boolean
}

export interface NormalizedApplication {
  id: string
  opportunityId: string
  opportunity: OpportunityHeader
  candidateInformation: CandidateInformation
  resume: RecommendedResumeSection
  coverLetter: TailoredCoverLetter
  education: NormalizedEducationItem[]
  experience: NormalizedExperienceItem[]
  skills: {
    matched: string[]
    additional: string[]
  }
  profileQuestions: ProfileQuestionItem[]
  screeningAnswers: ScreeningQuestionItem[]
  declarations: ApplicationDeclarations
  readyChecklist: ReadyChecklist
  isReadyForSubmission: boolean
  reviewedByCandidate: boolean
  reviewTimestamp?: string
  status: "in_progress" | "ready_for_review" | "reviewed_and_ready" | "exported"
  createdAt: string
  updatedAt: string
}
