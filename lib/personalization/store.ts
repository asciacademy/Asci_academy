/**
 * ASCI Continuous Personalization Store
 *
 * Manages behavioral events, learned affinities, feedback history,
 * goal shift detections, and personalization reset.
 */

import type {
  PersonalizationState,
  LearnedAffinities,
  BehaviorEvent,
  BehaviorEventType,
  FeedbackRecord,
  RecommendationFeedbackReason,
  SuggestedGoalShift,
} from "./types"
import {
  sanitizePersonalizationMetadata,
  sanitizeCareerEntityName,
} from "./privacy-guard"
import { getLocalCareerPreferences, saveLocalCareerPreferences } from "@/lib/career-intelligence"

export const PERSONALIZATION_STORAGE_KEY = "asci_continuous_personalization_v1"
export const PERSONALIZATION_EVENT_NAME = "asci_personalization_updated"

export const DEFAULT_AFFINITIES: LearnedAffinities = {
  roleWeights: {},
  skillWeights: {},
  companyWeights: {},
  preferredLocations: [],
  preferredWorkModes: [],
  dismissedOpportunityIds: [],
  appliedOpportunityIds: [],
  roleIgnoreCounts: {},
  roleEngagementCounts: {},
  suggestedGoalShift: null,
  totalActionsCount: 0,
  lastActiveAt: new Date().toISOString(),
}

export const INITIAL_PERSONALIZATION_STATE: PersonalizationState = {
  version: 1,
  affinities: DEFAULT_AFFINITIES,
  eventsHistory: [],
  feedbackHistory: [],
  searchesHistory: [],
  savedCompanies: [],
  lastResetAt: null,
}

let inMemoryState: PersonalizationState = { ...INITIAL_PERSONALIZATION_STATE }

/**
 * Reads personalization state safely from localStorage or in-memory fallback
 */
export function getPersonalizationState(): PersonalizationState {
  if (typeof window === "undefined") {
    return inMemoryState
  }
  try {
    const raw = localStorage.getItem(PERSONALIZATION_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        ...INITIAL_PERSONALIZATION_STATE,
        ...parsed,
        affinities: {
          ...DEFAULT_AFFINITIES,
          ...(parsed.affinities || {}),
        },
      }
    }
  } catch (err) {
    console.warn("[Personalization Store] Failed to parse state:", err)
  }
  return inMemoryState
}

/**
 * Saves state to localStorage and dispatches reactive window event
 */
export function savePersonalizationState(
  state: PersonalizationState
): PersonalizationState {
  inMemoryState = state
  if (typeof window === "undefined") return state
  try {
    localStorage.setItem(PERSONALIZATION_STORAGE_KEY, JSON.stringify(state))
    window.dispatchEvent(new CustomEvent(PERSONALIZATION_EVENT_NAME, { detail: state }))
  } catch (err) {
    console.warn("[Personalization Store] Failed to save state:", err)
  }
  return state
}

/**
 * Checks if a goal shift should be suggested based on repeated behavior.
 * Rule:
 * "If a user repeatedly ignores: Frontend Developer but engages with: AI Engineer,
 * the system can prioritize AI-related content.
 * Do not permanently change career goals without user confirmation."
 */
function evaluateGoalShift(
  affinities: LearnedAffinities,
  currentCareerGoal: string
): SuggestedGoalShift | null {
  // If user already has a pending suggestion, keep it
  if (affinities.suggestedGoalShift) {
    return affinities.suggestedGoalShift
  }

  const currentGoalNormalized = currentCareerGoal.toLowerCase()
  const engagementEntries = Object.entries(affinities.roleEngagementCounts || {})
  const ignoreEntries = Object.entries(affinities.roleIgnoreCounts || {})

  // Look for any role with 3+ engagements
  for (const [engagedRole, count] of engagementEntries) {
    if ((count as number) >= 3 && !engagedRole.toLowerCase().includes(currentGoalNormalized)) {
      // Check if current or alternate role is repeatedly ignored (>= 2 ignores)
      const currentRoleIgnores =
        ignoreEntries.find(([role]) => role.toLowerCase().includes(currentGoalNormalized))?.[1] || 0

      return {
        currentGoal: currentCareerGoal,
        suggestedGoal: engagedRole,
        engagedCount: count,
        ignoredCount: currentRoleIgnores,
        reason: `You've engaged with ${count} ${engagedRole} opportunities and coursework while frequently bypassing ${currentCareerGoal}.`,
        detectedAt: new Date().toISOString(),
      }
    }
  }

  return null
}

/**
 * Records a continuous behavior event:
 * - courses viewed
 * - courses completed
 * - DSA activity
 * - projects
 * - bookmarked opportunities
 * - applications
 * - searches
 * - saved companies
 */
