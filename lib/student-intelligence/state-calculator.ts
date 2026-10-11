/**
 * ASCI Student State Calculator
 * Calculates dynamic student state from actual behavior and signals.
 * Never treats states as permanent static tags.
 */

import type { StudentProfileModel, StudentState } from "./types"

export function calculateStudentState(
  profile: Partial<StudentProfileModel>,
  now: Date = new Date()
): StudentState {
  // 1. Check for New User with empty account
  if (!profile || !profile.user_id) {
    return "NEW_USER"
  }

  // 2. Onboarding: No career goal defined or incomplete onboarding
  const hasCareerGoal = Boolean(profile.career_goal && profile.career_goal.trim().length > 0)
  const hasTargetRoles = Boolean(profile.target_roles && profile.target_roles.length > 0)
  if (!hasCareerGoal && !hasTargetRoles) {
    return "NEW_USER"
  }

  // 3. Temporal Inactivity Check
  if (profile.last_active_at) {
    const lastActive = new Date(profile.last_active_at)
    const diffMs = now.getTime() - lastActive.getTime()
    const diffDays = diffMs / (1000 * 60 * 60 * 24)

    // Inactive if more than 14 days without activity
    if (diffDays > 14) {
      return "INACTIVE"
    }

    // Returning student: was inactive (>14 days), but has a session within last 24h
    // or current streak just reset to 1 after an inactive gap
    const isRecentlyActive = diffDays <= 1
    if (isRecentlyActive && profile.current_streak === 1 && profile.completed_courses && profile.completed_courses.length > 0) {
      return "RETURNING"
    }
  }

  // 4. Active Job Applications in progress
  const activeApps = (profile.applications || []).filter(
    (app) => app.status === "Applied" || app.status === "Preparing" || app.status === "Interview" || app.status === "Assessment"
  )
  if (activeApps.length > 0) {
    return "APPLICATION_ACTIVE"
  }

  // 5. Job Search: has resume uploaded/analyzed and looking for opportunities or has saved opportunities
  const hasResume = profile.resume_status === "uploaded" || profile.resume_status === "analyzed" || profile.resume_status === "optimized"
  const hasSavedOpps = Boolean(profile.saved_opportunities && profile.saved_opportunities.length > 0)
  if (hasResume && hasSavedOpps) {
    return "JOB_SEARCH"
  }

  // 6. Building: Capstone project currently in progress
  const activeProjects = (profile.project_history || []).filter((p) => p.status === "in-progress")
  if (activeProjects.length > 0) {
    return "BUILDING"
  }

  // 7. Practicing: Active in DSA challenges / problem solver in recent days
  const practiceHistory = profile.practice_history || []
  if (practiceHistory.length >= 3) {
    return "PRACTICING"
  }

  // 8. Learning: Has active courses with progress
  const activeCourses = (profile.active_courses || []).filter((c) => c.progress > 0 && c.progress < 100)
  if (activeCourses.length > 0) {
    return "LEARNING"
  }

  // 9. Career Preparation: has defined goals but hasn't uploaded resume or built capstones
  if (hasCareerGoal && !hasResume) {
    return "CAREER_PREPARATION"
  }

  return "EXPLORING"
}
