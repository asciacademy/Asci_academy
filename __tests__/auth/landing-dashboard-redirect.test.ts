import { beforeEach, afterEach, describe, expect, it, vi } from "vitest"
import { NextRequest } from "next/server"

vi.mock("server-only", () => ({}))

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  createServerClient: vi.fn(),
  getViewerId: vi.fn(),
  redirect: vi.fn((path: string) => {
    throw new Error(`REDIRECT:${path}`)
  }),
}))

vi.mock("@supabase/ssr", () => ({
  createServerClient: mocks.createServerClient,
}))

vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
}))

vi.mock("@/lib/auth", () => ({
  getViewerId: mocks.getViewerId,
}))

vi.mock("@/lib/supabase/env", () => ({
  supabaseConfigured: true,
}))

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}))

vi.mock("@/lib/courses-fallback", () => ({
  getFallbackLandingCatalog: () => ({
    courses: [],
    topics: [],
    paths: [],
  }),
}))

vi.mock("@/lib/feeds", () => ({
  getFeedListings: vi.fn(async () => []),
}))

import { updateSession } from "@/utils/supabase/middleware"
import LandingPage from "@/app/page"

describe("Landing intro & dashboard auto-redirect", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null })
    mocks.createServerClient.mockReturnValue({ auth: { getUser: mocks.getUser } })
    mocks.getViewerId.mockResolvedValue(null)
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co")
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test-anon-key")
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it("serves the landing page to unauthenticated visitors without redirecting", async () => {
    const req = new NextRequest("https://asci.example/")
    const res = await updateSession(req)
    expect(res.status).toBe(200)
    expect(res.headers.get("location")).toBeNull()
  })

  it.each(["/", "/login", "/signup", "/auth/login", "/auth/signup"])(
    "auto-redirects signed-in users from %s to /dashboard in middleware",
    async (path) => {
      mocks.getUser.mockResolvedValueOnce({ data: { user: { id: "user-123" } }, error: null })
      const req = new NextRequest(`https://asci.example${path}`, {
        headers: { cookie: "sb-example-auth-token=valid" },
      })
      const res = await updateSession(req)
      expect(res.status).toBe(307)
      expect(new URL(res.headers.get("location")!).pathname).toBe("/dashboard")
    },
  )

  it("auto-redirects signed-in users from LandingPage server component to /dashboard", async () => {
    mocks.getViewerId.mockResolvedValueOnce("user-123")
    await expect(LandingPage()).rejects.toThrow("REDIRECT:/dashboard")
    expect(mocks.redirect).toHaveBeenCalledWith("/dashboard")
  })

  it("renders LandingPage normally for unauthenticated guests", async () => {
    mocks.getViewerId.mockResolvedValueOnce(null)
    const tree = await LandingPage()
    expect(tree).toBeTruthy()
    expect(mocks.redirect).not.toHaveBeenCalled()
  })

  it("redirects unauthenticated users from /dashboard to /auth/login", async () => {
    const req = new NextRequest("https://asci.example/dashboard")
    const res = await updateSession(req)
    expect(res.status).toBe(307)
    const dest = new URL(res.headers.get("location")!)
    expect(dest.pathname).toBe("/auth/login")
    expect(dest.searchParams.get("next")).toBe("/dashboard")
  })
})
