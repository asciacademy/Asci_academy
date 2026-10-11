import { describe, expect, it } from "vitest"
import {
  buildDashboardLearningData,
  dashboardGreetingName,
  dashboardLegacyDestination,
  dashboardNextAction,
  type DashboardCourse,
  type DashboardEnrollmentRow,
  type DashboardProgressRow,
} from "@/lib/academy/dashboard-data"
import { fetchDashboardRows } from "@/lib/academy/dashboard-query"

const now = new Date("2026-10-10T12:00:00Z")
const course: DashboardCourse = {
  id: "python-course", slug: "python", title: "Learn Python",
  modules: [{ id: "basics", lessons: [{ id: "one", title: "Variables" }, { id: "two", title: "Functions" }] }],
}
const enrollment: DashboardEnrollmentRow = { id: "enrollment", status: "active", course }
const completion = (lessonId: string, overrides: Partial<DashboardProgressRow> = {}): DashboardProgressRow => ({
  id: `progress-${lessonId}`, lesson_id: lessonId, status: "completed", completed_at: now.toISOString(), time_spent: null, ...overrides,
})
const build = (progress: DashboardProgressRow[] = [], enrollments = [enrollment], curriculum = [course]) => buildDashboardLearningData({ progress, enrollments, curriculum, now })

describe("account course completion", () => {
  it("keeps a new account empty even with a published course catalog", () => {
    const data = build([], [])
    expect(data.enrollments).toEqual([])
    expect(data.completions).toEqual([])
    expect(data.weeklyActivity).toHaveLength(7)
    expect(data.weeklyActivity.every(day => day.lessonsCompleted === 0 && day.recordedSeconds === 0)).toBe(true)
    expect(dashboardNextAction(data.enrollments).href).toBe("/courses")
  })

  it("counts more than 50 lessons and keeps 100% exclusive to full completion", () => {
    const lessons = Array.from({ length: 251 }, (_, index) => ({ id: `lesson-${index}` }))
    const largeCourse = { ...course, modules: [{ id: "module", lessons }] }
    const data = build(lessons.slice(0, 250).map(lesson => completion(lesson.id)), [{ ...enrollment, course: largeCourse }], [largeCourse])
    expect(data.enrollments[0]).toMatchObject({ completedLessons: 250, totalLessons: 251, progressPercent: 99, status: "active" })
    const complete = build(lessons.map(lesson => completion(lesson.id)), [{ ...enrollment, course: largeCourse }], [largeCourse])
    expect(complete.enrollments[0]).toMatchObject({ completedLessons: 251, progressPercent: 100, status: "completed", continueHref: null })
  })

  it("deduplicates lessons, progress rows and enrollments while excluding deleted content", () => {
    const duplicatedCourse = {
      ...course,
      modules: [
        ...course.modules!,
        { id: "duplicate", lessons: [{ id: "one" }, { id: "three", is_deleted: true }] },
        { id: "removed", is_deleted: true, lessons: [{ id: "four" }] },
      ],
    }
    const data = build([completion("one"), completion("one", { id: "duplicate" }), completion("four")], [
      { ...enrollment, course: duplicatedCourse }, { ...enrollment, id: "enrollment-again", course: duplicatedCourse },
    ])
    expect(data.enrollments).toHaveLength(1)
    expect(data.enrollments[0]).toMatchObject({ completedLessons: 1, totalLessons: 2, progressPercent: 50 })
    expect(data.completions).toHaveLength(2)
  })

  it("never treats an enrollment completed flag as evidence of lesson completion", () => {
    expect(build([], [{ ...enrollment, status: "completed" }]).enrollments[0]).toMatchObject({ completedLessons: 0, status: "active", progressPercent: 0 })
  })

  it("labels unavailable lessons honestly and does not resurrect deleted modules", () => {
    const data = build([], [{ ...enrollment, course: { ...course, modules: [{ id: "removed", is_deleted: true, lessons: [{ id: "one" }] }] } }])
    expect(data.enrollments[0]).toMatchObject({ totalLessons: 0, progressAvailable: false })
    const missingCourse = build([], [{ ...enrollment, course: null }]).enrollments[0]
    expect(missingCourse).toMatchObject({ title: "Course unavailable", href: "/courses", continueHref: null, progressAvailable: false })
  })

  it("uses static published lesson IDs only when the enrolled database course has no modules", () => {
    const data = build([completion("one")], [{ ...enrollment, course: { ...course, modules: [] } }])
    expect(data.enrollments[0]).toMatchObject({ totalLessons: 2, completedLessons: 1, progressPercent: 50 })
  })
})

