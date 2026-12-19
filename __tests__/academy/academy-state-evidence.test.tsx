import { renderToStaticMarkup } from "react-dom/server"
import type { ReactNode } from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  getDashboardBundle: vi.fn(),
}))

vi.mock("next/cache", () => ({
  unstable_cache: <T extends (...args: never[]) => unknown>(fn: T) => fn,
  revalidatePath: vi.fn(),
}))
vi.mock("@/components/academy/academy-shell", () => ({
  AcademyPageShell: ({ children }: { children: ReactNode }) => <main id="academy-main">{children}</main>,
}))
vi.mock("@/components/learn/PublicShell", () => ({
  default: ({ children }: { children: ReactNode }) => <main id="academy-main">{children}</main>,
}))
vi.mock("@/utils/supabase/server", () => ({
  createClient: async () => ({ auth: { getUser: mocks.getUser } }),
}))
vi.mock("@/app/actions/user", () => ({ getDashboardBundle: mocks.getDashboardBundle }))
vi.mock("next/navigation", () => ({
  redirect: (href: string) => { throw new Error(`REDIRECT:${href}`) },
  notFound: () => { throw new Error("NEXT_NOT_FOUND") },
}))

import CoursesPage from "@/app/courses/page"
import CoursesLoading from "@/app/courses/loading"
import DashboardPage from "@/app/dashboard/page"
import DashboardLoading from "@/app/dashboard/loading"
import PracticePage from "@/app/practice/page"
import PracticeLoading from "@/app/practice/loading"
import { AcademyCourseCatalog } from "@/components/academy/course-catalog"
import { LearningDashboard } from "@/components/academy/learning-dashboard"
import { PracticeCatalog } from "@/components/academy/practice-catalog"

const user = { id: "verified-account", user_metadata: { full_name: "Priya Shah" } }
const weeklyActivity = Array.from({ length: 7 }, (_, index) => ({
  day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][index],
  dateStr: `2026-10-${String(index + 4).padStart(2, "0")}`,
  minutes: 0,
  solved: 0,
  lessonsCompleted: 0,
  recordedSeconds: 0,
  timedLessons: 0,
}))

beforeEach(() => {
  vi.resetAllMocks()
  mocks.getUser.mockResolvedValue({ data: { user }, error: null })
  mocks.getDashboardBundle.mockResolvedValue({
    profile: { name: "Priya Shah" },
    enrollments: [],
    weeklyActivity,
  })
  vi.spyOn(console, "warn").mockImplementation(() => {})
})

afterEach(() => vi.restoreAllMocks())

describe("Academy route loading evidence", () => {
  it.each([
    ["course catalog", CoursesLoading, null],
    ["learning dashboard", DashboardLoading, "Loading student workspace"],
    ["practice catalog", PracticeLoading, "Loading coding practice arena"],
  ])("keeps the %s loading state accessible and content-free", (_name, Loading, label) => {
    const html = renderToStaticMarkup(<Loading />)
    expect(html).toContain('aria-busy="true"')
    if (label) expect(html).toContain(`aria-label="${label}"`)
    expect(html).not.toContain("No enrolled courses yet")
    expect(html).not.toContain("No exercises match those filters")
  })
})

describe("Academy course catalog states", () => {
  it("renders a successful filtered catalog with tutorial continuation", async () => {
    const html = renderToStaticMarkup(await CoursesPage({ searchParams: Promise.resolve({ language: "python" }) }))
    expect(html).toContain(">Courses</h1>")
    expect(html).toContain("course")
    expect(html).toContain('aria-label="Search and filter courses"')
    expect(html).toContain('value="python"')
    expect(html).not.toContain("No courses match these filters")
  })

  it("keeps empty and malformed filters honest instead of showing unrelated courses", () => {
    const empty = renderToStaticMarkup(<AcademyCourseCatalog filters={{ q: "this-course-does-not-exist" }} />)
    expect(empty).toContain("No courses match these filters")
    expect(empty).toContain("Browse tutorials")
    expect(empty).not.toContain('data-testid="course-detail-hero"')

    const malformed = renderToStaticMarkup(<AcademyCourseCatalog filters={{ language: "not-a-language" }} />)
    expect(malformed).toContain("Unknown language")
    expect(malformed).toContain("No courses match these filters")
  })
})

describe("Academy practice catalog states", () => {
  it("renders a successful language flow with reachable tutorial and course destinations", async () => {
    const html = renderToStaticMarkup(await PracticePage({ searchParams: Promise.resolve({ language: "python" }) }))
    expect(html).toContain("Filter by language")
    expect(html).toContain("exercise")
    expect(html).toContain('href="/tutorials/python"')
    expect(html).toContain('href="/courses?language=python"')
    expect(html).toContain('aria-labelledby="exercise-results-heading"')
  })

  it("renders an empty state for incompatible filters without a challenge fallback", () => {
    const html = renderToStaticMarkup(<PracticeCatalog filters={{ language: "python", difficulty: "Hard" }} />)
    expect(html).toContain("No exercises match those filters")
    expect(html).toContain("Clear filters")
    expect(html).not.toContain('id="practice-code"')
  })
})

describe("Academy learning dashboard states", () => {
  it.each(["null bundle", "server error"])("redirects unprofiled user to onboarding before rendering dashboard (%s)", async state => {
    if (state === "null bundle") mocks.getDashboardBundle.mockResolvedValue(null)
    else mocks.getDashboardBundle.mockRejectedValue(new Error("database unavailable"))

    await expect(DashboardPage()).rejects.toThrow("REDIRECT:/onboarding")
  })

  it("redirects unprofiled account to onboarding instead of rendering sample progress", async () => {
    await expect(DashboardPage()).rejects.toThrow("REDIRECT:/onboarding")
  })

  it("renders progress and accessible status for a successful enrolled account", () => {
    const html = renderToStaticMarkup(
      <LearningDashboard
        greetingName="Priya"
        data={{
          weeklyActivity,
          enrollments: [{
            enrollmentId: "enrollment-1",
            status: "active",
            courseId: "python",
            slug: "python",
            title: "Python foundations",
            thumbnail: null,
            isPremium: false,
            totalLessons: 2,
            completedLessons: 1,
            progressPercent: 50,
            progressAvailable: true,
            href: "/courses/python",
            continueHref: "/courses/python/learn/basics/functions",
            nextLessonTitle: "Functions",
            lastCompletedAt: "2026-10-09T12:00:00Z",
          }],
        }}
      />,
    )
    expect(html).toContain("Python foundations")
    expect(html).toContain('role="progressbar"')
    expect(html).toContain('aria-valuenow="50"')
    expect(html).toContain("Continue course")
    expect(html).toContain('href="/courses/python/learn/basics/functions"')
  })
})
