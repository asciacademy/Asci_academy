import { describe, it, expect, beforeAll } from "vitest"

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000"
const required = process.env.SMOKE_TEST_REQUIRED === "1"

async function probeUrl(path: string, options: RequestInit = {}) {
  return fetch(new URL(path, BASE_URL), {
    ...options,
    redirect: "manual",
    signal: AbortSignal.timeout(10000),
  })
}

// Probe once during collection so an optional offline suite is reported as skipped,
// rather than passing tests that never exercised the application.
let serverError: unknown
let rootResponse: Response | undefined
try {
  rootResponse = await probeUrl("/")
} catch (error) {
  serverError = error
}

describe.skipIf(!rootResponse && !required)(
  `Live application routes${!rootResponse && !required ? " (skipped: no server reachable)" : ""}`,
  () => {
    beforeAll(() => {
      if (!rootResponse) {
        throw new Error(`Required smoke-test server is unreachable at ${BASE_URL}`, {
          cause: serverError,
        })
      }
      expect(rootResponse.status, "Root route must be healthy").toBe(200)
    })

    it.each([
      "/",
      "/courses",
      "/courses/generative-ai-rag",
      "/practice/dsa",
      "/opportunities",
      "/pricing",
      "/community",
      "/live-classes",
      "/projects",
      "/auth/login",
      "/auth/signup",
      "/tutorials",
      "/tutorials/python",
      "/tutorials/python/values-and-names",
      "/tutorials/c-sharp",
      "/courses?language=python",
      "/courses?language=rust&q=no-matching-course",
      "/practice",
      "/practice?language=python",
      "/practice/snack-budget",
      "/practice/python-basket-slice",
      "/legal/terms",
      "/legal/privacy",
      "/legal/refunds",
      "/legal/cookies",
      "/legal/conduct",
    ])("serves public route %s", async (path) => {
      const response = await probeUrl(path)
      expect(response.status, path).toBe(200)
    }, 15000)

    it("exposes the canonical Phase 4 navigation destinations and landmarks", async () => {
      const response = await probeUrl("/courses")
      expect(response.status).toBe(200)
      const html = await response.text()

      expect(html).toContain("<header")
      expect(html).toContain('<main id="academy-main"')
      expect(html).toContain("<footer")
      expect(html).toContain('nav aria-label="Main navigation"')
      for (const destination of [
        "/courses",
        "/practice",
        "/projects",
        "/opportunities",
        "/legal/terms",
        "/legal/privacy",
        "/legal/refunds",
        "/legal/cookies",
        "/legal/conduct",
      ]) {
        expect(html).toContain(`href="${destination}"`)
      }
      expect(html).toMatch(/<form[^>]*role="search"[^>]*action="\/courses"/)
    }, 15000)

    it.each([
      ["/plus", "/pricing"],
      ["/courseraplus", "/pricing"],
      ["/programs", "/courses"],
      ["/degrees", "/courses"],
      ["/experience", "/courses"],
    ])("permanently redirects %s to %s", async (path, destination) => {
      const response = await probeUrl(path)
      expect(response.status).toBe(308)
      expect(response.headers.get("location")).toBeTruthy()
      expect(new URL(response.headers.get("location")!, BASE_URL).pathname).toBe(destination)
    }, 15000)

    it.each([
      ["/login", "/auth/login"],
      ["/signup", "/auth/signup"],
      ["/dsa", "/practice/dsa"],
      ["/contests", "/opportunities?type=competition"],
      ["/hackathons", "/opportunities?type=hackathon"],
      ["/resume", "/career/resume"],
      ["/applications", "/career/applications"],
      ["/certificates/TEST-123", "/verify/TEST-123"],
      ["/terms", "/legal/terms"],
      ["/dashboard/studio", "/studio"],
      ["/dashboard/employer", "/employer"],
    ])("temporarily redirects %s straight to %s (307)", async (path, destination) => {
      const response = await probeUrl(path)
      expect(response.status, path).toBe(307)
      const location = response.headers.get("location")
      expect(location, path).toBeTruthy()
      const resolved = new URL(location!, BASE_URL)
      expect(`${resolved.pathname}${resolved.search}`).toBe(destination)
    }, 15000)

    describe.each([undefined, "demo_bypass=admin", "demo_bypass=student"])(
      "denies unauthenticated access with cookie %s",
      (cookie) => {
        it.each([
          "/admin",
          "/admin/courses",
          "/admin/live-classes",
          "/studio",
          "/employer",
          "/career",
          "/career/resume",
          "/career/goals",
          "/career/applications",
          "/dashboard",
          "/profile",
        ])(
          "protects %s",
          async (path) => {
            const response = await probeUrl(path, {
              headers: cookie ? { Cookie: cookie } : {},
            })
            expect([401, 403, 307, 308], path).toContain(response.status)
            if (response.status === 307 || response.status === 308) {
              const location = response.headers.get("location")
              expect(location, "Auth redirect must have a destination").toBeTruthy()
              const destination = new URL(location!, BASE_URL)
              expect(destination.origin).toBe(new URL(BASE_URL).origin)
              expect(destination.pathname).toBe("/auth/login")
            }
          },
          15000,
        )
      },
    )

    it.each([
      ["/courses/not-a-real-course", 'data-testid="course-detail-hero"'],
      ["/practice/not-a-real-exercise", 'id="practice-code"'],
      ["/tutorials/not-a-language", 'id="concept-title"'],
      ["/tutorials/python/not-a-lesson", 'id="concept-title"'],
    ])(
      "does not substitute unrelated content for %s", async (path, unrelatedMarker) => {
        const response = await probeUrl(path)
        expect([200, 404]).toContain(response.status)
        const html = await response.text()
        expect(html).toMatch(/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i)
        expect(html).toMatch(/could not be found|isn(?:&#x27;|&#39;|')t in the library|not found/i)
        expect(html).not.toContain(unrelatedMarker)
      }, 15000,
    )
  },
)
