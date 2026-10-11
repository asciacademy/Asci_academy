import { describe, it, expect, vi, beforeEach } from "vitest"
import React, { useState } from "react"
import { renderToStaticMarkup } from "react-dom/server"

// Mock router
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => "/dashboard",
  useSearchParams: () => new URLSearchParams(),
}))

// Mock admin context
vi.mock("@/context/admin-context", () => ({
  useAdmin: () => ({
    isAdmin: false,
  }),
}))

vi.mock("@/app/actions/unstop", () => ({
  getEcosystemData: vi.fn().mockResolvedValue({
    hackathons: [],
    jobs: [],
    assessments: [],
    mentors: [],
    bookings: [],
    teammatePosts: [],
    potd: null,
    ambassador: null,
    atsResume: null,
  }),
}))

let currentIsLoaded = false

vi.mock("@/lib/unstop-store", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/unstop-store")>()
  return {
    ...actual,
    useUnstopEcosystem: () => ({
      ...actual.useUnstopEcosystem(),
      isLoaded: currentIsLoaded,
    }),
  }
})

describe("DashboardResumeAts Hook Order & Lifecycle", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    currentIsLoaded = false
  })

  it("should render skeleton when isLoaded is false without throwing Hook order errors", async () => {
    const { DashboardResumeAts } = await import("@/components/dashboard/dashboard-resume-ats")
    
    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {})

    // Render 1: isLoaded = false (Skeleton)
    currentIsLoaded = false
    const markup1 = renderToStaticMarkup(React.createElement(DashboardResumeAts))
    expect(markup1).toBeDefined()
    expect(markup1).toContain('aria-busy="true"')

    // Render 2: isLoaded = true (Full ATS Section)
    currentIsLoaded = true
    const markup2 = renderToStaticMarkup(React.createElement(DashboardResumeAts))
    expect(markup2).toBeDefined()
    expect(markup2).toContain("dashboard-ats-resume-section")

    // Verify zero React hook order violation errors logged
    expect(consoleErrorSpy).not.toHaveBeenCalledWith(
      expect.stringContaining("React has detected a change in the order of Hooks")
    )

    consoleErrorSpy.mockRestore()
  }, 30000)

  it("should render full ATS reviewer and career tab with resume selected", async () => {
    const { DashboardCareer } = await import("@/components/dashboard/dashboard-career")
    currentIsLoaded = true
    const markup = renderToStaticMarkup(React.createElement(DashboardCareer, { initialSubTab: "resume" }))
    expect(markup).toBeDefined()
    expect(markup).toContain("Resume")
    expect(markup).toContain("dashboard-ats-resume-section")
  }, 30000)
})
