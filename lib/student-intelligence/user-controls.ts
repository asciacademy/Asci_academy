/**
 * ASCI Student Intelligence - User Control Service
 * Implements Section 11 (User Control):
 * - Change career goal
 * - Dismiss recommendation
 * - Save recommendation
 * - Mark recommendation irrelevant
 * - Change weekly goal
 * - Change learning time
 * - Pause roadmap
 * - Choose another roadmap
 *
 * Ensures personalization always assists the student and never traps them.
 */

import type { StudentProfileModel } from "./types"
import { getGoalSkillGraph } from "./goal-skill-graphs"

export class StudentUserControls {
  /**
   * 1. Change career goal
   * Recalculates the student's active roadmap, targets, and initial milestone.
   */
  public static changeCareerGoal(
    profile: StudentProfileModel,
    newGoal: string,
    targetRoles?: string[]
  ): StudentProfileModel {
    const cleanGoal = newGoal.trim()
    const roles = targetRoles && targetRoles.length > 0 ? targetRoles : [cleanGoal]
    const graph = getGoalSkillGraph(cleanGoal)

    const updatedMilestone = {
      title: graph.pathway[0]?.skill ? `${graph.pathway[0].skill} Foundations` : "Foundations",
      completedItems: 0,
      totalItems: graph.pathway.length,
      nextItem: graph.pathway[0]?.skill || "Fundamentals",
    }

    return {
      ...profile,
      career_goal: cleanGoal,
      target_roles: roles,
      current_roadmap: cleanGoal.toLowerCase().replace(/\s+/g, "-"),
      current_milestone: updatedMilestone,
      roadmap_status: "active",
      updated_at: new Date().toISOString(),
    }
  }

  /**
   * 2. Dismiss recommendation
   * Suppresses recommendation from being displayed again.
   */
  public static dismissRecommendation(
    profile: StudentProfileModel,
    recommendationId: string,
    reason?: string
  ): StudentProfileModel {
    const existingDismissed = profile.dismissed_recommendations || []
    if (existingDismissed.includes(recommendationId)) {
      return profile
    }

    return {
      ...profile,
      dismissed_recommendations: [...existingDismissed, recommendationId],
      updated_at: new Date().toISOString(),
    }
  }

  /**
   * 3. Save recommendation
   * Bookmarks recommendation for future review.
   */
  public static saveRecommendation(
    profile: StudentProfileModel,
    recommendationId: string
  ): StudentProfileModel {
    const existingSaved = profile.saved_recommendations || []
    if (existingSaved.includes(recommendationId)) {
      // Toggle off if already saved
      return {
        ...profile,
        saved_recommendations: existingSaved.filter((id) => id !== recommendationId),
        updated_at: new Date().toISOString(),
      }
    }

    return {
      ...profile,
      saved_recommendations: [...existingSaved, recommendationId],
      updated_at: new Date().toISOString(),
    }
  }

  /**
   * 4. Mark recommendation irrelevant
   * Suppresses recommendation and tracks irrelevance signal.
   */
  public static markRecommendationIrrelevant(
    profile: StudentProfileModel,
    recommendationId: string
  ): StudentProfileModel {
    const existingIrrelevant = profile.irrelevant_recommendations || []
    const existingDismissed = profile.dismissed_recommendations || []

    const newIrrelevant = existingIrrelevant.includes(recommendationId)
      ? existingIrrelevant
      : [...existingIrrelevant, recommendationId]

    const newDismissed = existingDismissed.includes(recommendationId)
      ? existingDismissed
      : [...existingDismissed, recommendationId]

    return {
      ...profile,
      irrelevant_recommendations: newIrrelevant,
      dismissed_recommendations: newDismissed,
      updated_at: new Date().toISOString(),
    }
  }

  /**
   * 5. Change weekly goal
   * Adjusts target minutes and tasks.
   */
  public static changeWeeklyGoal(
    profile: StudentProfileModel,
    newWeeklyGoal: {
      targetMinutes: number
      targetTasks: number
    }
  ): StudentProfileModel {
    const currentCompletedMins = profile.weekly_goal?.completedMinutes || 0
    const currentCompletedTasks = profile.weekly_goal?.completedTasks || 0

    const weeklyProgress = newWeeklyGoal.targetMinutes > 0
      ? Math.min(100, Math.round((currentCompletedMins / newWeeklyGoal.targetMinutes) * 100))
      : 0

    return {
      ...profile,
      weekly_goal: {
        targetMinutes: newWeeklyGoal.targetMinutes,
        completedMinutes: currentCompletedMins,
        targetTasks: newWeeklyGoal.targetTasks,
        completedTasks: currentCompletedTasks,
      },
      weekly_learning_hours: Math.max(1, Math.round(newWeeklyGoal.targetMinutes / 60)),
      weekly_progress: weeklyProgress,
      updated_at: new Date().toISOString(),
    }
  }

  /**
   * 6. Change learning time
   * Adjusts weekly learning hours commitment.
   */
  public static changeLearningTime(
    profile: StudentProfileModel,
    weeklyHours: number
  ): StudentProfileModel {
    const validHours = Math.max(1, Math.min(80, Math.round(weeklyHours)))
    const targetMinutes = validHours * 60
    const completedMinutes = profile.weekly_goal?.completedMinutes || 0

    return {
      ...profile,
      weekly_learning_hours: validHours,
      weekly_goal: {
        ...(profile.weekly_goal || { targetTasks: 5, completedTasks: 0 }),
        targetMinutes,
        completedMinutes,
      },
      weekly_progress: targetMinutes > 0
        ? Math.min(100, Math.round((completedMinutes / targetMinutes) * 100))
        : 0,
      updated_at: new Date().toISOString(),
    }
  }

  /**
   * 7. Pause roadmap
   * Temporarily freezes roadmap progression.
   */
  public static pauseRoadmap(profile: StudentProfileModel): StudentProfileModel {
    return {
      ...profile,
      roadmap_status: "paused",
      updated_at: new Date().toISOString(),
    }
  }

  /**
   * 8. Resume roadmap
   * Unfreezes roadmap progression.
   */
  public static resumeRoadmap(profile: StudentProfileModel): StudentProfileModel {
    return {
      ...profile,
      roadmap_status: "active",
      updated_at: new Date().toISOString(),
    }
  }

  /**
   * 9. Choose another roadmap
   * Switches to an alternative engineering pathway.
   */
  public static chooseAnotherRoadmap(
    profile: StudentProfileModel,
    newRoadmapId: string,
    newCareerGoal?: string
  ): StudentProfileModel {
    const goal = newCareerGoal || profile.career_goal || "Software Engineer"
    const graph = getGoalSkillGraph(goal)

    return {
      ...profile,
      current_roadmap: newRoadmapId,
      career_goal: newCareerGoal || profile.career_goal,
      current_milestone: {
        title: graph.pathway[0]?.skill ? `${graph.pathway[0].skill} Foundations` : "Foundations",
        completedItems: 0,
        totalItems: graph.pathway.length,
        nextItem: graph.pathway[0]?.skill || "Fundamentals",
      },
      roadmap_status: "active",
      updated_at: new Date().toISOString(),
    }
  }
}
