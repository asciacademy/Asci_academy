"use server"

import { createClient } from "@/utils/supabase/server"
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service"
import { z } from "zod"
import {
  BADGES_REGISTRY,
  Badge,
  calculateLevel,
  calculateRank,
  UserGamificationStats,
  XP_RULES,
  calculateStreakDailyBonus,
  checkStreakMilestone,
} from "@/lib/gamification"
import { getCurriculumCourseBySlug } from "@/lib/curriculum-data"

export interface GamificationActionResult {
  success: boolean
  message?: string
  xpEarned: number
  newTotalXp: number
  newLevel: number
  newRank: string
  newStreak: number
  unlockedBadges: Badge[]
  courseCompleted?: boolean
  error?: string
}

/**
 * Robust calendar day difference calculation (independent of hours/timezones)
 */
function getCalendarDayDifference(dateStr1: string, dateStr2: string): number {
  const [y1, m1, d1] = dateStr1.split("-").map(Number)
  const [y2, m2, d2] = dateStr2.split("-").map(Number)
  const d1Utc = Date.UTC(y1, m1 - 1, d1)
  const d2Utc = Date.UTC(y2, m2 - 1, d2)
  return Math.round((d1Utc - d2Utc) / (1000 * 60 * 60 * 24))
}

/**
 * Server Action: Award XP and record progress when completing a lesson
 */
