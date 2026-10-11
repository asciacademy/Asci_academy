/** Account records only. Browser-saved / guest progress is deliberately not an input. */
export interface DashboardProgressRow {
  id: string
  lesson_id: string | null
  status: string
  completed_at: string | null
  /** Persisted duration in seconds; null means unrecorded, not an estimated session. */
  time_spent: number | null
  lesson?: {
    id: string
    title: string
    module?: { id: string; title: string; course?: { id: string; title: string } | null } | null
  } | null
}

interface DashboardLesson {
  id: string
  title?: string
  is_deleted?: boolean
  sequence_order?: number
}

interface DashboardModule {
  id: string
  is_deleted?: boolean
  sequence_order?: number
  lessons?: DashboardLesson[] | null
}

export interface DashboardCourse {
  id: string
  slug: string
  title: string
  thumbnail?: string | null
  thumbnail_url?: string | null
  is_premium?: boolean
  modules?: DashboardModule[] | null
}

export interface DashboardEnrollmentRow {
  id: string
  status: string
  course: DashboardCourse | null
}

export interface DashboardEnrollment {
  enrollmentId: string
  status: string
  courseId: string | null
  slug: string
  title: string
  thumbnail: string | null
  isPremium: boolean
  totalLessons: number
  completedLessons: number
  progressPercent: number
  /** False when no lesson denominator is available. The UI must not label this 0%. */
  progressAvailable: boolean
  href: string
  continueHref: string | null
  nextLessonTitle: string | null
  lastCompletedAt: string | null
}

export interface DashboardActivityDay {
  day: string
  dateStr: string
  minutes: number
  /** Legacy alias for lessonsCompleted, never a count of accepted coding submissions. */
  solved: number
  lessonsCompleted: number
  recordedSeconds: number
  timedLessons: number
}

const validTime = (value: string | null) => value ? Date.parse(value) : NaN

export function uniqueDashboardCompletions(rows: DashboardProgressRow[]) {
  const lessons = new Map<string, DashboardProgressRow>()
  for (const row of rows) {
    if (row.status !== "completed" || !row.lesson_id) continue
    const previous = lessons.get(row.lesson_id)
    // Repeated completion records are one lesson, with the latest recorded completion.
    if (!previous || (validTime(row.completed_at) || 0) > (validTime(previous.completed_at) || 0)) {
      lessons.set(row.lesson_id, row)
    }
  }
  return [...lessons.values()].sort((a, b) => (validTime(b.completed_at) || 0) - (validTime(a.completed_at) || 0))
}

function activeLessons(modules: DashboardModule[] = []) {
  const lessons = new Map<string, { id: string; moduleId: string; title: string | null }>()
  for (const courseModule of [...modules].sort((a, b) => (a.sequence_order ?? 0) - (b.sequence_order ?? 0))) {
    if (courseModule.is_deleted) continue
    for (const lesson of [...(courseModule.lessons ?? [])].sort((a, b) => (a.sequence_order ?? 0) - (b.sequence_order ?? 0))) {
      if (!lesson.is_deleted && lesson.id && !lessons.has(lesson.id)) {
        lessons.set(lesson.id, { id: lesson.id, moduleId: courseModule.id, title: lesson.title ?? null })
      }
    }
  }
  return [...lessons.values()]
}

