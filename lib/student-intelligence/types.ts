/**
 * ASCI Academy - Student Intelligence & Personalization Foundation
 * Phase 1-9 Master Type Definitions
 */

export type StudentState =
  | "NEW_USER"
  | "ONBOARDING"
  | "EXPLORING"
  | "LEARNING"
  | "PRACTICING"
  | "BUILDING"
  | "CAREER_PREPARATION"
  | "JOB_SEARCH"
  | "APPLICATION_ACTIVE"
  | "INACTIVE"
  | "RETURNING"

export type NextActionType =
  | "CONTINUE_LESSON"
  | "SOLVE_PROBLEM"
  | "REVIEW_TOPIC"
  | "START_PROJECT"
  | "FIX_SKILL_GAP"
  | "ATTEND_CLASS"
  | "APPLY_JOB"
  | "PREPARE_INTERVIEW"
  | "UPDATE_RESUME"
  | "BUILD_PORTFOLIO"
  | "COMPLETE_PROFILE"

export type ExperienceTarget = "internship" | "entry-level" | "experienced"

export type RemotePreference = "remote" | "hybrid" | "in-office" | "flexible"

export type LearningStyle = "project-based" | "theory-first" | "interactive-challenges"

export interface CanonicalSkillDefinition {
  skill_id: string
  name: string
  category: "Programming" | "Web" | "Backend" | "Databases" | "Cloud & DevOps" | "AI/ML" | "Tools & Methods" | "Core CS"
  description: string
  prerequisites: string[]
  related_skills: string[]
  difficulty: "Beginner" | "Intermediate" | "Advanced"
}

export interface SkillEvidenceItem {
  type: "lesson" | "quiz" | "assessment" | "challenge" | "project" | "certificate" | "interview" | "competition"
  title: string
  weight: number // 0-100 impact
  date: string
}

export interface SkillEvidenceRecord {
  skillName: string
  overallMastery: number // 0-100 confidence-weighted
  breakdown: {
    courseEvidence: number // 20%
    practiceEvidence: number // 30%
    projectEvidence: number // 35%
    assessmentEvidence: number // 15%
  }
  evidenceList: SkillEvidenceItem[]
}

export interface GoalSkillGraphNode {
  goal: string
  pathway: {
    stage: number
    skill: string
    category: string
    whyRequired: string
    prerequisite?: string
    learningSlug?: string
    practiceTopic?: string
  }[]
}

export interface RecommendationObject {
  id: string
  type: "course" | "lesson" | "practice" | "project" | "opportunity" | "resume" | "milestone"
  title: string
  description: string
  reason: string // Mandatory: Explains why this is recommended right now
  matchScore: number // 0-100
  priority: number // Lower number = higher priority
  estimatedMinutes: number
  skillImpact: string[]
  careerImpact: string
  deadline?: string
  requiredSkills: string[]
  missingSkills: string[]
  source: string
  actionHref: string
  actionLabel: string
  createdAt: string
  expiresAt?: string
  isSaved?: boolean
  isDismissed?: boolean
}

export interface NextBestAction {
  type: NextActionType
  title: string
  subtitle: string
  reason: string // Explains why this single action is prioritized
  estimatedMinutes: number
  actionHref: string
  actionLabel: string
  secondaryLabel?: string
  secondaryHref?: string
  badge: string
}

export interface StudentProfileModel {
  id: string
  user_id: string

  // Career Goal
  career_goal: string
  target_roles: string[]
  target_companies: string[]
  target_industries: string[]
  target_locations: string[]
  remote_preference: RemotePreference
  experience_level: ExperienceTarget

  // Learning Goals & Style
  learning_goals: string[]
  weekly_learning_hours: number
  preferred_learning_style: LearningStyle

  // Skills & Evidence
  skills: string[]
  skill_evidence: Record<string, SkillEvidenceRecord>
  interests: string[]

