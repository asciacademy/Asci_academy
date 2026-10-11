/**
 * ASCI Resume Analyzer - TypeScript Type Definitions
 * Structured extraction, categorized skills, and quality evaluation models.
 */

export interface ParsedPersonalInfo {
  name: string
  email?: string
  phone?: string
  location?: string
  linkedIn?: string
  linkedin?: string
  gitHub?: string
  github?: string
  portfolio?: string
  headline?: string
}

export interface ParsedEducation {
  institution: string
  degree?: string
  field?: string
  graduationYear?: number | string
  gpa?: string
  rawText?: string
}

export interface ParsedExperience {
  company: string
  role: string
  dates?: string
  responsibilities: string[]
  achievements: string[]
  technologies: string[]
}

export interface ParsedProject {
  name: string
  description: string
  technologies: string[]
  links: string[]
  impact?: string
}

export interface CategorizedSkills {
  languages: string[]
  frameworks: string[]
  databases: string[]
  cloud: string[]
  devops: string[]
  devOps?: string[]
  ai_ml: string[]
  aiMl?: string[]
  tools: string[]
  soft_skills: string[]
  softSkills?: string[]
}

export interface ParsedCertification {
  certification: string
  issuer?: string
  date?: string
  credentialUrl?: string
}

export interface StructuredResumeData {
  personal: ParsedPersonalInfo
  education: ParsedEducation[]
  experience: ParsedExperience[]
  projects: ParsedProject[]
  skills: CategorizedSkills
  certifications: ParsedCertification[]
  rawTextLength?: number
}

export type QualityScoreLevel = "exceptional" | "strong" | "adequate" | "needs_attention"

export interface QualityMetric {
  name: string
  score: number // 0-100
  weight: number
  level: QualityScoreLevel
  observation: string
}

export interface VagueStatementFinding {
  originalText: string
  foundPhrase?: string
  reason: string
  suggestedRewrite: string
  recommendedReplacement?: string
  section: string
}

export interface PotentialAtsIssue {
  severity: "high" | "moderate" | "advisory"
  issue: string // Stamped with "Potential ATS issue"
  category?: string
  recommendation: string
}

export interface ImprovementArea {
  id: string
  category: "Measurable Impact" | "Clarity & Verbs" | "Technical Depth" | "Structure & Formatting"
  observation: string
  recommendation: string
}

export interface MissingSignal {
  title?: string
  domainOrRole: string
  signal: string
  explanation: string
  recommendation: string
}

export interface ResumeFactVsRecommendation {
  type: "fact" | "recommendation"
  category: string
  title: string
  detail: string
}

export interface ResumeQualityReport {
  overallScore: number // 0-100
  overallLevel: QualityScoreLevel
  metrics: {
    completeness: QualityMetric
    structure: QualityMetric
    clarity: QualityMetric
    technicalRelevance: QualityMetric
    measurableImpact: QualityMetric
    atsReadability: QualityMetric
  }
  dimensions: {
    completeness: QualityMetric
    structure: QualityMetric
    clarity: QualityMetric
    technicalRelevance: QualityMetric
    measurableImpact: QualityMetric
    atsReadability: QualityMetric
  }
  quantifiedAchievementsCount: number
  vagueStatements: VagueStatementFinding[]
  potentialAtsIssues: PotentialAtsIssue[]
  missingSections: string[]
  duplicateSkills: string[]
  improvementAreas: ImprovementArea[]
  missingSignals: MissingSignal[]
  factsVsRecommendations: ResumeFactVsRecommendation[] & {
    resumeFacts?: ResumeFactVsRecommendation[]
    asciRecommendations?: ResumeFactVsRecommendation[]
  }
}

export interface CourseRecommendation {
  id: string
  title: string
  slug: string
  category: string
  level: string
  duration: string
  skillsCovered: string[]
  matchReason: string
  gapFilled: string
  actionHref: string
}

export interface CertificateRecommendation {
  id: string
  title: string
  issuer: string
  targetRoles: string[]
  matchScore: number
  matchReason: string
  skillsValidated: string[]
  actionHref: string
}

export interface OpportunityRecommendation {
  id: string
  title: string
  organization: string
  type: "Job" | "Internship"
  location: string
  matchScore: number
  matchReason: string
  requiredSkills: string[]
  matchedSkills: string[]
  missingSkills: string[]
  deadline?: string
  actionHref: string
  actionLabel: string
}

export interface ResumeRecommendations {
  targetCareerTrajectory: string
  primarySkillGaps: string[]
  courses: CourseRecommendation[]
  certifications: CertificateRecommendation[]
  jobs: OpportunityRecommendation[]
  internships: OpportunityRecommendation[]
}

export interface ResumeAnalysisResult {
  id?: string
  filename: string
  fileType: "pdf" | "docx" | "txt"
  fileSizeBytes: number
  extractedProfile: StructuredResumeData
  qualityReport: ResumeQualityReport
  recommendations: ResumeRecommendations
  analyzedAt: string
}
