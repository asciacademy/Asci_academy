"use server"

import { createClient } from "@/utils/supabase/server"
import {
  calculateLevel,
  calculateRank
} from "@/lib/gamification"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { buildDashboardLearningData, type DashboardEnrollmentRow, type DashboardProgressRow } from "@/lib/academy/dashboard-data"
import { DASHBOARD_PAGE_SIZE, fetchDashboardRows } from "@/lib/academy/dashboard-query"


// ==========================================
// USER PROFILE FETCHING LOGIC
// ==========================================

export async function getUserProfile() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data: profile, error } = await supabase
        .from('profiles')
        .select('id, name, email, xp, streak, streak_count, last_active_date, avatar_url, bio, role, rank')
        .eq('id', user.id)
        .maybeSingle()

    if (error || !profile) {
        if (error) console.error("Error fetching user profile:", error)
        return null
    }

    const currentXp = profile.xp ?? 0
    let rank = profile.rank || "Recruit"
    if (currentXp >= 10000) rank = "Prime Master"
    else if (currentXp >= 5000) rank = "Architect"
    else if (currentXp >= 2000) rank = "Specialist"
    else if (currentXp >= 500) rank = "Operative"
    else if (currentXp > 0) rank = "Initiate"

    return {
        ...profile,
        xp: currentXp,
        streak_count: profile.streak_count ?? profile.streak ?? 0,
        rank
    }
}

export interface UpdateUserProfilePayload {
    name?: string
    avatar_url?: string
    bio?: string
    headline?: string
    github_url?: string
    linkedin_url?: string
    website_url?: string
    portfolio_url?: string
    career_goal?: string
    current_path?: string
    skills?: string[]
}

export async function updateUserProfile(data: UpdateUserProfilePayload) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: "Unauthorized" }

    const updatePayload: Record<string, any> = {
        updated_at: new Date().toISOString(),
    }
    if (data.name !== undefined) updatePayload.name = data.name.trim()
    if (data.avatar_url !== undefined) updatePayload.avatar_url = data.avatar_url
    if (data.bio !== undefined || data.headline !== undefined) {
        const cleanBio = data.bio !== undefined ? data.bio.trim() : ""
        const cleanHeadline = data.headline !== undefined ? data.headline.trim() : ""
        updatePayload.bio = cleanHeadline ? `${cleanHeadline} — ${cleanBio}` : cleanBio
    }

    const { data: updated, error } = await supabase
        .from('profiles')
        .update(updatePayload)
        .eq('id', user.id)
        .select()
        .single()

    if (error) {
        console.error("Error updating user profile:", error)
        return { error: error.message }
    }

    // Synchronize career fields to public.career_profiles
    try {
        const careerPayload: Record<string, any> = {
            user_id: user.id,
            updated_at: new Date().toISOString(),
        }
        if (data.headline !== undefined) careerPayload.headline = data.headline.trim()
        if (data.skills !== undefined) careerPayload.skills = data.skills
        if (data.career_goal !== undefined) careerPayload.career_goals = [data.career_goal.trim()]
        if (data.portfolio_url !== undefined) careerPayload.resume_url = data.portfolio_url.trim()

        await supabase
            .from('career_profiles')
            .upsert(careerPayload, { onConflict: 'user_id' })
    } catch (careerErr) {
        console.warn("Could not sync to career_profiles:", careerErr)
    }

    // Synchronize external social links to public.ats_resumes
    try {
        const resumePayload: Record<string, any> = {
            user_id: user.id,
            updated_at: new Date().toISOString(),
        }
        if (data.name !== undefined) resumePayload.full_name = data.name.trim()
        if (data.github_url !== undefined) resumePayload.github_url = data.github_url.trim()
        if (data.linkedin_url !== undefined) resumePayload.linkedin_url = data.linkedin_url.trim()
        if (data.bio !== undefined) resumePayload.summary = data.bio.trim()
        if (data.skills !== undefined) resumePayload.skills = data.skills

        await supabase
            .from('ats_resumes')
            .upsert(resumePayload, { onConflict: 'user_id' })
    } catch (resumeErr) {
        console.warn("Could not sync to ats_resumes:", resumeErr)
    }

    return { success: true, profile: updated }
}