  // Roadmap & Milestones
  current_roadmap: string
  current_milestone: {
    title: string
    completedItems: number
    totalItems: number
    nextItem: string
    previousItem?: string
    nearbyMilestones?: Array<{
      id: string
      title: string
      status: "completed" | "current" | "upcoming"
      progress?: string
    }>
  }

  // Activity & Progress
  active_courses: Array<{
    id: string
    title: string
    slug: string
    progress: number
    currentLesson: string
    estimatedMinutesRemaining: number
    brand?: string
  }>
  completed_courses: Array<{
    id: string
    title: string
    slug: string
    completedAt: string
  }>
  practice_history: Array<{
    id: string
    topic: string
    difficulty: string
    solvedAt: string
  }>
  project_history: Array<{
    id: string
    title: string
    status: "in-progress" | "completed"
    githubUrl?: string
    demoUrl?: string
    technologies: string[]
  }>

  // Portfolios & Pipelines
  resume_status: "none" | "uploaded" | "analyzed" | "optimized"
  resume_filename?: string
  github_status: "disconnected" | "connected"
  portfolio_status: "empty" | "in-progress" | "verified"

  applications: Array<{
    id: string
    role: string
    company: string
    status: "Saved" | "Preparing" | "Applied" | "Assessment" | "Interview" | "Offer" | "Rejected"
    deadline?: string
    lastUpdated: string
    notes?: string
  }>
  saved_opportunities: string[]

  // Temporal & Engagement Signals
  last_active_at: string
  current_streak: number
  weekly_goal: {
    targetMinutes: number
    completedMinutes: number
    targetTasks: number
    completedTasks: number
  }
  weekly_progress: number // % (0-100)
  onboarding_completed?: boolean
  roadmap_status?: "active" | "paused" | "completed"
  dismissed_recommendations?: string[]
  saved_recommendations?: string[]
  irrelevant_recommendations?: string[]

  created_at: string
  updated_at: string
}

export interface TodayTaskItem {
  id: string
  title: string
  type: "lesson" | "practice" | "project" | "application" | "review"
  durationMinutes: number
  completed: boolean
  actionHref: string
}

export interface SkillGapItem {
  skill: string
  category: string
  reason: string
  priority: "high" | "medium"
  closesForRoles: string[]
  learningHref?: string
}

export interface PersonalizedDashboardData {
  studentState: StudentState
  careerGoal: string
  contextHeadline: string
  currentMilestone: {
    title: string
    completedItems: number
    totalItems: number
    nextItem: string
    previousItem?: string
    nearbyMilestones?: Array<{
      id: string
      title: string
      status: "completed" | "current" | "upcoming"
      progress?: string
    }>
  } | null
  nextAction: NextBestAction
  todayTasks: TodayTaskItem[]
  todaySummary: {
    totalMinutes: number
    completedTasks: number
    totalTasks: number
  }
  skillGaps: SkillGapItem[]
  recommendedLearning: RecommendationObject[]
  recommendedPractice: RecommendationObject[]
  recommendedProjects: RecommendationObject[]
  recommendedOpportunities: Array<{
    id: string
    organization: string
    role: string
    deadline: string
    location: string
    reward: string
    matchScore: number
    matchReason: string
    verified: boolean
    href: string
    type?: string
    whyReason?: string
    missingSkills?: string[]
    logo?: string
  }>
  upcomingDeadlines: Array<{
    id: string
    title: string
    organization: string
    deadline: string
    daysRemaining: number
    type: "application" | "hackathon" | "assessment"
    actionHref: string
  }>
  weeklyPlan: {
    targetHours: number
    progressHours: number
    percent: number
    daysActive: number
    learningTimeText?: string
    practiceProblemsCount?: number
    projectsMilestoneCount?: number
    careerApplicationsCount?: number
  }
  inactiveStateInfo?: {
    lastLesson: string
    newOpportunitiesCount: number
    newProjectsCount: number
    upcomingDeadlinesCount: number
  }
  profileStrength: number // 0-100
  careerReadiness: number // 0-100
  sectionOrder: string[] // Adaptive section priority based on studentState
}