export function buildDashboardLearningData({
  enrollments,
  progress,
  curriculum,
  now = new Date(),
}: {
  enrollments: DashboardEnrollmentRow[]
  progress: DashboardProgressRow[]
  curriculum: DashboardCourse[]
  now?: Date
}) {
  const completions = uniqueDashboardCompletions(progress)
  const completedIds = new Set(completions.map(row => row.lesson_id))
  const seenCourses = new Set<string>()
  const processedEnrollments: DashboardEnrollment[] = []

  for (const enrollment of enrollments) {
    const course = enrollment.course
    const key = course?.id ?? enrollment.id
    if (seenCourses.has(key)) continue
    seenCourses.add(key)
    const staticCourse = curriculum.find(item => course && (
      item.slug.toLowerCase() === course.slug?.toLowerCase() || item.id === course.id
    ))
    // Static lessons are published content, not a source of personal completion records.
    // Do not resurrect a database curriculum whose modules were deliberately deleted.
    const modules = course?.modules?.length ? course.modules : staticCourse?.modules ?? []
    const lessons = activeLessons(modules)
    const lessonIds = new Set(lessons.map(lesson => lesson.id))
    const completedLessons = lessons.filter(lesson => completedIds.has(lesson.id)).length
    const totalLessons = lessons.length
    const complete = totalLessons > 0 && completedLessons === totalLessons
    const routeLessons = activeLessons(staticCourse?.modules ?? [])
    const nextLesson = routeLessons.find(lesson => lessonIds.has(lesson.id) && !completedIds.has(lesson.id))
    const baseHref = staticCourse ? `/courses/${encodeURIComponent(staticCourse.slug)}` : null
    const lastCompletion = completions.find(row => row.lesson_id && lessonIds.has(row.lesson_id) && Number.isFinite(validTime(row.completed_at)))

    processedEnrollments.push({
      enrollmentId: enrollment.id,
      // An enrollment flag alone is not proof that the current curriculum is completed.
      status: complete ? "completed" : enrollment.status === "completed" ? "active" : enrollment.status,
      courseId: course?.id ?? null,
      slug: course?.slug ?? "",
      title: course?.title ?? "Course unavailable",
      thumbnail: course?.thumbnail ?? staticCourse?.thumbnail_url ?? null,
      isPremium: course?.is_premium ?? staticCourse?.is_premium ?? false,
      totalLessons,
      completedLessons,
      progressPercent: complete ? 100 : totalLessons ? Math.min(99, Math.round(completedLessons / totalLessons * 100)) : 0,
      progressAvailable: totalLessons > 0,
      href: baseHref ?? "/courses",
      continueHref: !complete && totalLessons > 0 && baseHref
        ? nextLesson ? `${baseHref}/learn/${encodeURIComponent(nextLesson.moduleId)}/${encodeURIComponent(nextLesson.id)}` : `${baseHref}/learn`
        : null,
      nextLessonTitle: nextLesson?.title ?? null,
      lastCompletedAt: lastCompletion?.completed_at ?? null,
    })
  }

  const weeklyActivity: DashboardActivityDay[] = []
  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date(now)
    date.setUTCDate(date.getUTCDate() - offset)
    weeklyActivity.push({
      day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][date.getUTCDay()],
      dateStr: date.toISOString().slice(0, 10),
      minutes: 0,
      solved: 0,
      lessonsCompleted: 0,
      recordedSeconds: 0,
      timedLessons: 0,
    })
  }
  for (const row of completions) {
    const timestamp = validTime(row.completed_at)
    if (!Number.isFinite(timestamp) || timestamp > now.getTime()) continue
    const date = new Date(timestamp).toISOString().slice(0, 10)
    const day = weeklyActivity.find(item => item.dateStr === date)
    if (!day) continue
    day.lessonsCompleted++
    day.solved++
    // Zero is also the database default; it does not establish that a timer ran.
    if (typeof row.time_spent === "number" && Number.isFinite(row.time_spent) && row.time_spent > 0) {
      day.recordedSeconds += row.time_spent
      day.timedLessons++
    }
    day.minutes = day.recordedSeconds / 60
  }

  return { enrollments: processedEnrollments, weeklyActivity, completions }
}

export function dashboardNextAction(enrollments: DashboardEnrollment[]) {
  const active = enrollments.filter(course => course.continueHref && !["cancelled", "revoked"].includes(course.status))
  const course = [...active].sort((a, b) => (validTime(b.lastCompletedAt) || 0) - (validTime(a.lastCompletedAt) || 0))[0]
  if (course) {
    return {
      label: course.completedLessons > 0 ? "Continue learning" : "Start learning",
      title: course.title,
      description: course.nextLessonTitle ? `Up next: ${course.nextLessonTitle}` : "Open your course and choose your next lesson.",
      href: course.continueHref!,
    }
  }
  const allComplete = enrollments.length > 0 && enrollments.every(course => course.progressAvailable && course.progressPercent === 100)
  return {
    label: "Explore courses",
    title: allComplete ? "Ready for your next course?" : "Your next chapter starts here",
    description: allComplete ? "Build on what you have learned with another course." : "Choose a course or start with a short language tutorial.",
    href: "/courses",
  }
}

export function dashboardGreetingName(profileName: unknown, metadataName?: unknown): string | null {
  for (const value of [profileName, metadataName]) {
    if (typeof value === "string" && value.trim()) return value.trim().split(/\s+/)[0]
  }
  return null
}

/** Old bookmarked tabs lead to existing pages rather than inert dashboard controls. */
export function dashboardLegacyDestination(tab?: string): string | null {
  const destinations: Record<string, string> = {
    courses: "/courses", learn: "/courses", curriculum: "/courses", learning: "/courses",
    practice: "/practice", dsa: "/dsa", projects: "/projects", build: "/projects",
    career: "/career", opportunities: "/career", jobs: "/jobs", internships: "/internships",
    applications: "/applications", saved: "/saved", profile: "/profile", settings: "/profile",
    certificates: "/certificates", achievements: "/achievements", community: "/community",
    notifications: "/notifications", live: "/live-classes", help: "/contact",
    "resume-ats": "/career/resume-analyzer", resume: "/career/resume-analyzer",
    "live-classes": "/live-classes", zoom: "/live-classes", "practice-arena": "/practice",
    hackathons: "/competitions", competitions: "/competitions", contest: "/competitions", contests: "/competitions",
    visualizers: "/dsa", visualizer: "/dsa", certifications: "/certificates", badges: "/achievements",
    wishlist: "/saved", feed: "/community", discussions: "/community", forum: "/community", questions: "/community",
  }
  return tab && Object.hasOwn(destinations, tab) ? destinations[tab] : null
}