export async function getUserEnrollmentsWithProgress() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    // Fetch enrollments, the course details, and calculate progress based on lesson_progress
    const { data: enrollments, error } = await supabase
        .from('enrollments')
        .select(`
            id, status,
            course:courses (
                id, title, slug, thumbnail, is_premium, premium_tier,
                modules (
                    id, is_deleted,
                    lessons (id, is_deleted)
                )
            )
        `)
        .eq('user_id', user.id)

    if (error || !enrollments) {
        console.error("Error fetching enrollments:", error)
        return []
    }

    // Fetch user's completed lessons
    const { data: progress } = await supabase
        .from('lesson_progress')
        .select('lesson_id')
        .eq('user_id', user.id)
        .eq('status', 'completed')

    const completedLessonIds = new Set(progress?.map(p => p.lesson_id) || [])

    // Process each enrollment to calculate progress percentage
    const processedEnrollments = enrollments.map((enr: any) => {
        const course = enr.course
        let totalLessons = 0
        let completedLessonsForCourse = 0

        if (course && Array.isArray(course.modules)) {
            course.modules.filter((m: any) => !m.is_deleted).forEach((module: any) => {
                if (Array.isArray(module.lessons)) {
                    module.lessons.filter((l: any) => !l.is_deleted).forEach((lesson: any) => {
                        totalLessons++
                        if (completedLessonIds.has(lesson.id)) {
                            completedLessonsForCourse++
                        }
                    })
                }
            })
        }

        const progressPercent = totalLessons === 0 ? 0 : Math.round((completedLessonsForCourse / totalLessons) * 100)
        const isFullyCompleted = totalLessons > 0 && completedLessonsForCourse >= totalLessons
        const effectiveStatus = isFullyCompleted ? "completed" : enr.status

        return {
            enrollmentId: enr.id,
            status: effectiveStatus,
            courseId: course.id,
            slug: course.slug,
            title: course.title,
            thumbnail: course.thumbnail,
            isPremium: course.is_premium,
            totalLessons,
            completedLessons: completedLessonsForCourse,
            progressPercent: isFullyCompleted ? 100 : progressPercent
        }
    })

    return processedEnrollments
}
export async function getPublicProfile(username: string) {
    const supabase = await createClient()

    // Fetch profile by username
    const { data: profile, error } = await supabase
        .from('profiles')
        .select('id, name, bio, xp, avatar_url, is_public, streak_count, created_at')
        .eq('username', username)
        .eq('is_public', true)
        .maybeSingle()

    if (error || !profile) {
        console.error("Public profile not found or private:", error)
        return null
    }

    // Determine Rank
    let rank = "Initiate"
    if (profile.xp >= 500) rank = "Operative"
    if (profile.xp >= 2000) rank = "Specialist"
    if (profile.xp >= 5000) rank = "Architect"
    if (profile.xp >= 10000) rank = "Prime"

    // Fetch completed courses for this user
    const { data: progress } = await supabase
        .from('lesson_progress')
        .select(`
            lesson:lessons (
                module:modules (
                    course:courses (id, title, slug, thumbnail_url, difficulty)
                )
            )
        `)
        .eq('user_id', profile.id)
        .eq('status', 'completed')

    // Extract unique courses from progress
    const coursesMap = new Map()
    progress?.forEach((p: any) => {
        const course = p.lesson?.module?.course
        if (course && !coursesMap.has(course.id)) {
            coursesMap.set(course.id, course)
        }
    })

    return {
        ...profile,
        rank,
        completedCourses: Array.from(coursesMap.values())
    }
}

