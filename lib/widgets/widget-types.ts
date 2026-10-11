/**
 * ASCI Academy — Extensible Modular Dashboard Widget Architecture
 * 
 * Strict contract-driven widget model supporting:
 * - Dynamic registration without hardcoded layout dependencies
 * - Feature flags: enabled | disabled | comingSoon | beta
 * - Role-based permissions: student | mentor | organization | recruiter | admin
 * - Error isolation & individual widget loading states
 * - Strategic "Coming Soon" disclosure
 */

export type WidgetRole = "student" | "mentor" | "organization" | "recruiter" | "admin"

export type WidgetFeatureFlag = "enabled" | "disabled" | "comingSoon" | "beta"

export type WidgetCategory =
  | "learning"
  | "career"
  | "opportunities"
  | "practice"
  | "network"
  | "tools"

/**
 * Standard widget identifiers for core active & future architecture-ready widgets.
 */
export type DashboardWidgetType =
  // ── Core Active Widgets ──
  | "continueLearning"
  | "nextAction"
  | "recommendations"
  | "applications"
  | "deadlines"
  | "skills"
  | "careerGoal"
  | "resume"
  // ── Architecture-Ready Future Widgets ──
  | "mentorship"
  | "mockInterview"
  | "aiInterview"
  | "assessments"
  | "codingPractice"
  | "projects"
  | "portfolio"
  | "github"
  | "linkedin"
  | "calendar"
  | "scholarships"
  | "rewards"
  | "leaderboard"
  | "studyGroups"
  | "peerGroups"
  | "careerCoach"
  | "aiResumeAnalyzer"
  | "aiJobMatching"
  | "skillGapAnalysis"

/**
 * Responsive Column Span layout configuration
 */
export interface WidgetColSpan {
  sm?: number // 1..12
  md?: number // 1..12
  lg?: number // 1..12
  xl?: number // 1..12
}

/**
 * Complete Dashboard Widget Model Specification
 */
export interface DashboardWidget<T = any> {
  id: string
  type: DashboardWidgetType
  title: string
  subtitle?: string
  priority: number // Higher number = visually higher in stack
  visibility: boolean
  status: WidgetFeatureFlag // enabled | disabled | comingSoon | beta
  permissions: WidgetRole[] // Allowed user roles
  data?: T
  loading?: boolean
  error?: {
    message: string
    lastUpdated?: string
    onRetry?: () => void
  } | null
  colSpan?: WidgetColSpan
  strategicComingSoon?: boolean // Only display comingSoon banner if strategically valuable
  category?: WidgetCategory
}

/**
 * Widget Renderer Component Function signature
 */
export type WidgetRenderer<T = any> = React.ComponentType<{
  widget: DashboardWidget<T>
  onAction?: (actionId: string, payload?: any) => void
  onDismiss?: () => void
}>

/**
 * Registry Entry for a Widget Definition
 */
export interface WidgetDefinition<T = any> {
  type: DashboardWidgetType
  defaultTitle: string
  defaultPriority: number
  defaultPermissions: WidgetRole[]
  defaultStatus: WidgetFeatureFlag
  category: WidgetCategory
  colSpan: WidgetColSpan
  strategicComingSoon?: boolean
  component?: WidgetRenderer<T>
  skeleton?: React.ComponentType<{ className?: string }>
}