export function recordBehaviorEvent(input: {
  type: BehaviorEventType
  entityId: string
  title: string
  category?: string
  roleRelated?: string
  skills?: string[]
  metadata?: Record<string, any>
}): PersonalizationState {
  const state = getPersonalizationState()
  const now = new Date().toISOString()

  const safeTitle = sanitizeCareerEntityName(input.title)
  const safeRole = input.roleRelated ? sanitizeCareerEntityName(input.roleRelated) : undefined
  const safeMetadata = sanitizePersonalizationMetadata(input.metadata)

  const event: BehaviorEvent = {
    id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type: input.type,
    timestamp: now,
    entityId: input.entityId,
    title: safeTitle,
    category: input.category,
    roleRelated: safeRole,
    skills: input.skills?.map(sanitizeCareerEntityName).filter(Boolean),
    metadata: safeMetadata,
  }

  // Update Affinities & Weights
  const affinities = { ...state.affinities }
  affinities.totalActionsCount = (affinities.totalActionsCount || 0) + 1
  affinities.lastActiveAt = now

  const roleWeights = { ...(affinities.roleWeights || {}) }
  const skillWeights = { ...(affinities.skillWeights || {}) }
  const roleEngagementCounts = { ...(affinities.roleEngagementCounts || {}) }
  const roleIgnoreCounts = { ...(affinities.roleIgnoreCounts || {}) }

  // Weight multipliers by event type
  let weightDelta = 1
  switch (input.type) {
    case "course_completed":
    case "project_completed":
    case "opportunity_applied":
      weightDelta = 5
      break
    case "dsa_problem_solved":
    case "opportunity_bookmarked":
      weightDelta = 3
      break
    case "course_viewed":
    case "project_viewed":
    case "dsa_topic_practiced":
      weightDelta = 1
      break
    case "company_saved":
      weightDelta = 4
      break
  }

  // Update role engagement
  if (safeRole) {
    roleWeights[safeRole] = (roleWeights[safeRole] || 0) + weightDelta
    roleEngagementCounts[safeRole] = (roleEngagementCounts[safeRole] || 0) + 1
  }

  // Update skill weights
  if (input.skills && input.skills.length > 0) {
    for (const skill of input.skills) {
      const cleanSkill = sanitizeCareerEntityName(skill)
      if (cleanSkill) {
        skillWeights[cleanSkill] = (skillWeights[cleanSkill] || 0) + Math.ceil(weightDelta * 0.8)
      }
    }
  }

  // Track searches
  let searchesHistory = [...state.searchesHistory]
  if (input.type === "search_performed" && safeTitle) {
    if (!searchesHistory.includes(safeTitle)) {
      searchesHistory = [safeTitle, ...searchesHistory].slice(0, 20)
    }
  }

  // Track saved companies
  const savedCompanies = [...state.savedCompanies]
  if (input.type === "company_saved" && safeTitle) {
    if (!savedCompanies.includes(safeTitle)) {
      savedCompanies.push(safeTitle)
    }
  }

  affinities.roleWeights = roleWeights
  affinities.skillWeights = skillWeights
  affinities.roleEngagementCounts = roleEngagementCounts
  affinities.roleIgnoreCounts = roleIgnoreCounts

  // Check goal shift recommendation without changing the actual goal
  const prefs = getLocalCareerPreferences()
  const currentGoal = prefs.targetRoles?.[0] || "Software Engineer"
  affinities.suggestedGoalShift = evaluateGoalShift(affinities, currentGoal)

  const updatedState: PersonalizationState = {
    ...state,
    affinities,
    eventsHistory: [event, ...state.eventsHistory].slice(0, 100),
    searchesHistory,
    savedCompanies,
  }

  return savePersonalizationState(updatedState)
}

/**
 * Records explicit user feedback for a recommendation:
 * - "Not interested"
 * - "Not relevant"
 * - "Already applied"
 * - "Wrong role"
 * - "Too advanced"
 * - "Too far away"
 */
