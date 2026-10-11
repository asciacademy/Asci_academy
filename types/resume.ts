/**
 * Types for Resume Intelligence & Career Optimization Platform
 * Domain model for structured resume documents, blocks, and items.
 */

export interface BulletAnalysis {
  impact: "Strong" | "Medium" | "Weak"
  specificity: "High" | "Medium" | "Low"
  technicalDepth: "Strong" | "Moderate" | "Basic"
  quantification: "Present" | "Partial" | "Missing"
  detectedMetrics: string[]
  missingSignalRationale?: string
  suggestedRewrite?: string
  userPromptForMetric?: string
  actionVerbs: string[]
  technologiesUsed: string[]
}

export interface ResumeBullet {
  id: string
  text: string
  analysis?: BulletAnalysis
}

export interface ResumeContact {
  fullName: string
  headline: string
  email: string
  phone: string
  location: string
  linkedin: string
  github: string
  portfolio?: string
}

export interface ResumeExperienceItem {
  id: string
  company: string
  role: string
  location?: string
  startDate: string
  endDate: string
  isCurrent: boolean
  bullets: ResumeBullet[]
  technologies: string[]
}

export interface ResumeProjectItem {
  id: string
  name: string
  context: string
  role?: string
  startDate?: string
  endDate?: string
  url?: string
  githubUrl?: string
  bullets: ResumeBullet[]
  technologies: string[]
  impactMetric?: string
}

export interface ResumeEducationItem {
  id: string
  institution: string
  degree: string
  field: string
  graduationYear: string
  gpa?: string
  coursework: string[]
  honours: string[]
}

export interface ResumeSkillsCategory {
  id: string
  categoryName: string
  skills: string[]
}

export interface ResumeCertificationItem {
  id: string
  name: string
  issuer: string
  issueDate: string
  credentialUrl?: string
  verified: boolean
}

export interface ResumeAchievementItem {
  id: string
  title: string
  context: string
  year: string
  impact: string
}

export interface ResumePublicationItem {
  id: string
  title: string
  venue: string
  year: string
  url?: string
}

export interface ResumeLeadershipItem {
  id: string
  title: string
  organization: string
  dates: string
  bullets: ResumeBullet[]
}

export interface ResumeOpenSourceItem {
  id: string
  repo: string
  role: string
  contributions: string
  url: string
}

export type ResumeSectionKey =
  | "contact"
  | "summary"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "certifications"
  | "achievements"
  | "publications"
  | "leadership"
  | "openSource"

export interface ResumeDocument {
  id: string
  versionId: string
  name: string
  versionTag: string
  updatedAt: string
  targetRole: string
  targetCompany: string
  templateId: string
  contact: ResumeContact
  summary: string
  experience: ResumeExperienceItem[]
  projects: ResumeProjectItem[]
  education: ResumeEducationItem[]
  skills: ResumeSkillsCategory[]
  certifications: ResumeCertificationItem[]
  achievements: ResumeAchievementItem[]
  publications: ResumePublicationItem[]
  leadership: ResumeLeadershipItem[]
  openSource: ResumeOpenSourceItem[]
  sectionOrder: ResumeSectionKey[]
  sectionVisibility: Record<ResumeSectionKey, boolean>
}

export interface ResumeVersionSummary {
  id: string
  versionTag: string
  name: string
  targetRole: string
  targetCompany: string
  updatedAt: string
  atsScore: number
  jobMatchScore: number
  impactScore: number
  changesSummary: string[]
  document: ResumeDocument
}

export interface VersionDiffResult {
  sourceVersion: string
  targetVersion: string
  atsScoreDelta: number
  jobMatchScoreDelta: number
  impactScoreDelta: number
  addedHighlights: string[]
  removedHighlights: string[]
  summaryChanges: string
}
