import { beforeEach, afterEach, describe, expect, it, vi } from "vitest"
import { NextRequest } from "next/server"

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(), from: vi.fn(), createClient: vi.fn(), profile: vi.fn(),
  setEnabled: vi.fn(), resolveReview: vi.fn(), getPendingReviews: vi.fn(),
}))
vi.mock("@/utils/supabase/server", () => ({ createClient: mocks.createClient }))
vi.mock("@supabase/ssr", () => ({ createServerClient: mocks.createClient }))
vi.mock("next/cache", () => ({ revalidatePath: vi.fn(), unstable_cache: <T extends (...args: never[]) => unknown>(fn: T) => fn }))
vi.mock("next/navigation", () => ({ redirect: (path: string) => { throw new Error(`REDIRECT:${path}`) } }))
vi.mock("@/components/admin/admin-sidebar", () => ({ AdminSidebar: () => null }))
vi.mock("@/app/dashboard/DashboardShell", () => ({ default: ({ children }: { children: unknown }) => children }))
vi.mock("@/components/dashboard/dashboard-workspace", () => ({ DashboardWorkspace: () => null }))
vi.mock("@/app/actions/user", () => ({ getDashboardBundle: vi.fn() }))
vi.mock("next/headers", () => ({ cookies: vi.fn(async () => ({ get: () => ({ value: "admin" }), has: () => true })) }))
vi.mock("@/lib/intelligence/source-registry", () => ({ sourceRegistry: { setEnabled: mocks.setEnabled } }))
vi.mock("@/lib/intelligence/discovery", () => ({ runDiscoveryCycle: vi.fn(), getQueueTelemetry: vi.fn() }))
vi.mock("@/lib/intelligence/verification/engine", () => ({ OpportunityVerificationEngine: {} }))
vi.mock("@/lib/intelligence/change-detection", () => ({ OpportunityContinuousUpdater: {} }))
vi.mock("@/lib/intelligence/deduplication/review-store", () => ({ MergeReviewStore: { resolveReview: mocks.resolveReview, getPendingReviews: mocks.getPendingReviews } }))
vi.mock("@/lib/intelligence/deduplication/matcher", () => ({ OpportunityDeduplicationMatcher: {} }))
vi.mock("@/lib/intelligence/db", () => ({ getOpportunityVersions: vi.fn() }))
vi.mock("@/lib/curriculum-data", () => ({ getCurriculumCourseBySlug: () => undefined }))

import { updateSession } from "@/utils/supabase/middleware"
import { verifyAdminAccess, updateSourceManagementAction, adminApproveOpportunityAction } from "@/app/actions/admin-opportunities"
import { resolveMergeReviewAction, getPendingMergeReviewsAction } from "@/app/actions/deduplication"
import { generateCertificateAction } from "@/app/actions/certificates"
import AdminLayout from "@/app/admin/layout"
import DashboardPage from "@/app/dashboard/page"

beforeEach(() => {
  vi.resetAllMocks()
  mocks.getUser.mockResolvedValue({ data: { user: null }, error: null })
  mocks.profile.mockResolvedValue({ data: { role: "user" }, error: null })
  mocks.from.mockImplementation(() => ({ select: () => ({ eq: () => ({ maybeSingle: mocks.profile }) }) }))
  mocks.createClient.mockResolvedValue({ auth: { getUser: mocks.getUser }, from: mocks.from })
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co")
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test-key")
})
afterEach(() => vi.unstubAllEnvs())

describe("protected route authentication", () => {
  it("admin layout rejects demo cookie without verified authentication", async () => {
    await expect(AdminLayout({ children: null })).rejects.toThrow("REDIRECT:/auth/login?next=%2Fadmin")
  })
  it("admin layout rejects an authenticated ordinary user with demo cookie", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "verified-id" } }, error: null })
    await expect(AdminLayout({ children: null })).rejects.toThrow("REDIRECT:/")
  })
  it("dashboard rejects demo cookie without falling back to unverified session data", async () => {
    const getSession = vi.fn(async () => ({ data: { session: { user: { id: "forged" } } } }))
    mocks.createClient.mockResolvedValue({ auth: { getUser: mocks.getUser, getSession } })
    await expect(DashboardPage()).rejects.toThrow("REDIRECT:/auth/login")
    expect(getSession).not.toHaveBeenCalled()
  })
  it.each(["/admin", "/dashboard", "/profile"])("rejects forged demo cookie on %s including prefetch", async (path) => {
    const request = new NextRequest(`https://example.test${path}`, {
      headers: { cookie: "demo_bypass=admin", "next-router-prefetch": "1" },
    })
    const response = await updateSession(request)
    expect(response.status).toBe(307)
    expect(new URL(response.headers.get("location")!).pathname).toBe("/auth/login")
  })
  it("fails closed when authentication is not configured", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "")
    const response = await updateSession(new NextRequest("https://example.test/admin", { headers: { cookie: "demo_bypass=admin" } }))
    expect(response.status).toBe(307)
  })
})