export async function getUserWeeklyActivity(): Promise<{ day: string; minutes: number; solved: number }[]> {
    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    const now = new Date()

    // Generate past 7 days up to today
    const days: { dateStr: string; day: string; minutes: number; solved: number }[] = []
    for (let i = 6; i >= 0; i--) {
        const d = new Date()
        d.setDate(now.getDate() - i)
        const year = d.getFullYear()
        const month = String(d.getMonth() + 1).padStart(2, '0')
        const day = String(d.getDate()).padStart(2, '0')
        const dateStr = `${year}-${month}-${day}`
        days.push({
            dateStr,
            day: dayLabels[d.getDay()],
            minutes: 0,
            solved: 0,
        })
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        return days.map(({ day, minutes, solved }) => ({ day, minutes, solved }))
    }

    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(now.getDate() - 7)

    const { data: progress } = await supabase
        .from('lesson_progress')
        .select('completed_at, time_spent, status')
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .gte('completed_at', sevenDaysAgo.toISOString())

    if (progress && progress.length > 0) {
        progress.forEach((p: any) => {
            if (!p.completed_at) return
            const pD = new Date(p.completed_at)
            const pDate = `${pD.getFullYear()}-${String(pD.getMonth() + 1).padStart(2, '0')}-${String(pD.getDate()).padStart(2, '0')}`
            const target = days.find(d => d.dateStr === pDate)
            if (target) {
                target.minutes += p.time_spent ? Math.round(p.time_spent / 60) : 15
                target.solved += 1
            }
        })
    }

    return days.map(({ day, minutes, solved }) => ({ day, minutes, solved }))
}

export async function getUserRecentActivityLogs(): Promise<{ title: string; category: string; time: string; xp: string }[]> {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data: logs, error } = await supabase
        .from('lesson_progress')
        .select(`
            id, completed_at, status,
            lesson:lessons (
                id, title,
                module:modules (
                    id, title,
                    course:courses (id, title)
                )
            )
        `)
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .order('completed_at', { ascending: false })
        .limit(5)

    if (error || !logs || logs.length === 0) {
        return []
    }

    return logs.map((log: any) => {
        const lessonTitle = log.lesson?.title || "Lesson Completion"
        const courseTitle = log.lesson?.module?.course?.title || "Curriculum Track"
        const completedAt = log.completed_at ? new Date(log.completed_at) : new Date()
        const diffMs = Date.now() - completedAt.getTime()
        const mins = Math.floor(diffMs / (1000 * 60))
        let timeStr = "Just now"
        if (mins >= 1440) timeStr = `${Math.floor(mins / 1440)}d ago`
        else if (mins >= 60) timeStr = `${Math.floor(mins / 60)}h ago`
        else if (mins > 0) timeStr = `${mins}m ago`

        return {
            title: `Completed: ${lessonTitle}`,
            category: courseTitle,
            time: timeStr,
            xp: "+100 XP"
        }
    })
}

export async function getUserActivityEvents(): Promise<any[]> {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data: logs, error } = await supabase
        .from('lesson_progress')
        .select(`
            id, completed_at, time_spent, status,
            lesson:lessons (
                id, title,
                module:modules (
                    id, title,
                    course:courses (id, title)
                )
            )
        `)
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .order('completed_at', { ascending: false })
        .limit(30)

    if (error || !logs || logs.length === 0) {
        return []
    }

    return logs.map((log: any) => {
        const lessonTitle = log.lesson?.title || "Interactive Lesson"
        const courseTitle = log.lesson?.module?.course?.title || "Foundational Track"
        const completedAt = log.completed_at ? new Date(log.completed_at) : new Date()

        return {
            id: log.id,
            title: `Completed ${lessonTitle}`,
            module: courseTitle,
            type: "lesson",
            category: "Curriculum",
            timestamp: completedAt.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }),
            xp: "+100 XP",
            status: "Completed",
            assertions: "Verified Pass"
        }
    })
}

/**
 * Account dashboard. Initial reads run in parallel; complete record sets are paged
 * independently of the short recent-activity presentation. Query failures propagate
 * so callers can distinguish unavailable data from a genuinely empty account.
 */