export async function recordLessonCompletion(
  lessonId: string,
  courseSlug: string,
  baseXp: number = XP_RULES.LESSON_COMPLETE
): Promise<GamificationActionResult> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    const streak = 1
    const earned = baseXp
    return {
      success: true,
      message: `Progress recorded (+${earned} XP).`,
      xpEarned: earned,
      newTotalXp: earned,
      newLevel: calculateLevel(earned).level,
      newRank: calculateRank(earned).title,
      newStreak: streak,
      unlockedBadges: [],
      courseCompleted: false,
    }
  }

  try {
    // 1. Fetch current profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("id, xp, streak_count, last_active_date")
      .eq("id", user.id)
      .maybeSingle()

    const currentXp = profile?.xp || 0
    let currentStreak = profile?.streak_count || 1
    const todayStr = new Date().toISOString().split("T")[0]
    const lastActiveStr = profile?.last_active_date ? String(profile.last_active_date).split("T")[0] : null
    let streakIncremented = false

    // Robust calendar streak calculation
    if (!lastActiveStr) {
      currentStreak = 1
      streakIncremented = true
    } else {
      const diffDays = getCalendarDayDifference(todayStr, lastActiveStr)
      if (diffDays === 1) {
        currentStreak += 1
        streakIncremented = true
      } else if (diffDays > 1) {
        currentStreak = 1
        streakIncremented = true
      }
    }

    // 2. Record lesson progress in Supabase (upsert)
    let alreadyCompleted = false
    const { data: existingProgress } = await supabase
      .from("lesson_progress")
      .select("id, status")
      .eq("user_id", user.id)
      .eq("lesson_id", lessonId)
      .maybeSingle()

    if (existingProgress?.status === "completed") {
      alreadyCompleted = true
      return {
        success: true,
        message: "Lesson already completed. Progress preserved.",
        xpEarned: 0,
        newTotalXp: currentXp,
        newLevel: calculateLevel(currentXp).level,
        newRank: calculateRank(currentXp).title,
        newStreak: currentStreak,
        unlockedBadges: [],
        courseCompleted: false,
      }
    } else {
      await supabase.from("lesson_progress").upsert(
        {
          user_id: user.id,
          lesson_id: lessonId,
          status: "completed",
          completed_at: new Date().toISOString(),
        },
        { onConflict: "user_id,lesson_id" }
      )
    }

    // 3. Calculate XP to award with Streak Multipliers & Milestones
    let xpToAward = baseXp

    // Daily streak scaling bonus
    const streakBonus = calculateStreakDailyBonus(currentStreak)
    xpToAward += streakBonus

    // Streak milestone award (e.g. 7-day, 14-day, 30-day)
    const milestone = streakIncremented ? checkStreakMilestone(currentStreak) : null
    if (milestone) {
      xpToAward += milestone.xpBonus
    }

    // Check if user completed all lessons in this course
    let courseCompleted = false
    try {
      if (courseSlug) {
        const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(courseSlug)
        let courseQuery = supabase
          .from("courses")
          .select(`
            id,
            modules (
              id, is_deleted,
              lessons (id, is_deleted)
            )
          `)
        courseQuery = isUuid ? courseQuery.eq("id", courseSlug) : courseQuery.eq("slug", courseSlug)
        const { data: course } = await courseQuery.maybeSingle()

        const courseLessonIds: string[] = []
        if (course && Array.isArray(course.modules)) {
          course.modules.filter((m: any) => !m.is_deleted).forEach((m: any) => {
            if (Array.isArray(m.lessons)) {
              m.lessons.filter((l: any) => !l.is_deleted).forEach((l: any) => {
                courseLessonIds.push(l.id)
              })
            }
          })
        }

        // Fallback to static curriculum courses if DB has no modules/lessons
        let courseDbId: string | null = course?.id || null
        if (courseLessonIds.length === 0) {
          const staticCourse = getCurriculumCourseBySlug(courseSlug)
          if (staticCourse && Array.isArray(staticCourse.modules)) {
            staticCourse.modules.forEach((m) => {
              if (Array.isArray(m.lessons)) {
                m.lessons.forEach((l) => {
                  courseLessonIds.push(l.id)
                })
              }
            })
            if (!courseDbId) {
              courseDbId = staticCourse.id
            }
          }
        }

        if (courseLessonIds.length > 0) {
          const { data: courseCompletedLessons } = await supabase
            .from("lesson_progress")
            .select("lesson_id")
            .eq("user_id", user.id)
            .eq("status", "completed")
            .in("lesson_id", courseLessonIds)

          const completedInCourse = courseCompletedLessons?.length || 0
          if (completedInCourse >= courseLessonIds.length) {
            courseCompleted = true
            xpToAward += (XP_RULES as any).COURSE_COMPLETE || 1000

            // Update enrollment status to completed
            if (courseDbId) {
              const isDbUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(courseDbId)
              const updateQuery = supabase
                .from("enrollments")
                .update({
                  status: "completed",
                  updated_at: new Date().toISOString(),
                })
                .eq("user_id", user.id)

              if (isDbUuid) {
                await updateQuery.eq("course_id", courseDbId)
              } else {
                await updateQuery.eq("course_slug", courseSlug)
              }
            }
          }
        }
      }
    } catch (courseCheckErr) {
      console.warn("Course completion evaluation notice:", courseCheckErr)
    }

    const { data: allUserCompleted } = await supabase
      .from("lesson_progress")
      .select("lesson_id")
      .eq("user_id", user.id)
      .eq("status", "completed")

    const completedLessonCount = allUserCompleted?.length || 1

    // If module milestone reached (every 10 lessons), award bonus
    if (completedLessonCount % 10 === 0 && !alreadyCompleted) {
      xpToAward += XP_RULES.MODULE_COMPLETE
    }

    const newTotalXp = currentXp + xpToAward

    // 4. Update profile with new XP and streak via service role when configured (trigger locks client writes to xp/streak)
    const profileDb = isServiceRoleConfigured() ? createServiceRoleClient() : supabase
    await profileDb
      .from("profiles")
      .update({
        xp: newTotalXp,
        streak_count: currentStreak,
        last_active_date: todayStr,
      })
      .eq("id", user.id)

    // 5. Evaluate unlocked badges
    const userStats: UserGamificationStats = {
      totalXp: newTotalXp,
      streakCount: currentStreak,
      lessonsCompleted: completedLessonCount,
      coursesCompleted: courseCompleted ? 1 : 0,
      challengesSolved: Math.floor(completedLessonCount / 2),
      dailyTasksCompletedTotal: completedLessonCount + 1,
      consecutivePerfectDays: Math.floor(currentStreak / 3),
    }

    const newlyUnlocked: Badge[] = []
    for (const badge of BADGES_REGISTRY) {
      if (badge.checkUnlock(userStats)) {
        newlyUnlocked.push(badge)
      }
    }

    const rank = calculateRank(newTotalXp)
    const levelInfo = calculateLevel(newTotalXp)

    return {
      success: true,
      message: `Earned +${xpToAward} XP!`,
      xpEarned: xpToAward,
      newTotalXp,
      newLevel: levelInfo.level,
      newRank: rank.title,
      newStreak: currentStreak,
      unlockedBadges: newlyUnlocked,
      courseCompleted,
    }
  } catch (err: any) {
    console.warn("Error in recordLessonCompletion server action:", err)
    return {
      success: false,
      xpEarned: 0,
      newTotalXp: 0,
      newLevel: 1,
      newRank: "Recruit",
      newStreak: 0,
      unlockedBadges: [],
      error: err?.message,
    }
  }
}

