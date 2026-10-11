import React, { type ReactNode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { buildDashboardLearningData } from "@/lib/academy/dashboard-data"

const mocks = vi.hoisted(() => ({ getUser: vi.fn(), getDashboardBundle: vi.fn() }))
vi.mock("@/utils/supabase/server", () => ({ createClient: async () => ({ auth: { getUser: mocks.getUser } }) }))
vi.mock("@/app/actions/user", () => ({ getDashboardBundle: mocks.getDashboardBundle }))
vi.mock("next/navigation", () => ({ redirect: (href: string) => { throw new Error(`REDIRECT:${href}`) } }))
vi.mock("@/components/academy/academy-shell", () => ({ AcademyPageShell: ({ children }: { children: ReactNode }) => <main>{children}</main> }))
vi.mock("@/lib/academy/catalog", () => ({
  LEARNING_LANGUAGES: [{ slug: "python", name: "Python", shortLabel: "Py", description: "Learn Python basics.", tutorialHref: "/tutorials/python", practiceHref: "/practice/python" }],
}))

import DashboardPage from "@/app/dashboard/page"
import { LearningDashboard } from "@/components/academy/learning-dashboard"

const now = new Date("2026-10-10T12:00:00Z")
const empty = buildDashboardLearningData({ enrollments: [], progress: [], curriculum: [], now })
const user = { id: "verified", user_metadata: { full_name: "Priya Shah" } }

beforeEach(() => {
  vi.resetAllMocks()
  mocks.getUser.mockResolvedValue({ data: { user }, error: null })
  mocks.getDashboardBundle.mockResolvedValue({ ...empty, profile: { name: "Priya Shah" } })
  vi.spyOn(console, "warn").mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

describe("learning dashboard UI", () => {
  it("shows a verified greeting, real starter destinations and an honest empty account", async () => {
    const html = renderToStaticMarkup(await DashboardPage())
    expect(html).toContain("Welcome back, Priya")
    expect(html).toContain("No enrolled courses yet")
    expect(html).toContain("No lesson completions recorded this week")
    expect(html).toContain('href="/tutorials/python"')
    expect(html).toContain('href="/practice/python"')
    expect(html).toContain('href="/projects"')
    expect(html).toContain('href="/career"')
    expect(html).not.toMatch(/Aaditya|2450|14-day|Specialist|Verified Pass/)
  })

  it.each(["null", "error"])("shows unavailable with a retry after a %s bundle instead of sample progress", async state => {
    if (state === "error") mocks.getDashboardBundle.mockRejectedValue(new Error("offline"))
    else mocks.getDashboardBundle.mockResolvedValue(null)
    const html = renderToStaticMarkup(await DashboardPage())
    expect(html).toContain("Your learning data is unavailable")
    expect(html).toContain('href="/dashboard"')
    expect(html).toContain("Try again")
    expect(html).not.toContain("No enrolled courses yet")
    expect(html).not.toContain("Your week in learning")
    expect(html).not.toMatch(/Aaditya|68%|2450|Data Structures &amp; Algorithms/)
  })

  it("renders completion units and recorded minutes without claiming a coding verdict", () => {
    const course = { id: "python", slug: "python", title: "Python basics", modules: [{ id: "basics", lessons: [{ id: "one", title: "Variables" }, { id: "two", title: "Functions" }] }] }
    const data = buildDashboardLearningData({
      enrollments: [{ id: "enrollment", status: "active", course }], curriculum: [course], now,
      progress: [{ id: "done", lesson_id: "one", completed_at: now.toISOString(), status: "completed", time_spent: 120 }],
    })
    const html = renderToStaticMarkup(<LearningDashboard data={data} greetingName="Priya" />)
    expect(html).toContain("1 of 2 lessons completed")
    expect(html).toContain('aria-valuenow="50"')
    expect(html).toContain("2 min")
    expect(html).toContain("recorded learning time")
    expect(html).toContain('href="/courses/python/learn/basics/two"')
    expect(html).toContain("Continue learning")
    expect(html).not.toMatch(/Verified Pass|Accepted|XP|problems solved/)
  })

  it("keeps unauthenticated users on the existing login redirect", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null })
    await expect(DashboardPage()).rejects.toThrow("REDIRECT:/login?next=/dashboard")
    expect(mocks.getDashboardBundle).not.toHaveBeenCalled()
  })

  it("fails closed when auth returns an error alongside user data", async () => {
    mocks.getUser.mockResolvedValue({ data: { user }, error: new Error("invalid token") })
    await expect(DashboardPage()).rejects.toThrow("REDIRECT:/login?next=/dashboard")
    expect(mocks.getDashboardBundle).not.toHaveBeenCalled()
  })

  it("maps an old practice bookmark after authenticating", async () => {
    await expect(DashboardPage({ searchParams: Promise.resolve({ tab: "practice" }) })).rejects.toThrow("REDIRECT:/practice")
    expect(mocks.getUser).toHaveBeenCalledOnce()
    expect(mocks.getDashboardBundle).not.toHaveBeenCalled()
  })
})
