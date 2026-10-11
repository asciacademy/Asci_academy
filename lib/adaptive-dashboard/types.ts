/**
 * ASCI ACADEMY — PHASE 8: ADAPTIVE DASHBOARD & CONTINUOUS OPTIMIZATION
 * Core Types & Data Contracts
 *
 * Enforces:
 * 1. Legitimate user signals without over-tracking (zero telemetry bloat).
 * 2. Adaptive priority with recency multipliers, practice momentum, and deadline urgency.
 * 3. Transparent "Why am I seeing this?" explainability.
 * 4. User feedback controls (Useful, Not relevant, Already know this, Not interested, Save).
 * 5. Safe A/B testing infrastructure (strictly never tests essential navigation).
 * 6. Authentic student progress metrics (no click-farming or vanity session duration).
 */

export interface CourseProgressSignal {
  courseId: string
  title: string
  progressPercent: number
  lastLessonCompleted?: string
  topic?: string
  updatedAt: string
}

export interface LessonCompletionSignal {
  lessonId: string
  lessonTitle: string
  courseId: string
  courseTitle: string
  topic: string
  completedAt: string
}

export interface PracticeCompletionSignal {
  problemId: string
  title: string
  topic: string
  difficulty: "Easy" | "Medium" | "Hard"
  completedAt: string
}

export interface ProjectActivitySignal {
  projectId: string
  title: string
  topic: string
  status: "planning" | "in_progress" | "review" | "completed"
  updatedAt: string
}

export interface SavedOpportunitySignal {
  id: string
  title: string
  organization: string
  type: string
  deadline?: string
  savedAt: string
}

export interface DismissedRecommendationSignal {
  id: string
  type: string
  title: string
  topic?: string
  dismissedCount: number
  lastDismissedAt: string
}

export interface ApplicationSignal {
  id: string
  opportunityId: string
  title: string
  organization: string
  status: "draft" | "applied" | "interviewing" | "offered" | "rejected"
  appliedAt: string
  deadline?: string
}

export interface DeadlineProximitySignal {
  id: string
  title: string
  type: "opportunity" | "application" | "assessment"
  deadline: string
  hoursRemaining: number
  isUrgent: boolean // <= 72 hours
  isExpired: boolean // <= 0 hours
}

export interface LoginFrequencySignal {
  streakDays: number
  totalVisits: number
  lastLoginAt: string
  daysSinceLastActive: number
}

/**
 * 11 Legitimate signals specified by Phase 8 (Strictly no over-tracking)
 */
export interface StudentInteractionSignals {
  courseProgress: CourseProgressSignal[]
  lessonCompletions: LessonCompletionSignal[]
  practiceCompletions: PracticeCompletionSignal[]
  projectActivities: ProjectActivitySignal[]
  savedOpportunities: SavedOpportunitySignal[]
  dismissedRecommendations: DismissedRecommendationSignal[]
  applications: ApplicationSignal[]
  careerGoal: string
  timeAvailabilityHours: number // e.g. 8-10 hours/week
  loginFrequency: LoginFrequencySignal
  deadlineProximity: DeadlineProximitySignal[]
}

/**
 * 5 Phase 8 Feedback Actions
 */
export type FeedbackAction =
  | "Useful"
  | "Not relevant"
  | "Already know this"
  | "Not interested"
  | "Save"

export interface AdaptiveFeedbackRecord {
  id: string
  itemId: string
  itemType: "project" | "course" | "practice" | "opportunity" | "application"
  itemTitle: string
  topic?: string
  feedback: FeedbackAction
  timestamp: string
}

/**
 * Transparent "Why am I seeing this?" reasoning
 */
export interface ExplainabilityBreakdown {
  headline: string
  primaryReason: string
  signalsUsed: string[]
  reasonsList: [string, string, string] | string[]
  calculatedScore: number
  recencyBoost?: string
  deadlineUrgency?: string
  practiceMomentum?: string
}

/**
 * An adaptively prioritized recommendation entity
 */
export interface AdaptiveRecommendation {
  id: string
  type: "project" | "course" | "practice" | "opportunity" | "application"
  title: string
  subtitle: string
  topic: string
  baseScore: number // 0 - 100
  recencyMultiplier: number // e.g., 2.5 if directly connected to recent completion
  deadlineMultiplier: number // e.g., 2.0 if closing within 72h; 0 if expired
  practiceMultiplier: number // e.g., 1.8 if student has active practice habit
  feedbackMultiplier: number // e.g., 0.1 if ignored/dismissed/not interested
  finalScore: number // calculated dynamically
  whyAmISeeingThis: ExplainabilityBreakdown
  actionLabel: string
  actionHref: string
  deadline?: string
  urgencyBadge?: string
  estimatedMinutes: number
  matchScore: number
  tags: string[]
}

/**
 * Safe A/B Experimentation Interfaces
 */
export type ABExperimentId =
  | "cta_wording"
  | "section_ordering"
  | "recommendation_count"
  | "layout_density"
  | "onboarding_flow"

export interface ABExperimentVariant {
  id: string
  label: string
  config: Record<string, any>
}

export interface ABExperimentDefinition {
  id: ABExperimentId
  name: string
  hypothesis: string
  targetMetric: string
  variants: ABExperimentVariant[]
  isNavigation: false // Guarantees essential navigation is never randomized
}

/**
 * Student Progress Success Metrics
 * Strictly excludes vanity clicks, session duration, or card view counts
 */
export interface StudentProgressMetrics {
  timeToFirstUsefulActionMs?: number
  learningCompletionsCount: number
  practiceCompletionsCount: number
  projectCompletionsCount: number
  opportunitySavesCount: number
  applicationsSubmittedCount: number
  skillsProgressedCount: number
  returningUserStreak: number
  overallProgressScore: number
  nonVanityDeclaration: string
}