export async function getDashboardBundle(_passedUser?: unknown) {
    const supabase = await createClient()
    // Keep the legacy argument for callers, but never trust Server Action inputs
    // to establish identity. Only the verified session determines whose data is read.
    const { data, error: authError } = await supabase.auth.getUser()
    const user = data?.user
    if (authError || !user) return null

    const now = new Date()

    const [profileRes, enrollments, progressList, coursesRes] = await Promise.all([
        supabase
            .from('profiles')
            .select('id, name, email, xp, streak, streak_count, last_active_date, avatar_url, bio, role, rank')
            .eq('id', user.id)
            .maybeSingle(),
        fetchDashboardRows<DashboardEnrollmentRow>(async (afterId) => {
            const query = supabase
            .from('enrollments')
            .select(`
                id, status,
                course:courses (
                    id, title, slug, thumbnail, is_premium, premium_tier,
                    modules (
                        id, is_deleted,
                        lessons (id, is_deleted)
                    )
                )
            `, { count: 'exact' })
            .eq('user_id', user.id)
            .order('id', { ascending: true })
            .limit(DASHBOARD_PAGE_SIZE)
            const response = await (afterId ? query.gt('id', afterId) : query)
            // The client has no generated relationship types; this FK is many-to-one.
            return { ...response, data: response.data as unknown as DashboardEnrollmentRow[] | null }
        }, 'enrollments'),
        fetchDashboardRows<DashboardProgressRow>(async (afterId) => {
            const query = supabase
            .from('lesson_progress')
            .select(`
                id, lesson_id, completed_at, time_spent, status,
                lesson:lessons (
                    id, title,
                    module:modules (
                        id, title,
                        course:courses (id, title)
                    )
                )
            `, { count: 'exact' })
            .eq('user_id', user.id)
            .eq('status', 'completed')
            .order('id', { ascending: true })
            .limit(DASHBOARD_PAGE_SIZE)
            const response = await (afterId ? query.gt('id', afterId) : query)
            return { ...response, data: response.data as unknown as DashboardProgressRow[] | null }
        }, 'lesson progress'),
        supabase
            .from('courses')
            .select(`
                id, title, slug, category, difficulty, duration_hours, description, is_premium, thumbnail_url,
                modules (id, is_deleted)
            `)
            .eq('is_published', true)
            .order('created_at', { ascending: false })
    ])

    if (profileRes.error) throw new Error("Dashboard profile unavailable", { cause: profileRes.error })
    if (coursesRes.error) throw new Error("Dashboard catalog unavailable", { cause: coursesRes.error })

    const profile = profileRes.data
    const currentXp = typeof profile?.xp === 'number' && Number.isFinite(profile.xp) ? profile.xp : null
    const recordedStreak = profile?.streak_count ?? profile?.streak
    const streakCount = typeof recordedStreak === 'number' && Number.isFinite(recordedStreak) ? recordedStreak : null
    const rank = profile?.rank || (currentXp !== null ? calculateRank(currentXp).title : null)
    const resolvedProfile = {
        ...(profile ?? {}),
        id: user.id,
        name: profile?.name || user.user_metadata?.full_name || null,
        email: user.email,
        xp: currentXp,
        streak_count: streakCount,
        rank,
        role: profile?.role ?? 'user',
    }

    const { enrollments: processedEnrollments, weeklyActivity, completions } = buildDashboardLearningData({
        enrollments,
        progress: progressList,
        curriculum: CURRICULUM_COURSES,
        now,
    })
    const completedLessonsCount = completions.length

    // Compute Recent Logs
    const recentLogs = completions.slice(0, 5).map((log) => {
        const lessonTitle = log.lesson?.title || "Lesson Completion"
        const courseTitle = log.lesson?.module?.course?.title || "Curriculum Track"
        const completedAt = log.completed_at ? Date.parse(log.completed_at) : NaN
        const diffMs = now.getTime() - completedAt
        const mins = Math.floor(diffMs / (1000 * 60))
        let timeStr = Number.isFinite(completedAt) && diffMs >= 0 ? "Just now" : "Date not recorded"
        if (mins >= 1440) timeStr = `${Math.floor(mins / 1440)}d ago`
        else if (mins >= 60) timeStr = `${Math.floor(mins / 60)}h ago`
        else if (mins > 0) timeStr = `${mins}m ago`

        return {
            title: `Completed: ${lessonTitle}`,
            category: courseTitle,
            time: timeStr,
            xp: ""
        }
    })

    // Compute Activity Events
    const activityEvents = completions.slice(0, 30).map((log) => {
        const lessonTitle = log.lesson?.title || "Interactive Lesson"
        const courseTitle = log.lesson?.module?.course?.title || "Foundational Track"
        const completedAt = log.completed_at ? new Date(log.completed_at) : null

        return {
            id: log.id,
            title: `Completed ${lessonTitle}`,
            module: courseTitle,
            type: "lesson",
            category: "Curriculum",
            timestamp: completedAt && Number.isFinite(completedAt.getTime()) ? completedAt.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "UTC",
            }) : "Date not recorded",
            xp: "",
            status: "Completed",
            assertions: "Lesson completion recorded"
        }
    })

    // Retain legacy keys for callers, without inventing scores or coding verdicts.
    const levelInfo = currentXp !== null ? calculateLevel(currentXp) : null
    const gamificationStats = {
        totalXp: currentXp,
        streakCount,
        level: levelInfo?.level ?? null,
        currentLevelXp: levelInfo?.currentLevelXp ?? null,
        progressPercent: levelInfo?.progressPercent ?? null,
        rank,
        unlockedBadgeIds: [] as string[],
        completedLessonsCount,
        coursesCompleted: processedEnrollments.filter(course => course.progressAvailable && course.progressPercent === 100).length,
    }

    const rawCourses = coursesRes.data || []
    const existingKeys = new Set(rawCourses.map((c) => (c.slug || c.id || "").toLowerCase()))

    // Merge any courses from CURRICULUM_COURSES that aren't already fetched from DB
    const missingCurriculum = CURRICULUM_COURSES.filter(
        c => !existingKeys.has(c.slug.toLowerCase()) && !existingKeys.has(c.id.toLowerCase())
    ).map(c => ({
        id: c.id,
        slug: c.slug,
        title: c.title,
        category: c.category,
        difficulty: c.level,
        duration_hours: c.duration_hours,
        weeks: c.weeks,
        description: c.description,
        is_premium: c.is_premium,
        thumbnail_url: c.thumbnail_url,
        modules: c.modules.map(m => ({ id: m.id, is_deleted: false }))
    }))

    const allCoursesCombined = [...rawCourses, ...missingCurriculum]

    const catalogTracks = allCoursesCombined.map((c) => {
        const activeModules = Array.isArray(c.modules) ? c.modules.filter((m: { is_deleted?: boolean }) => !m.is_deleted).length : 0
        const isEnrolled = enrollments.some((e) =>
            (e.course?.id && (e.course.id === c.id || e.course.id === c.slug)) ||
            (e.course?.slug && (e.course.slug === c.slug || e.course.slug === c.id))
        )
        return {
            id: c.slug || c.id,
            slug: c.slug || c.id,
            title: c.title,
            category: c.category || "Engineering",
            difficulty: c.difficulty || "All Levels",
            modules: activeModules,
            duration: c.duration_hours ? `${c.duration_hours}h` : "Self-paced",
            duration_hours: c.duration_hours,
            desc: c.description || "",
            href: `/courses/${c.slug || c.id}/learn`,
            exploreHref: `/courses/${c.slug || c.id}`,
            enrolled: isEnrolled,
            is_premium: c.is_premium,
            thumbnail_url: c.thumbnail_url,
        }
    })

    return {
        profile: resolvedProfile,
        enrollments: processedEnrollments,
        weeklyActivity,
        recentLogs,
        activityEvents,
        gamificationStats,
        catalogTracks
    }
}