/**
 * Server Action: Claim Daily Task Reward & Synchronize Streak
 */
export async function claimDailyTaskServer(
  taskId: string,
  xpAmount: number
): Promise<{ success: boolean; newTotalXp: number; newStreak?: number; message: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { success: true, newTotalXp: xpAmount, message: `Claimed +${xpAmount} XP!` }
  }

  try {
    const { data: profile } = await supabase
      .from("profiles")
      .select("id, xp, streak_count, last_active_date")
      .eq("id", user.id)
      .maybeSingle()

    const todayStr = new Date().toISOString().split("T")[0]
    const lastActiveStr = profile?.last_active_date ? String(profile.last_active_date).split("T")[0] : null
    let currentStreak = profile?.streak_count || 1

    if (taskId.startsWith("task_checkin")) {
      if (!lastActiveStr) {
        currentStreak = 1
      } else {
        const diffDays = getCalendarDayDifference(todayStr, lastActiveStr)
        if (diffDays === 1) {
          currentStreak += 1
        } else if (diffDays > 1) {
          currentStreak = 1
        }
      }
    }

    const newXp = (profile?.xp || 0) + xpAmount

    const profileDb = isServiceRoleConfigured() ? createServiceRoleClient() : supabase
    await profileDb
      .from("profiles")
      .update({
        xp: newXp,
        streak_count: currentStreak,
        last_active_date: todayStr,
      })
      .eq("id", user.id)

    return { success: true, newTotalXp: newXp, newStreak: currentStreak, message: `Claimed +${xpAmount} XP!` }
  } catch (err: any) {
    return { success: false, newTotalXp: 0, message: err?.message || "Failed to claim task" }
  }
}

/**
 * Server Action: Perform Daily Check-in and Award Streak Multiplier XP
 */
export async function recordDailyCheckinServer(): Promise<{
  success: boolean
  alreadyCheckedIn: boolean
  xpEarned: number
  streakCount: number
  streakBonus: number
  newTotalXp: number
  message: string
}> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const todayStr = new Date().toISOString().split("T")[0]

  if (!user) {
    const streak = 1
    const bonus = calculateStreakDailyBonus(streak)
    const total = XP_RULES.DAILY_LOGIN + bonus
    return {
      success: true,
      alreadyCheckedIn: false,
      xpEarned: total,
      streakCount: streak,
      streakBonus: bonus,
      newTotalXp: total,
      message: `Daily Check-in Complete! (+${total} XP)`,
    }
  }

  try {
    const { data: profile } = await supabase
      .from("profiles")
      .select("id, xp, streak_count, last_active_date")
      .eq("id", user.id)
      .maybeSingle()

    const lastActiveStr = profile?.last_active_date ? String(profile.last_active_date).split("T")[0] : null
    let currentStreak = profile?.streak_count || 1
    let alreadyCheckedIn = false

    if (lastActiveStr === todayStr) {
      alreadyCheckedIn = true
      return {
        success: true,
        alreadyCheckedIn: true,
        xpEarned: 0,
        streakCount: currentStreak,
        streakBonus: calculateStreakDailyBonus(currentStreak),
        newTotalXp: profile?.xp || 0,
        message: "You have already claimed today's check-in!",
      }
    }

    if (!lastActiveStr) {
      currentStreak = 1
    } else {
      const diffDays = getCalendarDayDifference(todayStr, lastActiveStr)
      if (diffDays === 1) {
        currentStreak += 1
      } else if (diffDays > 1) {
        currentStreak = 1
      }
    }

    const streakBonus = calculateStreakDailyBonus(currentStreak)
    const xpEarned = XP_RULES.DAILY_LOGIN + streakBonus
    const milestone = checkStreakMilestone(currentStreak)
    const totalAward = xpEarned + (milestone ? milestone.xpBonus : 0)

    const newTotalXp = (profile?.xp || 0) + totalAward

    const profileDb = isServiceRoleConfigured() ? createServiceRoleClient() : supabase
    await profileDb
      .from("profiles")
      .update({
        xp: newTotalXp,
        streak_count: currentStreak,
        last_active_date: todayStr,
      })
      .eq("id", user.id)

    return {
      success: true,
      alreadyCheckedIn: false,
      xpEarned: totalAward,
      streakCount: currentStreak,
      streakBonus,
      newTotalXp,
      message: milestone
        ? `🔥 Streak Milestone Reached! ${milestone.label} (+${totalAward} XP!)`
        : `Daily Check-in Complete! +${totalAward} XP (${currentStreak}d Streak)`,
    }
  } catch (err: any) {
    return {
      success: false,
      alreadyCheckedIn: false,
      xpEarned: 0,
      streakCount: 1,
      streakBonus: 0,
      newTotalXp: 0,
      message: err?.message || "Failed to record check-in",
    }
  }
}