describe("a real next action", () => {
  it("opens the first incomplete lesson rather than restarting at the beginning", () => {
    const next = dashboardNextAction(build([completion("one")]).enrollments)
    expect(next).toMatchObject({ label: "Continue learning", href: "/courses/python/learn/basics/two", description: "Up next: Functions" })
  })

  it("prioritizes the most recently completed course and skips cancelled enrollments", () => {
    const another = { ...course, id: "java", slug: "java", modules: [{ id: "j", lessons: [{ id: "j1" }, { id: "j2" }] }] }
    const data = build([completion("one", { completed_at: "2026-10-09T12:00:00Z" }), completion("j1")], [enrollment, { id: "java", status: "active", course: another }], [course, another])
    expect(dashboardNextAction(data.enrollments).href).toBe("/courses/java/learn/j/j2")
    data.enrollments[1].status = "cancelled"
    expect(dashboardNextAction(data.enrollments).href).toBe("/courses/python/learn/basics/two")
    data.enrollments[0].status = "revoked"
    expect(dashboardNextAction(data.enrollments).href).toBe("/courses")
  })

  it("offers a next course after completing all enrolled lessons", () => {
    expect(dashboardNextAction(build([completion("one"), completion("two")]).enrollments)).toMatchObject({ title: "Ready for your next course?", href: "/courses" })
  })

  it("never links a database-only course into the static-only player", () => {
    const data = build([], [{ ...enrollment, course: { ...course, slug: "unknown", id: "unknown" } }])
    expect(data.enrollments[0]).toMatchObject({ href: "/courses", continueHref: null })
  })
})

describe("recorded weekly activity", () => {
  it("counts unique completed lessons and sums seconds before converting to minutes", () => {
    const data = build([
      completion("one", { id: "older", completed_at: "2026-10-09T10:00:00Z", time_spent: 900 }),
      completion("one", { time_spent: 20 }),
      completion("two", { time_spent: 40 }),
      completion("three"),
      completion("four", { time_spent: 0 }),
      completion("not-complete", { status: "in_progress", time_spent: 900 }),
    ])
    expect(data.weeklyActivity.at(-1)).toMatchObject({ lessonsCompleted: 4, minutes: 1, recordedSeconds: 60, timedLessons: 2 })
    expect(data.weeklyActivity.at(-2)?.lessonsCompleted).toBe(0)
  })

  it("does not fabricate fifteen minutes when no duration is recorded", () => {
    const data = build([completion("one"), completion("two", { time_spent: -50 }), completion("three", { time_spent: NaN }), completion("four", { time_spent: 0 })])
    expect(data.weeklyActivity.at(-1)).toMatchObject({ lessonsCompleted: 4, minutes: 0, timedLessons: 0 })
  })

  it("excludes undated, invalid, future and out-of-week timestamps from weekly activity", () => {
    const data = build([
      completion("one", { completed_at: null }), completion("two", { completed_at: "invalid" }),
      completion("three", { completed_at: "2026-10-03T23:59:59Z" }),
      completion("four", { completed_at: "2026-10-10T13:00:00Z" }),
      completion("five", { completed_at: "2026-10-04T00:00:00Z", time_spent: 120 }),
    ])
    expect(data.completions).toHaveLength(5)
    expect(data.weeklyActivity[0]).toMatchObject({ dateStr: "2026-10-04", lessonsCompleted: 1, minutes: 2 })
    expect(data.weeklyActivity.slice(1).every(day => day.lessonsCompleted === 0)).toBe(true)
  })
})

describe("complete queries and failure boundaries", () => {
  it("paginates beyond server row caps without stopping at 50 or 500 completions", async () => {
    const rows = Array.from({ length: 1051 }, (_, index) => ({ id: String(index).padStart(4, "0") }))
    const cursors: (string | null)[] = []
    const result = await fetchDashboardRows(async afterId => {
      cursors.push(afterId)
      const remaining = rows.filter(row => afterId === null || row.id > afterId)
      return { data: remaining.slice(0, 100), count: remaining.length, error: null }
    }, "lesson progress")
    expect(result).toEqual(rows)
    expect(cursors).toHaveLength(11)
  })

  it("rejects an error on a later page rather than returning partial progress", async () => {
    await expect(fetchDashboardRows(async afterId => afterId
      ? { data: null, error: { message: "offline" } }
      : { data: [{ id: "first" }], count: 2, error: null }, "lesson progress")).rejects.toThrow("Dashboard lesson progress unavailable")
  })

  it("rejects a stalled or incomplete result instead of looping or showing false counts", async () => {
    await expect(fetchDashboardRows(async () => ({ data: [{ id: "same" }], count: 5, error: null }), "lesson progress")).rejects.toThrow("incomplete")
  })

  it("supports a successful zero-record result", async () => {
    expect(await fetchDashboardRows(async () => ({ data: [], count: 0, error: null }), "lesson progress")).toEqual([])
  })
})

describe("identity and bookmarked destinations", () => {
  it("uses account names without inventing a placeholder person", () => {
    expect(dashboardGreetingName("  Priya Shah ", "Other Person")).toBe("Priya")
    expect(dashboardGreetingName(null, "Jordan Lee")).toBe("Jordan")
    expect(dashboardGreetingName(null)).toBeNull()
    expect(dashboardGreetingName({}, 12)).toBeNull()
  })
  it("maps old tabs to real routes without treating arbitrary input as a redirect", () => {
    expect(dashboardLegacyDestination("practice")).toBe("/practice")
    expect(dashboardLegacyDestination("career")).toBe("/career")
    expect(dashboardLegacyDestination("https://example.test")).toBeNull()
    expect(dashboardLegacyDestination("toString")).toBeNull()
    expect(dashboardLegacyDestination("home")).toBeNull()
  })
})
