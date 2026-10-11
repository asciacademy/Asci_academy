/**
 * ASCI Academy - Genuine Personalization Data Models & Contracts
 * 
 * Strict non-hallucinatory personalization engine derived from:
 * - Profile & Career Goal
 * - Skills & Experience
 * - Education & Location
 * - Interests & Opportunity Preferences
 * - Course Activity & Learning History
 * - Search History & Saved Items
 * - Application History & Deadlines
 */

export type ExperienceLevel = "internship" | "entry-level" | "experienced"

export type OpportunityCategory =
  | "courses"
  | "jobs"
  | "internships"
  | "hackathons"
  | "competitions"
  | "events"

export interface UserEducation {
  degree: string
  field: string
  institution: string
  graduationYear: number
}

export interface LearningHistoryEntry {
  courseId: string
  courseTitle: string
  slug: string
  progress: number // 0-100
  lastLessonTitle: string
  lastActiveAt: string
  completedLessons: number
  totalLessons: number
}

export interface SavedItemEntry {
  id: string
  title: string
  type: "opportunity" | "course" | "project"
  savedAt: string
}

export interface ApplicationHistoryEntry {
  id: string
  org: string
  role: string
  status:
    | "Saved"
    | "Preparing"
    | "Applied"
    | "In Review"
    | "Technical Assessment"
    | "Interview"
    | "Offer"
    | "Rejected"
  deadline?: string
  lastUpdate: string
  nextAction?: string
}

export interface SearchHistoryEntry {
  query: string
  category?: string
  searchedAt: string
}

/**
 * 1. Comprehensive User Profile Signals
 */
export interface UserProfileSignals {
  userId: string
  userName: string
  careerGoal: string
  skills: string[]
  experience: ExperienceLevel
  education?: UserEducation
  interests: string[]
  preferredLocations: string[]
  preferredOpportunityTypes: OpportunityCategory[]
  learningHistory: LearningHistoryEntry[]
  savedItems: SavedItemEntry[]
  applicationHistory: ApplicationHistoryEntry[]
  searchHistory: SearchHistoryEntry[]
  updatedAt: string
}

/**
 * 2. Configurable Relevance Weights
 */
export interface RelevanceWeights {
  skillMatch: number      // default 0.25
  careerMatch: number     // default 0.20
  interestMatch: number   // default 0.15
  educationMatch: number  // default 0.10
  experienceMatch: number // default 0.10
  locationMatch: number   // default 0.08
  behaviorMatch: number   // default 0.07
  recency: number         // default 0.05
}

export const DEFAULT_RELEVANCE_WEIGHTS: RelevanceWeights = {
  skillMatch: 0.25,
  careerMatch: 0.20,
  interestMatch: 0.15,
  educationMatch: 0.10,
  experienceMatch: 0.10,
  locationMatch: 0.08,
  behaviorMatch: 0.07,
  recency: 0.05,
}

/**
 * 3. Candidate Recommendation Item
 */
export interface CandidateItem {
  id: string
  category: OpportunityCategory
  title: string
  subtitle: string
  organization: string
  type: string
  location: string
  requiredSkills: string[]
  targetRoles: string[]
  interests: string[]
  experienceLevel: ExperienceLevel | "any"
  deadline?: string
  dueDays?: number
  actionHref: string
  actionLabel: string
  tags: string[]
  featured?: boolean
}

export interface ScoredRecommendation extends CandidateItem {
  matchScore: number // 0-100
  reason: string     // Natural language reason: "Because you're learning Python", "Matches your AI/ML interests", etc.
  breakdown: {
    skillScore: number
    careerScore: number
    interestScore: number
    educationScore: number
    experienceScore: number
    locationScore: number
    behaviorScore: number
    recencyScore: number
  }
}

/**
 * 4. Dynamic Dashboard Widget System
 */
export type DashboardWidgetType =
  | "greeting"
  | "next-action"
  | "continue-learning"
  | "application-deadline"
  | "relevant-opportunities"
  | "recent-applications"
  | "career-progress"
  | "skills"
  | "resume"
  | "community"
  | "profile-completion"

export interface DashboardWidget<T = any> {
  id: string
  type: DashboardWidgetType
  priority: number // Higher number = visually prominent
  visibility: boolean
  data: T
}

/**
 * 5. Continuous Personalization & Behavioral Learning Models
 */
export interface SuggestedGoalShift {
  currentGoal: string
  suggestedGoal: string
  engagedCount: number
  ignoredCount: number
  reason: string
  detectedAt: string
}

export interface LearnedAffinities {
  roleWeights: Record<string, number>
  skillWeights: Record<string, number>
  companyWeights: Record<string, number>
  preferredLocations: string[]
  preferredWorkModes: string[]
  dismissedOpportunityIds: string[]
  appliedOpportunityIds: string[]
  roleIgnoreCounts: Record<string, number>
  roleEngagementCounts: Record<string, number>
  suggestedGoalShift: SuggestedGoalShift | null
  totalActionsCount: number
  lastActiveAt: string
  difficultyPreference?: "introductory" | "intermediate" | "advanced"
}

export type BehaviorEventType =
  | "course_completed"
  | "course_viewed"
  | "lesson_completed"
  | "dsa_problem_solved"
  | "dsa_topic_practiced"
  | "project_completed"
  | "project_viewed"
  | "opportunity_viewed"
  | "opportunity_saved"
  | "opportunity_bookmarked"
  | "opportunity_applied"
  | "opportunity_dismissed"
  | "search_performed"
  | "company_saved"

export interface BehaviorEvent {
  id: string
  type: BehaviorEventType
  timestamp: string
  entityId: string
  title: string
  category?: string
  roleRelated?: string
  skills?: string[]
  company?: string
  metadata?: Record<string, any>
}

export type RecommendationFeedbackReason =
  | "Not interested"
  | "Not relevant"
  | "Already applied"
  | "Wrong role"
  | "Too advanced"
  | "Too far away"

export const ALL_FEEDBACK_REASONS: RecommendationFeedbackReason[] = [
  "Not interested",
  "Not relevant",
  "Already applied",
  "Wrong role",
  "Too advanced",
  "Too far away",
]

export interface FeedbackRecord {
  id: string
  opportunityId: string
  opportunityTitle: string
  company: string
  role: string
  category?: string
  reason: RecommendationFeedbackReason
  timestamp: string
}

export interface PersonalizationState {
  version: number
  affinities: LearnedAffinities
  eventsHistory: BehaviorEvent[]
  feedbackHistory: FeedbackRecord[]
  searchesHistory: string[]
  savedCompanies: string[]
  lastResetAt: string | null
}

export interface WhySeeingThisTrigger {
  type: string
  title: string
  description: string
  evidence?: string
}

export interface WhySeeingThisDetail {
  headline?: string
  primaryReason?: string
  opportunityId?: string
  opportunityTitle?: string
  triggers: WhySeeingThisTrigger[]
  overallScore?: number
  transparencyNotice?: string
  matchedProfile?: {
    targetRole?: string
    completedCourses?: string[]
    dsaTopics?: string[]
    matchedSkills?: string[]
    workModeOrLocation?: string
  }
}