/**
 * Server Action: Get User Gamification Stats & Badges
 */
export async function getUserGamificationStats(providedUserId?: string): Promise<{
  totalXp: number
  streakCount: number
  level: number
  currentLevelXp: number
  progressPercent: number
  rank: string
  unlockedBadgeIds: string[]
  completedLessonsCount: number
}> {
  const supabase = await createClient()
  let targetUserId = providedUserId

  if (!targetUserId) {
    const { data: { user } } = await supabase.auth.getUser()
    targetUserId = user?.id
  }

  if (!targetUserId) {
    const levelInfo = calculateLevel(0)
    return {
      totalXp: 0,
      streakCount: 0,
      level: levelInfo.level,
      currentLevelXp: levelInfo.currentLevelXp,
      progressPercent: levelInfo.progressPercent,
      rank: "Recruit",
      unlockedBadgeIds: [],
      completedLessonsCount: 0,
    }
  }

  try {
    const { data: profile } = await supabase
      .from("profiles")
      .select("xp, streak, streak_count, rank")
      .eq("id", targetUserId)
      .maybeSingle()

    const { count: completedLessonsCount } = await supabase
      .from("lesson_progress")
      .select("id", { count: "exact", head: true })
      .eq("user_id", targetUserId)
      .eq("status", "completed")

    const totalXp = profile?.xp ?? 0
    const streakCount = profile?.streak_count ?? profile?.streak ?? 0
    const levelInfo = calculateLevel(totalXp)
    const rankInfo = calculateRank(totalXp)
    const lessonsCount = completedLessonsCount || 0

    const userStats: UserGamificationStats = {
      totalXp,
      streakCount,
      lessonsCompleted: lessonsCount,
      coursesCompleted: Math.floor(lessonsCount / 20),
      challengesSolved: Math.floor(lessonsCount / 2),
      dailyTasksCompletedTotal: lessonsCount,
      consecutivePerfectDays: Math.floor(streakCount / 3),
    }

    const unlockedBadgeIds = BADGES_REGISTRY
      .filter((badge) => badge.checkUnlock(userStats))
      .map((b) => b.id)

    return {
      totalXp,
      streakCount,
      level: levelInfo.level,
      currentLevelXp: levelInfo.currentLevelXp,
      progressPercent: levelInfo.progressPercent,
      rank: profile?.rank || rankInfo.title || "Recruit",
      unlockedBadgeIds,
      completedLessonsCount: lessonsCount,
    }
  } catch (e) {
    const defaultXp = 0
    const levelInfo = calculateLevel(defaultXp)
    return {
      totalXp: defaultXp,
      streakCount: 0,
      level: levelInfo.level,
      currentLevelXp: levelInfo.currentLevelXp,
      progressPercent: levelInfo.progressPercent,
      rank: "Recruit",
      unlockedBadgeIds: [],
      completedLessonsCount: 0,
    }
  }
}