describe("admin action authorization", () => {
  it("rejects the demo admin cookie without an authenticated user", async () => {
    expect(await verifyAdminAccess()).toEqual({ isAdmin: false })
    expect(mocks.from).not.toHaveBeenCalled()
  })
  it("blocks direct privileged action calls before side effects", async () => {
    expect((await updateSourceManagementAction("source", { enabled: false })).success).toBe(false)
    expect((await adminApproveOpportunityAction("opportunity")).success).toBe(false)
    expect((await resolveMergeReviewAction("review", "merge")).success).toBe(false)
    await expect(getPendingMergeReviewsAction()).rejects.toThrow("Unauthorized")
    expect(mocks.setEnabled).not.toHaveBeenCalled()
    expect(mocks.resolveReview).not.toHaveBeenCalled()
    expect(mocks.getPendingReviews).not.toHaveBeenCalled()
    expect(mocks.from).not.toHaveBeenCalled()
  })
  it.each(["user", null, "admin", "super_admin"])("requires a database admin role: %s", async (role) => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "verified-id", email: "verified@example.test" } }, error: null })
    mocks.profile.mockResolvedValue({ data: role ? { role } : null, error: null })
    expect((await verifyAdminAccess()).isAdmin).toBe(role === "admin" || role === "super_admin")
  })
  it("denies lookup errors even when stale data contains admin", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "verified-id" } }, error: null })
    mocks.profile.mockResolvedValue({ data: { role: "admin" }, error: new Error("offline") })
    expect((await verifyAdminAccess()).isAdmin).toBe(false)
  })
  it("does not grant test-environment permissions on auth exceptions", async () => {
    mocks.createClient.mockRejectedValue(new Error("offline"))
    expect(await verifyAdminAccess()).toEqual({ isAdmin: false })
  })
  it("denies invalid authentication even if user data is present", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "unverified" } }, error: new Error("invalid token") })
    expect((await verifyAdminAccess()).isAdmin).toBe(false)
    expect(mocks.from).not.toHaveBeenCalled()
  })
})

describe("certificate issuance", () => {
  const payload = { courseId: "unknown-course", courseTitle: "Test", recipientName: "Guest", isCompleted: true, progressPercent: 100 }
  it("rejects guest issuance despite demo cookie and completion claims", async () => {
    expect((await generateCertificateAction(payload)).success).toBe(false)
    expect(mocks.from).not.toHaveBeenCalled()
  })
  it("rejects caller-supplied completion without a verifiable course", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "verified-id" } }, error: null })
    const query: any = { select: () => query, eq: () => query, maybeSingle: async () => ({ data: null, error: null }) }
    mocks.from.mockReturnValue(query)
    expect(await generateCertificateAction(payload)).toEqual({ success: false, error: "Unable to verify course completion." })
  })
  it.each([false, true])("requires verified completion and persisted issuance (completed: %s)", async (completed) => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "verified-id" } }, error: null })
    const insert = vi.fn()
    mocks.from.mockImplementation((table: string) => {
      const result = table === "courses"
        ? { id: "course", modules: [{ lessons: [{ id: "lesson" }] }] }
        : table === "enrollments" ? { status: "active" } : null
      const query: any = {
        select: () => query, eq: () => query,
        maybeSingle: async () => ({ data: result, error: null }),
        in: async () => ({ data: completed ? [{ lesson_id: "lesson" }] : [], error: null }),
        insert,
      }
      insert.mockReturnValue({ select: () => ({ maybeSingle: async () => ({ data: null, error: { message: "offline" } }) }) })
      return query
    })
    const result = await generateCertificateAction(payload)
    expect(result.success).toBe(false)
    if (completed) {
      expect(result.error).toBe("Failed to save certificate.")
      expect(insert).toHaveBeenCalledOnce()
    } else {
      expect(result.error).toContain("Course incomplete")
      expect(insert).not.toHaveBeenCalled()
    }
  })
})