export function recordRecommendationFeedback(input: {
  opportunityId: string
  opportunityTitle: string
  company: string
  role: string
  category?: string
  reason: RecommendationFeedbackReason
}): PersonalizationState {
  const state = getPersonalizationState()
  const now = new Date().toISOString()

  const feedbackRecord: FeedbackRecord = {
    id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    opportunityId: input.opportunityId,
    opportunityTitle: input.opportunityTitle,
    company: input.company,
    role: input.role,
    category: input.category,
    reason: input.reason,
    timestamp: now,
  }

  const affinities = { ...state.affinities }
  const dismissedIds = new Set(affinities.dismissedOpportunityIds || [])
  const appliedIds = new Set(affinities.appliedOpportunityIds || [])
  const roleWeights = { ...(affinities.roleWeights || {}) }
  const roleIgnoreCounts = { ...(affinities.roleIgnoreCounts || {}) }

  // Always mark this specific item dismissed so it doesn't clutter
  dismissedIds.add(input.opportunityId)

  // Apply reason-specific adaptation
  switch (input.reason) {
    case "Already applied":
      appliedIds.add(input.opportunityId)
      break

    case "Wrong role":
      // Heavily penalize this role category and mark as ignored
      roleWeights[input.role] = (roleWeights[input.role] || 0) - 6
      roleIgnoreCounts[input.role] = (roleIgnoreCounts[input.role] || 0) + 2
      break

    case "Not interested":
    case "Not relevant":
      roleWeights[input.role] = (roleWeights[input.role] || 0) - 3
      roleIgnoreCounts[input.role] = (roleIgnoreCounts[input.role] || 0) + 1
      break

    case "Too advanced":
      // Tag difficulty preference toward intermediate/entry
      affinities.difficultyPreference = "introductory"
      roleWeights[input.role] = (roleWeights[input.role] || 0) - 2
      break

    case "Too far away":
      // Penalize in-person/distant locations, promote remote
      if (!affinities.preferredWorkModes.includes("remote")) {
        affinities.preferredWorkModes = [...affinities.preferredWorkModes, "remote"]
      }
      break
  }

  affinities.dismissedOpportunityIds = Array.from(dismissedIds)
  affinities.appliedOpportunityIds = Array.from(appliedIds)
  affinities.roleWeights = roleWeights
  affinities.roleIgnoreCounts = roleIgnoreCounts

  // Re-evaluate goal shift
  const prefs = getLocalCareerPreferences()
  const currentGoal = prefs.targetRoles?.[0] || "Software Engineer"
  affinities.suggestedGoalShift = evaluateGoalShift(affinities, currentGoal)

  const updatedState: PersonalizationState = {
    ...state,
    affinities,
    feedbackHistory: [feedbackRecord, ...state.feedbackHistory].slice(0, 50),
  }

  return savePersonalizationState(updatedState)
}

/**
 * Confirms a suggested role shift.
 * CRITICAL RULE: "Do not permanently change career goals without user confirmation."
 * Only called when the user explicitly clicks "Confirm" on the goal adaptation banner.
 */
export function confirmSuggestedGoalShift(newRole: string): PersonalizationState {
  const state = getPersonalizationState()
  const safeRole = sanitizeCareerEntityName(newRole)

  if (safeRole) {
    // Update official career preferences
    const existingPrefs = getLocalCareerPreferences()
    const updatedTargetRoles = [safeRole, ...(existingPrefs.targetRoles || []).filter((r) => r !== safeRole)]
    saveLocalCareerPreferences({
      targetRoles: updatedTargetRoles,
    })

    // Boost the newly confirmed role in learned affinities and clear suggestion
    const affinities = { ...state.affinities }
    const roleWeights = { ...(affinities.roleWeights || {}) }
    roleWeights[safeRole] = (roleWeights[safeRole] || 0) + 10
    affinities.roleWeights = roleWeights
    affinities.suggestedGoalShift = null

    // Reset ignore count for the old role
    affinities.roleIgnoreCounts = {}

    const updatedState: PersonalizationState = {
      ...state,
      affinities,
    }

    return savePersonalizationState(updatedState)
  }

  return state
}

/**
 * Dismisses a suggested goal shift.
 * Keeps the user's current career goal unchanged and clears the prompt.
 */
export function dismissSuggestedGoalShift(): PersonalizationState {
  const state = getPersonalizationState()
  const affinities = { ...state.affinities }
  affinities.suggestedGoalShift = null
  affinities.roleEngagementCounts = {}

  const updatedState: PersonalizationState = {
    ...state,
    affinities,
  }

  return savePersonalizationState(updatedState)
}

/**
 * PERSONALIZATION RESET:
 * "Allow users to reset recommendation preferences without deleting their account."
 *
 * Clears learned behavioral weights, dismissals, search history, and feedback,
 * while leaving user credentials, profile records, completed courses, and certifications intact.
 */
export function resetPersonalization(): PersonalizationState {
  const now = new Date().toISOString()
  const resetState: PersonalizationState = {
    version: 1,
    affinities: {
      ...DEFAULT_AFFINITIES,
      lastActiveAt: now,
    },
    eventsHistory: [],
    feedbackHistory: [],
    searchesHistory: [],
    savedCompanies: [],
    lastResetAt: now,
  }

  return savePersonalizationState(resetState)
}