/**
 * Server Action: Award XP, update calendar streak, recalculate rank, and check badge unlocks in Supabase
 */
export async function awardUserXpServer(
  amount: number,
  reason: string = "Platform Activity"
): Promise<{
  success: boolean
  newTotalXp: number
  newLevel: number
  newRank: string
  newStreak: number
  levelUp: boolean
  message: string
}> {
  const parsedAmount = z.number().int().min(1).max(200).safeParse(amount)
  if (!parsedAmount.success) {
    return { success: false, newTotalXp: 0, newLevel: 1, newRank: "Initiate", newStreak: 0, levelUp: false, message: "Invalid XP amount" }
  }
  const safeAmount = parsedAmount.data
  const safeReason = z.string().trim().min(1).max(160).catch("Platform Activity").parse(reason)

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return {
      success: false,
      newTotalXp: 0,
      newLevel: 1,
      newRank: "Initiate",
      newStreak: 0,
      levelUp: false,
      message: "Sign in to record persistent XP rewards.",
    }
  }

  try {
    const { data: profile } = await supabase
      .from("profiles")
      .select("id, xp, streak_count, last_active_date, rank")
      .eq("id", user.id)
      .maybeSingle()

    const oldXp = profile?.xp ?? 0
    const newXp = oldXp + safeAmount
    const oldLevel = calculateLevel(oldXp).level
    const newLevelInfo = calculateLevel(newXp)
    const rankInfo = calculateRank(newXp)
    const levelUp = newLevelInfo.level > oldLevel

    const todayStr = new Date().toISOString().split("T")[0]
    const lastActiveStr = profile?.last_active_date ? String(profile.last_active_date).split("T")[0] : null
    let currentStreak = profile?.streak_count || 1

    if (!lastActiveStr) {
      currentStreak = 1
    } else {
      const diffDays = getCalendarDayDifference(todayStr, lastActiveStr)
      if (diffDays === 1) {
        currentStreak += 1
      } else if (diffDays > 1) {
        currentStreak = 1
      }
    }

    const profileDb = isServiceRoleConfigured() ? createServiceRoleClient() : supabase
    const { error: updateErr } = await profileDb
      .from("profiles")
      .update({
        xp: newXp,
        streak_count: currentStreak,
        last_active_date: todayStr,
        rank: rankInfo.title,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)

    if (updateErr) {
      console.warn("Error persisting XP in Supabase:", updateErr)
    }

    return {
      success: true,
      newTotalXp: newXp,
      newLevel: newLevelInfo.level,
      newRank: rankInfo.title,
      newStreak: currentStreak,
      levelUp,
      message: `Earned +${safeAmount} XP: ${safeReason}`,
    }
  } catch (err: any) {
    console.warn("Exception in awardUserXpServer:", err)
    return {
      success: false,
      newTotalXp: 0,
      newLevel: 1,
      newRank: "Initiate",
      newStreak: 0,
      levelUp: false,
      message: err?.message || "Failed to award XP",
    }
  }
}

/**
 * Server Action: Deduct XP when equipping a Streak Shield in the Gamification Economy
 */
export async function purchaseStreakShieldServer(
  cost: number = 200
): Promise<{ success: boolean; newTotalXp: number; message: string }> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return { success: true, newTotalXp: 0, message: "Streak Shield equipped locally." }
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("id, xp")
      .eq("id", user.id)
      .maybeSingle()

    const currentXp = profile?.xp ?? 0
    if (currentXp < cost) {
      return { success: false, newTotalXp: currentXp, message: "Insufficient XP balance" }
    }

    const newXp = Math.max(0, currentXp - cost)
    const profileDb = isServiceRoleConfigured() ? createServiceRoleClient() : supabase
    await profileDb
      .from("profiles")
      .update({
        xp: newXp,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)

    return {
      success: true,
      newTotalXp: newXp,
      message: `Streak Shield equipped! (-${cost} XP)`,
    }
  } catch (err: any) {
    return { success: false, newTotalXp: 0, message: err?.message || "Failed to equip Streak Shield" }
  }
}


