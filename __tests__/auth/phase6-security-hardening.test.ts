import { beforeEach, afterEach, describe, expect, it, vi } from "vitest"
import fs from "fs"
import path from "path"

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  from: vi.fn(),
  createClient: vi.fn(),
  listPaymentOrders: vi.fn(),
  getPaymentOrder: vi.fn(),
  updatePaymentOrder: vi.fn(),
  analyzeResumeDocument: vi.fn(),
}))

vi.mock("@/utils/supabase/server", () => ({ createClient: mocks.createClient }))
vi.mock("@/lib/supabase-payments", () => ({
  listPaymentOrders: mocks.listPaymentOrders,
  getPaymentOrder: mocks.getPaymentOrder,
  updatePaymentOrder: mocks.updatePaymentOrder,
}))
vi.mock("@/lib/resume-analyzer", () => ({
  analyzeResumeDocument: mocks.analyzeResumeDocument,
  generateResumeRecommendations: vi.fn(),
}))

import { GET, POST } from "@/app/api/payments/verify/route"
import { analyzeResumeFileAction } from "@/app/actions/resume-analyzer"
import { recordLessonCompletion } from "@/app/actions/gamification"

describe("Phase 6: Security and Database Hardening", () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 1. PAYMENT VERIFICATION API AUTHORIZATION & IDEMPOTENCY
  // ──────────────────────────────────────────────────────────────────────────
  describe("1. Payment Verification API Authorization & Idempotency", () => {
    it("GET rejects unauthenticated requests with 401", async () => {
      mocks.getUser.mockResolvedValue({ data: { user: null }, error: null })
      mocks.createClient.mockResolvedValue({ auth: { getUser: mocks.getUser } })

      const req = new Request("https://example.com/api/payment/verify")
      const res = await GET(req)
      expect(res.status).toBe(401)
      expect(await res.text()).toBe("Unauthorized")
    })

    it("GET rejects ordinary users with 403 Forbidden", async () => {
      mocks.getUser.mockResolvedValue({ data: { user: { id: "user-123" } }, error: null })
      mocks.from.mockReturnValue({
        select: () => ({ eq: () => ({ single: async () => ({ data: { role: "user" }, error: null }) }) }),
      })
      mocks.createClient.mockResolvedValue({
        auth: { getUser: mocks.getUser },
        from: mocks.from,
      })

      const req = new Request("https://example.com/api/payment/verify")
      const res = await GET(req)
      expect(res.status).toBe(403)
      expect(await res.text()).toBe("Forbidden")
    })

    it.each(["admin", "super_admin"])("GET permits %s users to inspect payment orders", async (role) => {
      mocks.getUser.mockResolvedValue({ data: { user: { id: "admin-123" } }, error: null })
      mocks.from.mockReturnValue({
        select: () => ({ eq: () => ({ single: async () => ({ data: { role }, error: null }) }) }),
      })
      mocks.listPaymentOrders.mockResolvedValue([
        { orderId: "ord-1", status: "pending", createdAt: new Date().toISOString() },
      ])
      mocks.createClient.mockResolvedValue({
        auth: { getUser: mocks.getUser },
        from: mocks.from,
      })

      const req = new Request("https://example.com/api/payment/verify")
      const res = await GET(req)
      expect(res.status).toBe(200)
      const data = await res.json()
      expect(data.orders).toHaveLength(1)
    })

    it("POST rejects missing orderId or non-boolean approved parameter with 400", async () => {
      mocks.getUser.mockResolvedValue({ data: { user: { id: "admin-123" } }, error: null })
      mocks.from.mockReturnValue({
        select: () => ({ eq: () => ({ single: async () => ({ data: { role: "admin" }, error: null }) }) }),
      })
      mocks.createClient.mockResolvedValue({
        auth: { getUser: mocks.getUser },
        from: mocks.from,
      })

      const invalidReq = new Request("https://example.com/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: "", approved: "yes" }),
      })
      const res = await POST(invalidReq)
      expect(res.status).toBe(400)
    })

    it("POST enforces idempotency: already resolved orders do not re-apply duration extension", async () => {
      mocks.getUser.mockResolvedValue({ data: { user: { id: "admin-123", email: "admin@asci.academy" } }, error: null })
      const updateMock = vi.fn()
      mocks.from.mockImplementation((table: string) => {
        if (table === "profiles") {
          return {
            select: () => ({ eq: () => ({ single: async () => ({ data: { role: "admin" }, error: null }) }) }),
            update: updateMock,
          }
        }
        return {}
      })
      mocks.getPaymentOrder.mockResolvedValue({
        orderId: "ord-100",
        userId: "student-1",
        plan: "pro",
        billingCycle: "monthly",
        status: "verified", // Already verified!
      })
      mocks.createClient.mockResolvedValue({
        auth: { getUser: mocks.getUser },
        from: mocks.from,
      })

      const req = new Request("https://example.com/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: "ord-100", approved: true }),
      })
      const res = await POST(req)
      expect(res.status).toBe(200)
      const json = await res.json()
      expect(json.message).toContain("already been resolved")
      expect(mocks.updatePaymentOrder).not.toHaveBeenCalled()
      expect(updateMock).not.toHaveBeenCalled()
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. RESUME FILE UPLOAD RESTRICTIONS & PRIVACY
  // ──────────────────────────────────────────────────────────────────────────
  describe("2. Resume File Upload Restrictions & Privacy", () => {
    it("rejects unsupported executable extensions (.exe, .sh)", async () => {
      const formData = new FormData()
      const fakeFile = new File(["malicious payload"], "exploit.exe", { type: "application/octet-stream" })
      formData.append("file", fakeFile)

      const result = await analyzeResumeFileAction(formData)
      expect(result.success).toBe(false)
      expect(result.error).toContain("Unsupported file format")
    })

    it("rejects files exceeding the 10MB size limit", async () => {
      const formData = new FormData()
      // Simulate file size larger than 10MB
      const largeFile = new File(["x"], "giant_resume.pdf", { type: "application/pdf" })
      Object.defineProperty(largeFile, "size", { value: 11 * 1024 * 1024 })
      formData.append("file", largeFile)

      const result = await analyzeResumeFileAction(formData)
      expect(result.success).toBe(false)
      expect(result.error).toContain("exceeds the 10MB limit")
      expect(mocks.analyzeResumeDocument).not.toHaveBeenCalled()
    })

    it("rejects empty zero-byte files", async () => {
      const formData = new FormData()
      const emptyFile = new File([], "empty.pdf", { type: "application/pdf" })
      Object.defineProperty(emptyFile, "size", { value: 0 })
      formData.append("file", emptyFile)

      const result = await analyzeResumeFileAction(formData)
      expect(result.success).toBe(false)
      expect(result.error).toContain("file is empty")
      expect(mocks.analyzeResumeDocument).not.toHaveBeenCalled()
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. PERSISTENT PROGRESS & DUPLICATE XP MUTATION PREVENTION
  // ──────────────────────────────────────────────────────────────────────────
  describe("3. Progress & Replay XP Exploitation Prevention", () => {
    it("returns 0 XP on duplicate lesson completion and does not inflate user XP", async () => {
      mocks.getUser.mockResolvedValue({ data: { user: { id: "scholar-99" } }, error: null })
      const updateProfileMock = vi.fn()
      mocks.from.mockImplementation((table: string) => {
        if (table === "profiles") {
          return {
            select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { id: "scholar-99", xp: 500, streak_count: 5, last_active_date: "2026-10-10" }, error: null }) }) }),
            update: updateProfileMock,
          }
        }
        if (table === "lesson_progress") {
          return {
            select: () => ({
              eq: () => ({
                eq: () => ({
                  maybeSingle: async () => ({ data: { id: "lp-1", status: "completed" }, error: null }),
                }),
              }),
            }),
          }
        }
        return {}
      })
      mocks.createClient.mockResolvedValue({
        auth: { getUser: mocks.getUser },
        from: mocks.from,
      })

      const res = await recordLessonCompletion("lesson-variables", "python")
      expect(res.success).toBe(true)
      expect(res.xpEarned).toBe(0)
      expect(res.newTotalXp).toBe(500)
      expect(res.message).toContain("already completed")
      expect(updateProfileMock).not.toHaveBeenCalled()
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. DATABASE RLS MIGRATION HARDENING VALIDATION
  // ──────────────────────────────────────────────────────────────────────────
  describe("4. Database RLS Migration Policies", () => {
    it("production_security_hardening_phase6.sql exists and enforces strict constraints", () => {
      const migrationPath = path.join(process.cwd(), "supabase", "migrations", "production_security_hardening_phase6.sql")
      expect(fs.existsSync(migrationPath)).toBe(true)

      const sql = fs.readFileSync(migrationPath, "utf-8")
      // Check payment orders policy prevents self-verification
      expect(sql).toContain("WITH CHECK (auth.uid() = user_id AND status IN ('pending', 'awaiting_verification'))")
      // Check admin check includes super_admin
      expect(sql).toContain("role IN ('admin', 'super_admin')")
      // Check certificates strictly checks user_id matches auth.uid()
      expect(sql).toContain("WITH CHECK (auth.uid() = user_id)")
    })
  })
})
