/**
 * ASCI Career Intelligence System — Domain Types
 * Connects Resume + Skills + Courses + Projects + Jobs + Internships + Career Progress.
 */

export type SkillProficiencyLevel =
  | "not_detected"
  | "weak_evidence"
  | "developing"
  | "proficient"
  | "strong_evidence"

export interface CareerSkillItem {
  id: string
  name: string
  category: "Language" | "Backend" | "Cloud" | "Distributed Systems" | "Database" | "Architecture" | "DevOps"
  level: SkillProficiencyLevel
  evidenceNote: string
  associatedCourses?: string[]
  associatedProjects?: string[]
  jobDemandFrequency: number // e.g. appears in 14 target jobs
}

export interface CareerReadinessOverview {
  overallScore: number // e.g. 82
  monthlyChange: number // e.g. +8
  targetRole: string
  targetCompany: string
  dimensions: {
    resume: number // e.g. 91
    skills: number // e.g. 78
    projects: number // e.g. 84
    experience: number // e.g. 62
    jobMatch: number // e.g. 86
    interview: number // e.g. 71
  }
}

export interface NextBestAction {
  id: string
  title: string
  category: "course" | "project" | "resume" | "application"
  rationale: string
  evidenceStat: string
  estimatedTime: string
  actionHref: string
  actionLabel: string
  priority: "CRITICAL" | "HIGH" | "STRATEGIC"
}

export interface TopImprovementItem {
  id: string
  rank: number
  title: string
  whyItMatters: string
  actionLabel: string
  actionHref?: string
}

export interface PositiveInsight {
  id: string
  title: string
  description: string
  evidence: string
  category: "Technical Depth" | "Project Selection" | "Keyword Alignment" | "Action Verbs" | "ATS Structure"
}

export interface NegativeRiskInsight {
  id: string
  severity: "HIGH IMPACT" | "MEDIUM" | "ADVISORY"
  title: string
  observation: string
  whyItMatters: string
  evidence: string
  suggestedAction: string
  quickActionLabel: string
  targetSection?: string
}

export interface ResumeTimelineEvent {
  id: string
  dateLabel: string // "Today", "2 days ago", "1 week ago"
  type: "addition" | "completion" | "warning" | "improvement"
  title: string
  description: string
  metricDelta?: string
}

export interface ResumeChangeComparison {
  previousVersionTag: string
  currentVersionTag: string
  metrics: {
    ats: { before: number; after: number }
    technicalRelevance: { before: number; after: number }
    jobMatch: { before: number; after: number }
    impact: { before: number; after: number }
  }
  improvements: string[]
  newRisks: string[]
  overallRecommendation: string
  nextHighestValueStep: string
}

export interface RecommendedCourseItem {
  id: string
  slug: string
  title: string
  priorityScore: number // Job Demand × Skill Gap × Career Relevance × Student Level × Target Role
  relevance: "HIGH" | "CRITICAL" | "STRATEGIC"
  whyRecommended: string
  estimatedHours: number
  skillsTaught: string[]
  actionHref: string
  resumeConnectSuggestion?: {
    courseName: string
    skillsToSync: string[]
    recommendedBulletAddition: string
  }
}

export interface RecommendedProjectItem {
  id: string
  title: string
  tagline: string
  category: string
  skillsDeveloped: string[]
  careerValueStars: number // 1-5
  suitableForRoles: string[]
  whyRecommended: string
  milestonesCount: number
  estimatedHours: string
  actionHref: string
  sampleResumeBullet: string
}

export interface MatchedJobOpportunity {
  id: string
  title: string
  company: string
  location: string
  workMode: "remote" | "hybrid" | "onsite"
  compensation: string
  matchScore: number // 0-100
  applicationReadiness: number // 0-100
  whyStrongMatch: string[]
  potentialGaps: string[]
  strategyRecommendation: "APPLY NOW + CONTINUE LEARNING" | "IMPROVE FIRST" | "READY TO APPLY"
  learningBridgingPath: {
    estimatedHours: string
    skillsToClose: string[]
    expectedCoveragePostLearning: number
  }
  deadlineDays: number
  applicantCount: number
  applyHref: string
}

export interface MatchedInternshipOpportunity {
  id: string
  title: string
  company: string
  location: string
  isRemote: boolean
  isPaid: boolean
  stipend: string
  duration: string
  fullTimeConversion: boolean
  matchScore: number // e.g. 89%
  strongMatchItems: string[]
  missingEvidenceItems: string[]
  deadlineHours: number
  isUrgent: boolean
  skillsRequired: string[]
  applyHref: string
}

export interface CareerGapMapNode {
  id: string
  name: string
  status: "mastered" | "developing" | "missing"
  evidenceLevel: string
  relatedCourses: { title: string; href: string }[]
  relatedProjects: { title: string; href: string }[]
  targetJobRelevance: string
}

export interface PersonalizedPathStep {
  step: number
  title: string
  status: "completed" | "in_progress" | "upcoming"
  skills: string[]
  estimatedTime?: string
  href?: string
}

export interface MonthlyProgressItem {
  month: string
  readinessScore: number
  skillsGained: number
  projectsCompleted: number
  resumeDelta: number
  jobMatchDelta: number
  coursesCompleted: number
}

export interface WeeklyCareerBrief {
  weekDateRange: string
  completedAchievements: string[]
  keyGapObservation: string
  recommendedNextAction: string
  actionHref: string
  alerts: {
    type: "deadline" | "high_match" | "stale_resume"
    title: string
    detail: string
    isUrgent?: boolean
  }[]
}

export interface WeeklyActionPlanDay {
  dayOfWeek: "MON" | "TUE" | "WED" | "THU" | "FRI" | "SAT" | "SUN"
  status: "done" | "next" | "planned"
  task: string
  category: "course" | "dsa" | "project" | "resume" | "apply" | "interview" | "review"
  href?: string
}

export interface CompanyIntelligenceProfile {
  companyId: string
  name: string
  logoText: string
  targetRole: string
  matchScore: number
  strongAreas: string[]
  needsImprovementAreas: string[]
  dataSource: string
  lastUpdated: string
}
