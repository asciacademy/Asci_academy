import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { NextRequest } from "next/server"
import { createHmac } from "node:crypto"
import fs from "node:fs"
import path from "node:path"

// ─── Hoisted Mocks ────────────────────────────────────────────────────────────
const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  ssrFrom: vi.fn(),
  createSsrClient: vi.fn(),
  svcFrom: vi.fn(),
  createServiceClient: vi.fn(),
  redirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`)
  }),
  analyzeResumeDocument: vi.fn(),
  generateResumeRecommendations: vi.fn(),
  sendMail: vi.fn(),
  generateAxelResponse: vi.fn(),
  runDiscoveryCycle: vi.fn(),
  fetchMock: vi.fn(),
}))

vi.mock("@/utils/supabase/server", () => ({
  createClient: mocks.createSsrClient,
}))

vi.mock("@/lib/supabase/service", () => ({
  createServiceRoleClient: mocks.createServiceClient,
  isServiceRoleConfigured: () => Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
  getServiceRoleConfig: () => ({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  }),
}))

vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
  unstable_rethrow: vi.fn(),
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
  unstable_cache: (fn: unknown) => fn,
}))

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    get: () => undefined,
    getAll: () => [],
    has: () => false,
  })),
  headers: vi.fn(async () => new Headers()),
}))

vi.mock("@/lib/resume-analyzer", () => ({
  analyzeResumeDocument: mocks.analyzeResumeDocument,
  generateResumeRecommendations: mocks.generateResumeRecommendations,
}))

vi.mock("@/lib/mailer", () => ({
  sendMail: mocks.sendMail,
  passwordChangedEmail: vi.fn(({ email }: { email: string }) => ({
    to: email,
    subject: "Password Changed",
    html: "<p>Changed</p>",
  })),
}))

vi.mock("@/lib/ai/axel-agent", () => ({
  generateAxelResponse: mocks.generateAxelResponse,
}))

vi.mock("@/lib/intelligence/discovery", () => ({
  runDiscoveryCycle: mocks.runDiscoveryCycle,
  triggerDiscoveryAsync: vi.fn(),
  getQueueTelemetry: vi.fn(async () => ({ pending: 0, processing: 0, completed: 0, failed: 0, total: 0 })),
  getFailedQueueItems: vi.fn(async () => []),
}))

vi.mock("@/lib/intelligence/verification/job-availability-service", () => ({
  JobAvailabilityService: {
    verifySingleJob: vi.fn(),
    sweepActiveJobs: vi.fn(),
  },
}))

vi.mock("@/lib/intelligence/change-detection", () => ({
  OpportunityChangeDetector: { detectDiff: vi.fn() },
  OpportunityContinuousUpdater: { processIncomingUpdate: vi.fn() },
  OpportunityExpirationService: { sweepAllExpired: vi.fn() },
}))

import { AuthError, requireRole, requireUser } from "@/lib/auth"
import { _resetRateLimitsForTests } from "@/lib/rate-limit"
import { confirmCoursePass } from "@/lib/pass-actions"
import { POST as CreateOrderPOST } from "@/app/api/payments/create-order/route"
import { POST as CreateSubscriptionPOST } from "@/app/api/payments/create-subscription/route"
import { GET as VerifyPaymentGET, POST as VerifyPaymentPOST } from "@/app/api/payments/verify/route"
import { POST as SubmitUtrPOST } from "@/app/api/payments/utr/route"
import { POST as CancelSubscriptionPOST } from "@/app/api/payments/cancel/route"
import { POST as CanonicalWebhookPOST } from "@/app/api/webhooks/razorpay/route"
import { POST as LegacyRazorpayWebhookPOST } from "@/app/api/razorpay/webhook/route"
import { POST as LegacyWebhookRazorpayPOST } from "@/app/api/webhook/razorpay/route"
import { POST as AxelChatPOST } from "@/app/api/axel/chat/route"
import { POST as ContactPOST } from "@/app/api/contact/route"
import { POST as NotifyPasswordPOST } from "@/app/api/notify/password-changed/route"
import { GET as CronDiscoveryGET, POST as CronDiscoveryPOST } from "@/app/api/cron/discovery/route"
import { analyzeResumeFileAction } from "@/app/actions/resume-analyzer"
import { updateLeadStatus, approveCommissionPayout, createGrowthCoupon } from "@/lib/growth-crm/actions"
import { detectAndApplyOpportunityUpdateAction, sweepOpportunityExpirationsAction } from "@/app/actions/change-detection"
import { retryFailedQueueItemAction } from "@/app/actions/discovery"
import { verifyJobAvailabilityAction } from "@/app/actions/career"
import { approveTestimonial } from "@/app/actions/testimonials"
import { awardUserXpServer } from "@/app/actions/gamification"
import DashboardAdminLayout from "@/app/dashboard/admin/layout"
import DashboardStudioLayout from "@/app/dashboard/studio/layout"
import DashboardEmployerLayout from "@/app/dashboard/employer/layout"
import CourseLearnLayout from "@/app/courses/[slug]/learn/layout"
import ResumePage from "@/app/resume/page"
import ResumeOptimizerPage from "@/app/resume/optimizer/page"
import ApplicationsPage from "@/app/applications/page"
import CareerApplicationsPage from "@/app/career/applications/page"
import NotificationsLayout from "@/app/notifications/layout"
import SavedLayout from "@/app/saved/layout"
import CampusAmbassadorPortalPage from "@/app/campus/ambassador/page"

function hmacHex(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex")
}

interface QueryChain {
  select: (...args: unknown[]) => QueryChain
  insert: (...args: unknown[]) => QueryChain
  update: (...args: unknown[]) => QueryChain
  delete: (...args: unknown[]) => QueryChain
  eq: (...args: unknown[]) => QueryChain
  in: (...args: unknown[]) => QueryChain
  is: (...args: unknown[]) => QueryChain
  neq: (...args: unknown[]) => QueryChain
  order: (...args: unknown[]) => QueryChain
  limit: (...args: unknown[]) => QueryChain
  maybeSingle: () => Promise<{ data: unknown; error: unknown }>
  single: () => Promise<{ data: unknown; error: unknown }>
  then: Promise<{ data?: unknown; error?: unknown }>["then"]
}

function makeChain(result: { data?: unknown; error?: unknown } = { data: null, error: null }): QueryChain {
  const resPromise = Promise.resolve(result)
  const chain: QueryChain = {
    select: vi.fn(() => chain),
    insert: vi.fn(() => chain),
    update: vi.fn(() => chain),
    delete: vi.fn(() => chain),
    eq: vi.fn(() => chain),
    in: vi.fn(() => chain),
    is: vi.fn(() => chain),
    neq: vi.fn(() => chain),
    order: vi.fn(() => chain),
    limit: vi.fn(() => chain),
    maybeSingle: vi.fn(() => resPromise),
    single: vi.fn(() => resPromise),
    then: (onFulfilled, onRejected) => resPromise.then(onFulfilled, onRejected),
  }
  return chain
}

describe("Phase 1 Security, Payments & Authorization Suite", () => {
  const KEY_ID = "rzp_test_12345"
  const KEY_SECRET = "rzp_secret_abcdef"
  const WEBHOOK_SECRET = "rzp_whsec_987654"

  beforeEach(() => {
    vi.resetAllMocks()
    _resetRateLimitsForTests()

    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co")
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test-anon-key")
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-service-role-key")
    vi.stubEnv("RAZORPAY_KEY_ID", KEY_ID)
    vi.stubEnv("RAZORPAY_KEY_SECRET", KEY_SECRET)
    vi.stubEnv("RAZORPAY_WEBHOOK_SECRET", WEBHOOK_SECRET)
    vi.stubEnv("RAZORPAY_PLAN_PRO_MONTHLY", "plan_pro_mo_123")

    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null })
    mocks.ssrFrom.mockImplementation(() => makeChain({ data: null, error: null }))
    mocks.svcFrom.mockImplementation(() => makeChain({ data: null, error: null }))

    mocks.createSsrClient.mockImplementation(async () => ({
      auth: { getUser: mocks.getUser },
      from: mocks.ssrFrom,
    }))

    mocks.createServiceClient.mockImplementation(() => ({
      from: mocks.svcFrom,
      auth: { admin: { updateUserById: vi.fn(async () => ({})) } },
    }))

    vi.stubGlobal("fetch", mocks.fetchMock)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  describe("1. Canonical Payment & Webhook Surface", () => {
    it("reduces payment APIs to the 6 canonical endpoints and removes legacy duplicates", async () => {
      const canonical = [
        "app/api/payments/create-order/route.ts",
        "app/api/payments/create-subscription/route.ts",
        "app/api/payments/verify/route.ts",
        "app/api/payments/utr/route.ts",
        "app/api/payments/cancel/route.ts",
        "app/api/webhooks/razorpay/route.ts",
      ]
      for (const rel of canonical) {
        expect(fs.existsSync(path.join(process.cwd(), rel)), `${rel} must exist`).toBe(true)
      }

      const removed = [
        "app/api/create-order/route.ts",
        "app/api/verify-payment/route.ts",
        "app/api/payment/create-order/route.ts",
        "app/api/payment/razorpay/create-order/route.ts",
        "app/api/payment/razorpay/verify/route.ts",
        "app/api/payment/submit-utr/route.ts",
        "app/api/payment/verify/route.ts",
        "app/api/payment/status/route.ts",
        "app/api/subscription/cancel/route.ts",
        "app/api/razorpay/create-subscription/route.ts",
        "app/api/razorpay/cancel-subscription/route.ts",
      ]
      for (const rel of removed) {
        expect(fs.existsSync(path.join(process.cwd(), rel)), `${rel} must be deleted`).toBe(false)
      }

      // Verify legacy GET /api/payments/verify rejects non-admin (403) cleanly too
      mocks.getUser.mockResolvedValue({ data: { user: { id: "user-1" } }, error: null })
      mocks.ssrFrom.mockImplementation(() => makeChain({ data: { role: "student" }, error: null }))
      const getForbidden = await VerifyPaymentGET(new Request("https://example.test/api/payments/verify"))
      expect(getForbidden.status).toBe(403)

      // Old webhook paths execute the exact canonical POST handler (no HTTP redirect)
      expect(LegacyRazorpayWebhookPOST).toBe(CanonicalWebhookPOST)
      expect(LegacyWebhookRazorpayPOST).toBe(CanonicalWebhookPOST)
    })

    it("rejects client-supplied altered price in POST /api/payments/create-order", async () => {
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "user-1", email: "student@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "user-1", role: "student", full_name: "Student", onboarded: true }, error: null })
      )

      const res = await CreateOrderPOST(
        new Request("https://example.test/api/payments/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan: "pro", billing_cycle: "monthly", amount: 100 }),
        })
      )
      expect(res.status).toBe(400)
      const json = await res.json()
      expect(json.error).toContain("Client-supplied price field")
      expect(mocks.fetchMock).not.toHaveBeenCalled()
    })

    it("computes pro/monthly price exclusively on the server in POST /api/payments/create-order", async () => {
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "user-1", email: "student@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "user-1", role: "student", full_name: "Student", onboarded: true }, error: null })
      )
      const orderInsertMock = vi.fn(() => makeChain({ data: null, error: null }))
      mocks.svcFrom.mockImplementation((table: string) => {
        if (table === "payment_orders") {
          return { insert: orderInsertMock }
        }
        return makeChain({ data: null, error: null })
      })

      mocks.fetchMock.mockResolvedValue(
        new Response(
          JSON.stringify({ id: "order_rzp_1001", amount: 199900, currency: "INR", receipt: "rcpt_1" }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )
      )

      const res = await CreateOrderPOST(
        new Request("https://example.test/api/payments/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan: "pro", billing_cycle: "monthly" }),
        })
      )

      expect(res.status).toBe(200)
      const data = await res.json()
      expect(data.amount).toBe(199900)
      expect(data.amountINR).toBe(1999)
      expect(data.currency).toBe("INR")
      expect(orderInsertMock).toHaveBeenCalledWith(
        expect.objectContaining({
          order_id: "order_rzp_1001",
          user_id: "user-1",
          amount_inr: 1999,
          status: "pending",
        })
      )
    })

    it("rejects tampered planId/amount on POST /api/payments/create-subscription and succeeds with server planId", async () => {
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "user-1", email: "student@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "user-1", role: "student", onboarded: true }, error: null })
      )

      const badRes = await CreateSubscriptionPOST(
        new Request("https://example.test/api/payments/create-subscription", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan: "pro", billing_cycle: "monthly", planId: "plan_evil_free" }),
        })
      )
      expect(badRes.status).toBe(400)

      mocks.fetchMock.mockResolvedValue(
        new Response(JSON.stringify({ id: "sub_rzp_1", status: "created", short_url: "https://rzp.io/i/sub1" }), {
          status: 200,
        })
      )
      const okRes = await CreateSubscriptionPOST(
        new Request("https://example.test/api/payments/create-subscription", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan: "pro", billing_cycle: "monthly" }),
        })
      )
      expect(okRes.status).toBe(200)
      const json = await okRes.json()
      expect(json.subscriptionId).toBe("sub_rzp_1")
      expect(json.amount).toBe(199900)
    })
  })

  describe("2. Forged Signature, Altered Amount/Currency, Wrong Owner, & Idempotency", () => {
    it("rejects forged Razorpay signature in POST /api/payments/verify", async () => {
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "user-1", email: "student@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "user-1", role: "student", onboarded: true }, error: null })
      )

      const res = await VerifyPaymentPOST(
        new Request("https://example.test/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: "order_123",
            razorpay_payment_id: "pay_456",
            razorpay_signature: "0".repeat(64),
          }),
        })
      )

      expect(res.status).toBe(400)
      const json = await res.json()
      expect(json.error).toContain("signature mismatch")
      expect(mocks.fetchMock).not.toHaveBeenCalled()
    })

    it("rejects altered payment amount or non-INR currency from Razorpay gateway in POST /api/payments/verify", async () => {
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "user-1", email: "student@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "user-1", role: "student", onboarded: true }, error: null })
      )

      const profileUpdateSpy = vi.fn(() => makeChain({ data: null, error: null }))
      mocks.svcFrom.mockImplementation((table: string) => {
        if (table === "payment_orders") {
          return makeChain({
            data: {
              id: "row-1",
              order_id: "order_123",
              user_id: "user-1",
              user_email: "student@example.com",
              plan: "pro",
              billing_cycle: "monthly",
              amount_inr: 1999,
              status: "pending",
              upi_id: "asci@upi",
              utr_number: null,
              verified_by: null,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
            error: null,
          })
        }
        if (table === "profiles") {
          return { update: profileUpdateSpy }
        }
        return makeChain({ data: null, error: null })
      })

      const validSig = hmacHex("order_123|pay_456", KEY_SECRET)

      // Gateway returns altered amount (100 paise instead of 199900 paise)
      mocks.fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: "pay_456",
            order_id: "order_123",
            amount: 100,
            currency: "INR",
            status: "captured",
            notes: { userId: "user-1" },
          }),
          { status: 200 }
        )
      )

      const alteredAmountRes = await VerifyPaymentPOST(
        new Request("https://example.test/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: "order_123",
            razorpay_payment_id: "pay_456",
            razorpay_signature: validSig,
          }),
        })
      )
      expect(alteredAmountRes.status).toBe(400)
      expect((await alteredAmountRes.json()).error).toContain("amount does not match")
      expect(profileUpdateSpy).not.toHaveBeenCalled()

      // Gateway returns non-INR currency ("USD")
      mocks.fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: "pay_456",
            order_id: "order_123",
            amount: 199900,
            currency: "USD",
            status: "captured",
            notes: { userId: "user-1" },
          }),
          { status: 200 }
        )
      )

      const currencyRes = await VerifyPaymentPOST(
        new Request("https://example.test/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: "order_123",
            razorpay_payment_id: "pay_456",
            razorpay_signature: validSig,
          }),
        })
      )
      expect(currencyRes.status).toBe(400)
      expect((await currencyRes.json()).error).toContain("currency")
      expect(profileUpdateSpy).not.toHaveBeenCalled()
    })

    it("rejects verifying another user's Razorpay order (403)", async () => {
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "attacker-user", email: "attacker@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "attacker-user", role: "student", onboarded: true }, error: null })
      )
      mocks.svcFrom.mockImplementation(() =>
        makeChain({
          data: {
            id: "row-1",
            order_id: "order_victim",
            user_id: "victim-user",
            user_email: "victim@example.com",
            plan: "pro",
            billing_cycle: "monthly",
            amount_inr: 1999,
            status: "pending",
            upi_id: "asci@upi",
            utr_number: null,
            verified_by: null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          error: null,
        })
      )

      const sig = hmacHex("order_victim|pay_999", KEY_SECRET)
      const res = await VerifyPaymentPOST(
        new Request("https://example.test/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: "order_victim",
            razorpay_payment_id: "pay_999",
            razorpay_signature: sig,
          }),
        })
      )
      expect(res.status).toBe(403)
    })

    it("rejects forged signature in course pass confirmation and rejects amount mismatch", async () => {
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "user-1", email: "student@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "user-1", role: "student", onboarded: true }, error: null })
      )

      const forged = await confirmCoursePass("order_pass_1", "pay_pass_1", "bad-sig")
      expect(forged.ok).toBeUndefined()
      expect(forged.error).toContain("could not verify")

      mocks.svcFrom.mockImplementation((table: string) => {
        if (table === "course_passes") {
          return makeChain({
            data: { id: "pass-1", user_id: "user-1", amount_paise: 49900, status: "created" },
            error: null,
          })
        }
        return makeChain({ data: null, error: null })
      })
      mocks.fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: "pay_pass_1",
            order_id: "order_pass_1",
            amount: 100,
            currency: "INR",
            status: "captured",
          }),
          { status: 200 }
        )
      )

      const sig = hmacHex("order_pass_1|pay_pass_1", KEY_SECRET)
      const altered = await confirmCoursePass("order_pass_1", "pay_pass_1", sig)
      expect(altered.error).toContain("amount does not match")
    })

    it("rejects forged webhook signature and deduplicates repeated webhook events", async () => {
      const payload = JSON.stringify({
        event: "order.paid",
        payload: {
          payment: {
            entity: { id: "pay_wh_1", order_id: "order_wh_1", amount: 199900, currency: "INR" },
          },
        },
      })

      const badRes = await CanonicalWebhookPOST(
        new Request("https://example.test/api/webhooks/razorpay", {
          method: "POST",
          headers: { "x-razorpay-signature": "forged" },
          body: payload,
        })
      )
      expect(badRes.status).toBe(400)

      const claimedEvents = new Set<string>()
      const profileUpdateSpy = vi.fn(() => makeChain({ data: null, error: null }))
      mocks.svcFrom.mockImplementation((table: string) => {
        if (table === "processed_payment_events") {
          return {
            insert: (row: { event_key: string }) => {
              if (claimedEvents.has(row.event_key)) {
                return Promise.resolve({ data: null, error: { code: "23505", message: "duplicate key" } })
              }
              claimedEvents.add(row.event_key)
              return Promise.resolve({ data: row, error: null })
            },
          }
        }
        if (table === "course_passes") {
          return makeChain({ data: null, error: null })
        }
        if (table === "payment_orders") {
          return makeChain({
            data: {
              order_id: "order_wh_1",
              user_id: "student-1",
              plan: "pro",
              billing_cycle: "monthly",
              amount_inr: 1999,
              status: "pending",
            },
            error: null,
          })
        }
        if (table === "profiles") {
          return { update: profileUpdateSpy }
        }
        return makeChain({ data: null, error: null })
      })

      const sig = hmacHex(payload, WEBHOOK_SECRET)
      const first = await CanonicalWebhookPOST(
        new Request("https://example.test/api/webhooks/razorpay", {
          method: "POST",
          headers: { "x-razorpay-signature": sig, "x-razorpay-event-id": "evt_unique_1" },
          body: payload,
        })
      )
      expect(first.status).toBe(200)
      expect(profileUpdateSpy).toHaveBeenCalledTimes(1)

      // Replay through legacy webhook alias — must be idempotent and NOT grant twice
      const replay = await LegacyRazorpayWebhookPOST(
        new Request("https://example.test/api/razorpay/webhook", {
          method: "POST",
          headers: { "x-razorpay-signature": sig, "x-razorpay-event-id": "evt_unique_1" },
          body: payload,
        })
      )
      expect(replay.status).toBe(200)
      expect(await replay.text()).toContain("already processed")
      expect(profileUpdateSpy).toHaveBeenCalledTimes(1)
    })

    it("cancels subscription cleanly via POST /api/payments/cancel", async () => {
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "student-1", email: "s@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "student-1", role: "student", onboarded: true }, error: null })
      )

      const profileUpdateSpy = vi.fn(() => makeChain({ data: null, error: null }))
      mocks.svcFrom.mockImplementation((table: string) => {
        if (table === "profiles") {
          return {
            select: () => ({
              eq: () => ({
                maybeSingle: async () => ({
                  data: {
                    razorpay_subscription_id: "sub_live_1",
                    subscription_status: "active",
                    subscription_tier: "architect",
                  },
                  error: null,
                }),
              }),
            }),
            update: profileUpdateSpy,
          }
        }
        return makeChain({ data: null, error: null })
      })

      mocks.fetchMock.mockResolvedValueOnce(
        new Response(JSON.stringify({ id: "sub_live_1", status: "cancelled" }), { status: 200 })
      )

      const res = await CancelSubscriptionPOST(
        new Request("https://example.test/api/payments/cancel", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cancelAtCycleEnd: false }),
        })
      )
      expect(res.status).toBe(200)
      expect(profileUpdateSpy).toHaveBeenCalledWith(
        expect.objectContaining({ subscription_status: "cancelled", subscription_tier: "free" })
      )
    })
  })

  describe("3. UTR Submission Pending State, Duplicate UTR Rejection & Admin Audit Log", () => {
    it("keeps UTR order in 'pending' status, rejects reused UTRs, and logs approver when admin approves", async () => {
      type MockPaymentOrderRow = {
        id: string
        order_id: string
        user_id: string
        user_email: string
        plan: string
        billing_cycle: string
        amount_inr: number
        status: string
        upi_id: string
        utr_number: string | null
        verified_by: string | null
        verified_by_user_id: string | null
        verified_at: string | null
        created_at: string
        updated_at: string
      }

      const ordersDb = new Map<string, MockPaymentOrderRow>([
        [
          "ord-utr-1",
          {
            id: "uuid-1",
            order_id: "ord-utr-1",
            user_id: "student-1",
            user_email: "student1@example.com",
            plan: "pro",
            billing_cycle: "monthly",
            amount_inr: 1999,
            status: "pending",
            upi_id: "asci@upi",
            utr_number: null,
            verified_by: null,
            verified_by_user_id: null,
            verified_at: null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ],
        [
          "ord-utr-2",
          {
            id: "uuid-2",
            order_id: "ord-utr-2",
            user_id: "student-2",
            user_email: "student2@example.com",
            plan: "pro",
            billing_cycle: "monthly",
            amount_inr: 1999,
            status: "pending",
            upi_id: "asci@upi",
            utr_number: null,
            verified_by: null,
            verified_by_user_id: null,
            verified_at: null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ],
      ])

      const auditInserts: Record<string, unknown>[] = []
      const profileUpdateSpy = vi.fn(() => makeChain({ data: null, error: null }))
      const claimed = new Set<string>()

      interface OrdersQuery {
        select: () => OrdersQuery
        eq: (col: string, val: unknown) => OrdersQuery
        is: (col: string, val: unknown) => OrdersQuery
        update: (payload: Partial<MockPaymentOrderRow>) => OrdersQuery
        maybeSingle: () => Promise<{ data: MockPaymentOrderRow | null; error: null }>
        then: Promise<{ data: MockPaymentOrderRow | MockPaymentOrderRow[] | undefined; error: null }>["then"]
      }

      mocks.svcFrom.mockImplementation((table: string) => {
        if (table === "payment_orders") {
          const filters: Record<string, unknown> = {}
          let updatePayload: Partial<MockPaymentOrderRow> | null = null
          const q: OrdersQuery = {
            select: () => q,
            eq: (col, val) => {
              filters[col] = val
              return q
            },
            is: (col, val) => {
              filters[col] = val
              return q
            },
            update: (payload) => {
              updatePayload = payload
              return q
            },
            maybeSingle: async () => {
              const all = Array.from(ordersDb.values())
              if (updatePayload) {
                const match = all.find(
                  (r) =>
                    (!filters.order_id || r.order_id === filters.order_id) &&
                    (!filters.user_id || r.user_id === filters.user_id) &&
                    (!filters.status || r.status === filters.status) &&
                    (!("utr_number" in filters) || r.utr_number === filters.utr_number)
                )
                if (!match) return { data: null, error: null }
                Object.assign(match, updatePayload)
                return { data: match, error: null }
              }
              const found = all.find(
                (r) =>
                  (!filters.order_id || r.order_id === filters.order_id) &&
                  (!filters.utr_number || r.utr_number === filters.utr_number)
              )
              return { data: found ?? null, error: null }
            },
            then: (onFulfilled, onRejected) => {
              const all = Array.from(ordersDb.values())
              if (updatePayload && filters.order_id) {
                const match = all.find((r) => r.order_id === filters.order_id)
                if (match) Object.assign(match, updatePayload)
                return Promise.resolve({ data: match, error: null }).then(onFulfilled, onRejected)
              }
              return Promise.resolve({ data: all, error: null }).then(onFulfilled, onRejected)
            },
          }
          return q
        }
        if (table === "processed_payment_events") {
          return {
            insert: (row: { event_key: string }) => {
              if (claimed.has(row.event_key)) {
                return Promise.resolve({ data: null, error: { code: "23505" } })
              }
              claimed.add(row.event_key)
              return Promise.resolve({ data: row, error: null })
            },
          }
        }
        if (table === "profiles") {
          return { update: profileUpdateSpy }
        }
        if (table === "admin_audit_logs") {
          return {
            insert: (row: Record<string, unknown>) => {
              auditInserts.push(row)
              return Promise.resolve({ data: row, error: null })
            },
          }
        }
        return makeChain({ data: null, error: null })
      })

      // Student 1 submits real UTR -> stays "pending" and does NOT unlock profile
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "student-1", email: "student1@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "student-1", role: "student", onboarded: true }, error: null })
      )

      // Synthetic placeholder rejected
      const fakeUtrRes = await SubmitUtrPOST(
        new Request("https://example.test/api/payments/utr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: "ord-utr-1", utrNumber: "upi_direct_123456" }),
        })
      )
      expect(fakeUtrRes.status).toBe(400)

      const submitRes = await SubmitUtrPOST(
        new Request("https://example.test/api/payments/utr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: "ord-utr-1", utrNumber: "utr425612345678" }),
        })
      )
      expect(submitRes.status).toBe(200)
      const submitJson = await submitRes.json()
      expect(submitJson.status).toBe("pending")
      expect(ordersDb.get("ord-utr-1")?.status).toBe("pending")
      expect(ordersDb.get("ord-utr-1")?.utr_number).toBe("UTR425612345678")
      expect(profileUpdateSpy).not.toHaveBeenCalled()

      // Student 2 tries to reuse the same UTR (even different casing) -> 409 Conflict
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "student-2", email: "student2@example.com" } },
        error: null,
      })
      const reuseRes = await SubmitUtrPOST(
        new Request("https://example.test/api/payments/utr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: "ord-utr-2", utrNumber: "UTR425612345678" }),
        })
      )
      expect(reuseRes.status).toBe(409)
      expect((await reuseRes.json()).error).toContain("already been used")

      // Student trying to self-approve their own UTR order is rejected (403)
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "student-1", email: "student1@example.com" } },
        error: null,
      })
      const selfApproveRes = await VerifyPaymentPOST(
        new Request("https://example.test/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: "ord-utr-1", approved: true }),
        })
      )
      expect(selfApproveRes.status).toBe(403)

      // Admin approves the pending UTR -> marks verified, logs admin approver & audit trail, grants access
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "admin-9", email: "lead-admin@asci.academy" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "admin-9", role: "admin", email: "lead-admin@asci.academy", onboarded: true }, error: null })
      )

      const adminApproveRes = await VerifyPaymentPOST(
        new Request("https://example.test/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: "ord-utr-1", approved: true, note: "Verified bank statement" }),
        })
      )
      expect(adminApproveRes.status).toBe(200)
      const approveJson = await adminApproveRes.json()
      expect(approveJson.status).toBe("verified")
      expect(approveJson.verifiedBy).toBe("lead-admin@asci.academy")
      expect(approveJson.verifiedByUserId).toBe("admin-9")
      expect(ordersDb.get("ord-utr-1")?.verified_by).toBe("lead-admin@asci.academy")
      expect(ordersDb.get("ord-utr-1")?.verified_by_user_id).toBe("admin-9")
      expect(profileUpdateSpy).toHaveBeenCalledTimes(1)
      expect(auditInserts).toHaveLength(1)
      expect(auditInserts[0]).toMatchObject({
        actor_id: "admin-9",
        actor_email: "lead-admin@asci.academy",
        action: "payment_utr_approved",
        target_id: "ord-utr-1",
      })
    })
  })

  describe("4. Shared requireUser() / requireRole(), Private Routes & Server Actions", () => {
    it("enforces roles strictly across anonymous, banned, student, instructor, employer, admin", async () => {
      // Anonymous -> 401 / AuthError(401)
      const apiUnauth = await requireUser({ mode: "api" })
      expect(apiUnauth.ok).toBe(false)
      if (!apiUnauth.ok) expect(apiUnauth.response.status).toBe(401)
      await expect(requireUser({ mode: "throw" })).rejects.toThrow(AuthError)

      // Banned user -> rejected even with admin role
      mocks.getUser.mockResolvedValue({ data: { user: { id: "u-ban", email: "b@x.com" } }, error: null })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "u-ban", role: "admin", is_banned: true, onboarded: true }, error: null })
      )
      const bannedRes = await requireRole("admin", { mode: "api" })
      expect(bannedRes.ok).toBe(false)
      if (!bannedRes.ok) expect(bannedRes.response.status).toBe(403)

      // Student rejected on instructor/employer/admin; super_admin accepted as admin
      mocks.getUser.mockResolvedValue({ data: { user: { id: "u-1", email: "u@x.com" } }, error: null })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "u-1", role: "student", is_banned: false, onboarded: true }, error: null })
      )
      expect((await requireRole(["instructor", "admin"], { mode: "api" })).ok).toBe(false)
      expect((await requireRole("employer", { mode: "api" })).ok).toBe(false)

      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "u-1", role: "super_admin", is_banned: false, onboarded: true }, error: null })
      )
      const superAdmin = await requireRole("admin", { mode: "api" })
      expect(superAdmin.ok).toBe(true)
    })

    it("rejects anonymous and wrong-role callers on /dashboard/admin, /dashboard/studio, /dashboard/employer, /career/*, /resume, /applications, /courses/[slug]/learn, /campus/ambassador", async () => {
      // Anonymous requests redirect to login
      await expect(DashboardAdminLayout({ children: null })).rejects.toThrow("REDIRECT:/auth/login")
      await expect(DashboardStudioLayout({ children: null })).rejects.toThrow("REDIRECT:/auth/login")
      await expect(DashboardEmployerLayout({ children: null })).rejects.toThrow("REDIRECT:/auth/login")
      await expect(ResumePage()).rejects.toThrow("REDIRECT:/auth/login")
      await expect(ResumeOptimizerPage()).rejects.toThrow("REDIRECT:/auth/login")
      await expect(ApplicationsPage()).rejects.toThrow("REDIRECT:/auth/login")
      await expect(CareerApplicationsPage()).rejects.toThrow("REDIRECT:/auth/login")
      await expect(NotificationsLayout({ children: null })).rejects.toThrow("REDIRECT:/auth/login")
      await expect(SavedLayout({ children: null })).rejects.toThrow("REDIRECT:/auth/login")
      await expect(CampusAmbassadorPortalPage()).rejects.toThrow("REDIRECT:/auth/login")
      await expect(
        CourseLearnLayout({ children: null, params: Promise.resolve({ slug: "python" }) })
      ).rejects.toThrow("REDIRECT:/auth/login")

      // Ordinary student rejected from /dashboard/admin, /dashboard/studio, /dashboard/employer -> redirected to /dashboard
      mocks.getUser.mockResolvedValue({ data: { user: { id: "student-1" } }, error: null })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "student-1", role: "student", onboarded: true }, error: null })
      )
      await expect(DashboardAdminLayout({ children: null })).rejects.toThrow("REDIRECT:/dashboard")
      await expect(DashboardStudioLayout({ children: null })).rejects.toThrow("REDIRECT:/dashboard")
      await expect(DashboardEmployerLayout({ children: null })).rejects.toThrow("REDIRECT:/dashboard")
    })

    it("blocks wrong roles and oversized XP on protected Server Actions", async () => {
      mocks.getUser.mockResolvedValue({ data: { user: { id: "student-1" } }, error: null })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "student-1", role: "student", onboarded: true }, error: null })
      )

      expect((await updateLeadStatus("lead-1", "converted")).success).toBe(false)
      expect((await approveCommissionPayout("comm-1")).success).toBe(false)
      expect(
        (
          await createGrowthCoupon({
            code: "FREE99",
            discountType: "percentage",
            discountValue: 50,
            maxUses: 10,
            perUserLimit: 1,
          })
        ).success
      ).toBe(false)
      expect((await detectAndApplyOpportunityUpdateAction("opp-1", {})).success).toBe(false)
      expect((await sweepOpportunityExpirationsAction()).success).toBe(false)
      expect((await retryFailedQueueItemAction("q-1")).success).toBe(false)
      expect((await verifyJobAvailabilityAction("opp-1")).success).toBe(false)
      expect((await approveTestimonial("test-1", true)).error).toBe("Forbidden")
      expect((await awardUserXpServer(999999, "hack")).success).toBe(false)
    })
  })

  describe("5. Rate Limits, Fail-Closed Cron & Resume Magic-Byte Upload Checks", () => {
    it("rate-limits /api/axel/chat, /api/contact, and /api/notify/password-changed with 429", async () => {
      mocks.generateAxelResponse.mockResolvedValue({ message: "Here is a hint", emotion: "happy" })
      mocks.sendMail.mockResolvedValue(undefined)

      // Axel rate limit: 20/min -> 21st returns 429
      for (let i = 0; i < 20; i++) {
        const res = await AxelChatPOST(
          new Request("https://example.test/api/axel/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.1" },
            body: JSON.stringify({ prompt: "Explain binary search" }),
          })
        )
        expect(res.status).toBe(200)
      }
      const axelBlocked = await AxelChatPOST(
        new Request("https://example.test/api/axel/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.1" },
          body: JSON.stringify({ prompt: "Explain binary search" }),
        })
      )
      expect(axelBlocked.status).toBe(429)
      expect(axelBlocked.headers.get("Retry-After")).toBeTruthy()

      // Contact rate limit: 5 per window -> 6th returns 429
      for (let i = 0; i < 5; i++) {
        const res = await ContactPOST(
          new Request("https://example.test/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.2" },
            body: JSON.stringify({
              name: "Student",
              email: "s@example.com",
              subject: "Question",
              message: "How do course passes work on mobile?",
            }),
          })
        )
        expect(res.status).toBe(200)
      }
      const contactBlocked = await ContactPOST(
        new Request("https://example.test/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.2" },
          body: JSON.stringify({
            name: "Student",
            email: "s@example.com",
            subject: "Question",
            message: "How do course passes work on mobile?",
          }),
        })
      )
      expect(contactBlocked.status).toBe(429)

      // Notify password changed rate limit: 5 per window -> 6th returns 429
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "user-pw", email: "pw@example.com" } },
        error: null,
      })
      mocks.ssrFrom.mockImplementation(() =>
        makeChain({ data: { id: "user-pw", role: "student", email: "pw@example.com", onboarded: true }, error: null })
      )
      for (let i = 0; i < 5; i++) {
        const res = await NotifyPasswordPOST(
          new NextRequest("https://example.test/api/notify/password-changed", {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.3" },
            body: JSON.stringify({ email: "pw@example.com" }),
          })
        )
        expect(res.status).toBe(200)
      }
      const pwBlocked = await NotifyPasswordPOST(
        new NextRequest("https://example.test/api/notify/password-changed", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-forwarded-for": "203.0.113.3" },
          body: JSON.stringify({ email: "pw@example.com" }),
        })
      )
      expect(pwBlocked.status).toBe(429)
    })

    it("fails closed on /api/cron/discovery when CRON_SECRET is unset and rejects invalid tokens", async () => {
      vi.stubEnv("CRON_SECRET", "")
      const unsetGet = await CronDiscoveryGET(new NextRequest("https://example.test/api/cron/discovery"))
      expect(unsetGet.status).toBe(503)

      const unsetPost = await CronDiscoveryPOST(
        new NextRequest("https://example.test/api/cron/discovery", { method: "POST" })
      )
      expect(unsetPost.status).toBe(503)

      vi.stubEnv("CRON_SECRET", "super-secret-cron-token")
      const wrongSecret = await CronDiscoveryPOST(
        new NextRequest("https://example.test/api/cron/discovery", {
          method: "POST",
          headers: { authorization: "Bearer wrong-token" },
        })
      )
      expect(wrongSecret.status).toBe(401)
      expect(mocks.runDiscoveryCycle).not.toHaveBeenCalled()

      mocks.runDiscoveryCycle.mockResolvedValue({ sourcesProcessed: 1, itemsDiscovered: 0, itemsQueued: 0 })
      const okCron = await CronDiscoveryPOST(
        new NextRequest("https://example.test/api/cron/discovery", {
          method: "POST",
          headers: { authorization: "Bearer super-secret-cron-token" },
          body: JSON.stringify({ forceAll: false }),
        })
      )
      expect(okCron.status).toBe(200)
      expect(mocks.runDiscoveryCycle).toHaveBeenCalledOnce()
    })

    it("rejects spoofed magic bytes on resume upload and accepts valid PDF after auth check", async () => {
      mocks.getUser.mockResolvedValue({
        data: { user: { id: "user-res", email: "res@example.com" } },
        error: null,
      })

      // Disguised PE executable with .pdf extension & application/pdf MIME
      const spoofedPdf = new FormData()
      spoofedPdf.append("file", new File(["MZ\x90\x00not-a-pdf"], "resume.pdf", { type: "application/pdf" }))
      const pdfRes = await analyzeResumeFileAction(spoofedPdf)
      expect(pdfRes.success).toBe(false)
      expect(pdfRes.error).toContain("Invalid PDF signature")
      expect(mocks.analyzeResumeDocument).not.toHaveBeenCalled()

      // Disguised non-ZIP payload with .docx extension
      const spoofedDocx = new FormData()
      spoofedDocx.append(
        "file",
        new File(["<html><script>alert(1)</script></html>"], "resume.docx", {
          type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        })
      )
      const docxRes = await analyzeResumeFileAction(spoofedDocx)
      expect(docxRes.success).toBe(false)
      expect(docxRes.error).toContain("Invalid DOCX signature")

      // Real PDF header succeeds for authenticated user
      mocks.analyzeResumeDocument.mockResolvedValue({
        filename: "real.pdf",
        fileType: "pdf",
        fileSizeBytes: 12,
        extractedProfile: { personal: { name: "Ada" }, skills: { languages: ["Python"] }, education: [], experience: [], projects: [], certifications: [] },
        qualityReport: { overallScore: 80 },
        recommendations: [],
        analyzedAt: new Date().toISOString(),
      })
      const validPdf = new FormData()
      validPdf.append("file", new File(["%PDF-1.7\n1 0 obj"], "real.pdf", { type: "application/pdf" }))
      const okRes = await analyzeResumeFileAction(validPdf)
      expect(okRes.success).toBe(true)
      expect(mocks.analyzeResumeDocument).toHaveBeenCalledOnce()
    })
  })
})
