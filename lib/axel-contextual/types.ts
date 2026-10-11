/**
 * ASCI Academy — Phase 7: Axel Contextual Intelligence Types
 * 
 * Defines the student context, contextual actions across surfaces,
 * explainable recommendation models, memory, and user control.
 */

export type AxelContextualSurface =
  | "course"
  | "practice"
  | "project"
  | "opportunity"
  | "resume"
  | "roadmap"
  | "dashboard"
  | "general"

export interface AxelContextualAction {
  surface: AxelContextualSurface
  actionLabel: string
  subtext: string
  promptTemplate: string
  iconName: "lightbulb" | "sparkles" | "compass" | "shield" | "file-text" | "target" | "help-circle"
}

export interface StudentActivityItem {
  id: string
  type: "lesson_completed" | "drill_passed" | "project_updated" | "opportunity_saved" | "resume_uploaded"
  title: string
  timestamp: string
  metadata?: Record<string, any>
}

export interface AxelStudentContext {
  currentPage: string
  currentCourse?: {
    id: string
    title: string
    slug?: string
    progressPercent?: number
    currentModule?: string
  }
  currentLesson?: {
    id: string
    title: string
    topic?: string
    moduleTitle?: string
  }
  currentSkill?: {
    name: string
    status: "mastered" | "learning" | "gap"
    proficiencyLevel?: "beginner" | "intermediate" | "advanced"
  }
  currentProject?: {
    id: string
    title: string
    slug?: string
    currentMilestone?: string
    techStack?: string[]
  }
  careerGoal: string
  skillGaps: string[]
  currentOpportunity?: {
    id: string
    title: string
    company: string
    requiredSkills?: string[]
    matchPercentage?: number
  }
  recentActivity: StudentActivityItem[]
}

export interface AxelExplanation {
  targetItemTitle: string
  targetItemType: "project" | "course" | "drill" | "opportunity" | "recommendation"
  headline: string
  reasons: [string, string, string] | string[]
  targetRole: string
  completedPrerequisite?: string
  evidenceTarget?: string
  actionHref?: string
  actionLabel?: string
}

export interface AxelMemoryRecord {
  userId?: string
  recentTopics: string[]
  recentlyHelpedItems: Array<{
    id: string
    surface: AxelContextualSurface
    actionLabel: string
    timestamp: string
  }>
  dismissedSuggestionIds: string[]
  disabledSurfaces: AxelContextualSurface[]
  suggestionsEnabled: boolean
  correctedSkills: Record<string, "known" | "removed" | "prioritized">
  reportedRecommendations: Array<{
    itemTitle: string
    reason: string
    timestamp: string
  }>
  privacyGuarantee: string
}

export interface AxelActionResult {
  actionLabel: string
  surface: AxelContextualSurface
  headline: string
  content: string
  structuredPoints?: string[]
  suggestedNextStep?: {
    label: string
    href: string
  }
  explanation?: AxelExplanation
}
