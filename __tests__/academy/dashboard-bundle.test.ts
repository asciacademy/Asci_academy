import { beforeEach, describe, expect, it, vi } from "vitest"

const mocks = vi.hoisted(() => ({ getUser: vi.fn(), from: vi.fn() }))
vi.mock("@/utils/supabase/server", () => ({ createClient: async () => ({ auth: { getUser: mocks.getUser }, from: mocks.from }) }))
vi.mock("@/lib/curriculum-data", () => ({ CURRICULUM_COURSES: [] }))

import { getDashboardBundle } from "@/app/actions/user"

const user = { id: "verified-account", email: "priya@example.test", user_metadata: { full_name: "Priya Shah" } }
type Row = { id: string; [key: string]: unknown }
type Result = { data: Row | Row[] | null; error: { message: string } | null; count?: number }
let records: Record<string, Result>
let readPages: Record<string, number>

beforeEach(() => {
  vi.resetAllMocks()
  records = {
    profiles: { data: null, error: null }, enrollments: { data: [], error: null },
    lesson_progress: { data: [], error: null }, courses: { data: [], error: null },
  }
  readPages = {}
  mocks.getUser.mockResolvedValue({ data: { user }, error: null })
  mocks.from.mockImplementation((table: string) => {
    let afterId: string | null = null
    let limit = Infinity
    const result = () => {
      readPages[table] = (readPages[table] ?? 0) + 1
      const record = records[table]
      if (!Array.isArray(record.data)) return record
      const rows = record.data.filter(row => afterId === null || row.id > afterId)
      return { ...record, count: rows.length, data: rows.slice(0, limit) }
    }
    const query = {
      select: () => query,
      eq: () => query,
      order: () => query,
      limit: (size: number) => { limit = size; return query },
      gt: (_column: string, value: string) => { afterId = value; return query },
      maybeSingle: async () => result(),
      then: (resolve: (value: Result) => unknown) => Promise.resolve(result()).then(resolve),
    }
    return query
  })
})

describe("dashboard server bundle", () => {
  it("returns empty account records, not sample enrollments or fake personal scores", async () => {
    const bundle = await getDashboardBundle()
    expect(bundle?.profile).toMatchObject({ id: user.id, name: "Priya Shah", xp: null, streak_count: null })
    expect(bundle?.enrollments).toEqual([])
    expect(bundle?.gamificationStats).toMatchObject({ totalXp: null, streakCount: null, completedLessonsCount: 0, unlockedBadgeIds: [] })
    expect(bundle?.weeklyActivity.every(day => day.minutes === 0 && day.lessonsCompleted === 0)).toBe(true)
  })

  it.each(["profiles", "enrollments", "lesson_progress", "courses"])("surfaces %s errors rather than claiming an empty account", async table => {
    records[table] = { data: null, error: { message: "Database unavailable" } }
    await expect(getDashboardBundle()).rejects.toThrow(/Dashboard .* unavailable/)
  })

  it("loads all 1101 completion records, deduplicates them and retains short recent lists", async () => {
    const progress = Array.from({ length: 1101 }, (_, index) => ({
      id: String(index).padStart(5, "0"), lesson_id: `lesson-${index % 1100}`, status: "completed",
      completed_at: "2026-10-10T00:00:00Z", time_spent: null,
    }))
    records.lesson_progress.data = progress
    records.enrollments.data = [{
      id: "enrollment", status: "active", course: {
        id: "course", slug: "course", title: "Large course",
        modules: [{ id: "module", lessons: progress.map(row => ({ id: row.lesson_id })) }],
      },
    }]
    const bundle = await getDashboardBundle()
    expect(readPages.lesson_progress).toBe(3)
    expect(bundle?.enrollments[0]).toMatchObject({ totalLessons: 1100, completedLessons: 1100, progressPercent: 100 })
    expect(bundle?.gamificationStats.completedLessonsCount).toBe(1100)
    expect(bundle?.recentLogs).toHaveLength(5)
    expect(bundle?.activityEvents).toHaveLength(30)
    expect(bundle?.activityEvents[0]).toMatchObject({ assertions: "Lesson completion recorded", xp: "" })
    expect(bundle?.gamificationStats).not.toHaveProperty("challengesSolved")
  })

  it("rejects an unauthenticated caller before reading records even with a passed identity", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null })
    expect(await getDashboardBundle(user)).toBeNull()
    expect(mocks.from).not.toHaveBeenCalled()
  })
})
