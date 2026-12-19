import { describe, it, expect, vi, beforeEach } from "vitest"
import {
  getAdminIntelligenceOverviewAction,
  getSourceHealthListAction,
  updateSourceManagementAction,
  triggerSourceManualSyncAction,
  adminApproveOpportunityAction,
  adminRejectOpportunityAction,
  adminExpireOpportunityAction,
  getOpportunityInspectorDetailsAction,
} from "@/app/actions/admin-opportunities"
import { sourceRegistry } from "@/lib/intelligence/source-registry"

// Admin actions require a verified user and a database-backed admin role.
vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}))

// Mock Supabase
vi.mock("@/utils/supabase/server", () => ({
  createClient: vi.fn().mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: { id: "admin-uuid", email: "admin@asci.academy" } },
      }),
    },
    from: vi.fn((table: string) => {
      if (table === "profiles") {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          maybeSingle: vi.fn().mockResolvedValue({ data: { role: "admin" }, error: null }),
        }
      }
      if (table === "opportunity_sources") {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          maybeSingle: vi.fn().mockResolvedValue({
            data: {
              id: "src-devpost",
              slug: "devpost",
              name: "Devpost RSS Feed",
              type: "RSS",
              base_url: "https://devpost.com",
              crawl_frequency: "6 hours",
              enabled: true,
              last_error_at: null,
              last_success_at: "2026-09-25T12:00:00Z",
            },
          }),
          update: vi.fn().mockReturnValue({
            eq: vi.fn().mockResolvedValue({ error: null }),
          }),
        }
      }

      if (table === "opportunities") {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          or: vi.fn().mockReturnThis(),
          neq: vi.fn().mockReturnThis(),
          order: vi.fn().mockReturnThis(),
          range: vi.fn().mockReturnThis(),
          single: vi.fn().mockResolvedValue({
            data: {
              id: "opp-test-1",
              title: "Autonomous Agents AI Hackathon 2026",
              slug: "autonomous-agents-ai-hackathon-2026",
              type: "hackathon",
              mode: "online",
              location: "Remote",
              registration_deadline: new Date(Date.now() + 45 * 86_400_000).toISOString(),
              prize_pool: 500000,
              prize_pool_currency: "INR",
              prizes: [{ rank: 1, amount: 300000, currency: "INR", title: "1st Place" }],
              skills: ["Python", "PyTorch", "Next.js"],
              technologies: ["FastAPI", "Docker"],
              categories: ["AI/ML"],
              team_size_min: 1,
              team_size_max: 4,
              status: "pending_review",
              verification_status: "pending_review",
              verification_confidence: 0.78,
              source_url: "https://devpost.com/software/auto-agents-2026",
              registration_url: "https://devpost.com/software/auto-agents-2026/register",
              application_process: [{ step: 1, title: "Submission" }],
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
              version_number: 1,
            },
            error: null,
          }),
          maybeSingle: vi.fn().mockResolvedValue({
            data: {
              id: "opp-test-1",
              title: "Autonomous Agents AI Hackathon 2026",
              slug: "autonomous-agents-ai-hackathon-2026",
              type: "hackathon",
              mode: "online",
              location: "Remote",
              registration_deadline: new Date(Date.now() + 45 * 86_400_000).toISOString(),
              prize_pool: 500000,
              prize_pool_currency: "INR",
              prizes: [],
              skills: ["Python", "PyTorch"],
              technologies: [],
              categories: ["AI/ML"],
              team_size_min: 1,
              team_size_max: 4,
              status: "pending_review",
              verification_status: "pending_review",
              verification_confidence: 0.78,
              source_url: "https://devpost.com/software/auto-agents-2026",
              registration_url: "https://devpost.com/software/auto-agents-2026/register",
              application_process: [],
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
              version_number: 1,
            },
          }),
          update: vi.fn().mockReturnValue({
            eq: vi.fn().mockResolvedValue({ error: null }),
          }),
        }
      }

      if (table === "opportunity_verification_logs") {
        return {
          insert: vi.fn().mockResolvedValue({ error: null }),
        }
      }

      if (table === "opportunity_sources_map" || table === "opportunity_merge_reviews" || table === "opportunity_versions") {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          or: vi.fn().mockReturnThis(),
          order: vi.fn().mockReturnThis(),
          then: (resolve: any, reject: any) => Promise.resolve({ data: [] }).then(resolve, reject),
        }
      }

      return {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        maybeSingle: vi.fn().mockResolvedValue({ data: null }),
      }
    }),
  }),
}))

describe("ASCI Opportunity Intelligence Admin Dashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("1. Overview Metrics (8 Mandatory KPIs)", () => {
    it("computes all 8 mandatory KPI summary metrics accurately", async () => {
      const overview = await getAdminIntelligenceOverviewAction()

      expect(overview).toHaveProperty("sourcesCount")
      expect(overview).toHaveProperty("activeOpportunities")
      expect(overview).toHaveProperty("newToday")
      expect(overview).toHaveProperty("pendingVerification")
      expect(overview).toHaveProperty("updatedToday")
      expect(overview).toHaveProperty("expiringSoon")
      expect(overview).toHaveProperty("expired")
      expect(overview).toHaveProperty("failedSyncs")

      expect(typeof overview.sourcesCount).toBe("number")
      expect(overview.sourcesCount).toBeGreaterThanOrEqual(1)
      expect(typeof overview.activeOpportunities).toBe("number")
      expect(typeof overview.newToday).toBe("number")
      expect(typeof overview.pendingVerification).toBe("number")
      expect(typeof overview.updatedToday).toBe("number")
      expect(typeof overview.expiringSoon).toBe("number")
      expect(typeof overview.expired).toBe("number")
      expect(typeof overview.failedSyncs).toBe("number")
    })
  })

  describe("2. Source Health & Security Shielding", () => {
    it("returns source items with health status and crawl frequencies", async () => {
      const sources = await getSourceHealthListAction()
      expect(Array.isArray(sources)).toBe(true)
      expect(sources.length).toBeGreaterThanOrEqual(1)

      const devpost = sources.find((s) => s.slug === "devpost")
      expect(devpost).toBeDefined()
      expect(devpost?.status).toMatch(/Healthy|Degraded|Error|Disabled/)
      expect(devpost?.crawlFrequency).toBeDefined()
    })

    it("STRICT SECURITY: Never exposes auth_config or headers_config to the client", async () => {
      const sources = await getSourceHealthListAction()

      for (const src of sources) {
        expect((src as any).auth_config).toBeUndefined()
        expect((src as any).headers_config).toBeUndefined()
      }
    })

    it("allows updating crawl frequencies with valid intervals", async () => {
      const res = await updateSourceManagementAction("devpost", {
        crawlFrequency: "15 minutes",
      })
      expect(res.success).toBe(true)
      expect(res.message).toContain("updated successfully")

      // Rejects invalid frequency
      const badRes = await updateSourceManagementAction("devpost", {
        crawlFrequency: "42 seconds",
      })
      expect(badRes.success).toBe(false)
      expect(badRes.message).toContain("Invalid frequency")
    })

    it("enforces rate-limit cooldown on manual sync triggers", async () => {
      // First manual sync
      const firstSync = await triggerSourceManualSyncAction("test-mock-source")
      expect(firstSync).toHaveProperty("success")

      // Immediate second trigger should be intercepted by rate-limit cooldown guard
      const secondSync = await triggerSourceManualSyncAction("test-mock-source")
      expect(secondSync.success).toBe(false)
      expect(secondSync.message).toContain("Cooldown active")
      expect(secondSync.cooldownRemaining).toBeGreaterThan(0)
    })
  })

  describe("3. Editorial Actions (Approve, Reject, Expire)", () => {
    it("approves an opportunity and updates status to published with verified confidence", async () => {
      const res = await adminApproveOpportunityAction("opp-test-1", "Editorial sign-off approved")
      expect(res.success).toBe(true)
      expect(res.message).toContain("published and verified")
    })

    it("rejects an opportunity with reason audit note", async () => {
      const res = await adminRejectOpportunityAction("opp-test-1", "Duplicate of existing challenge")
      expect(res.success).toBe(true)
      expect(res.message).toContain("marked as rejected")
    })

    it("expires an opportunity cleanly", async () => {
      const res = await adminExpireOpportunityAction("opp-test-1")
      expect(res.success).toBe(true)
      expect(res.message).toContain("marked as expired")
    })
  })

  describe("4. Opportunity Inspector Details", () => {
    it("assembles complete deep inspection bundle with all required dimensions", async () => {
      const inspector = await getOpportunityInspectorDetailsAction("opp-test-1")

      // 1. Original Source
      expect(inspector.originalSource).toBeDefined()
      expect(inspector.originalSource.name).toBeDefined()
      expect(inspector.originalSource.baseUrl).toBeDefined()
      expect(inspector.originalSource.robotsUrl).toBeDefined()
      expect(inspector.originalSource.reliabilityScore).toBeGreaterThanOrEqual(0)

      // 2. Raw Content
      expect(inspector.rawExtractedContent).toBeDefined()
      expect(inspector.rawExtractedContent.rawPayload).toBeDefined()

      // 3. Normalized Data
      expect(inspector.normalizedData).toBeDefined()
      expect(Array.isArray(inspector.normalizedData.skills)).toBe(true)
      expect(inspector.normalizedData.teamSize).toBeDefined()

      // 4. AI Extraction with Evidence Quotes
      expect(inspector.aiExtraction).toBeDefined()
      expect(inspector.aiExtraction.model).toContain("Gemini")
      expect(Array.isArray(inspector.aiExtraction.fields)).toBe(true)
      const titleField = inspector.aiExtraction.fields.find((f) => f.field === "title")
      expect(titleField).toBeDefined()
      expect(titleField?.confidence).toBe("high")
      expect(titleField?.evidence).toBeDefined()

      // 5. Confidence & Checks
      expect(inspector.confidence).toBeDefined()
      expect(inspector.confidence.compositeScore).toBeGreaterThanOrEqual(0)
      expect(inspector.confidence.signals).toHaveProperty("sourceReliability")
      expect(inspector.confidence.signals).toHaveProperty("deadlineValidity")
      expect(Array.isArray(inspector.verificationChecks)).toBe(true)

      // 6. Version History & Duplicate Matches
      expect(Array.isArray(inspector.versionHistory)).toBe(true)
      expect(Array.isArray(inspector.duplicateMatches)).toBe(true)
      expect(Array.isArray(inspector.multiSources)).toBe(true)
    })
  })

  describe("5. Admin UI Components Rendering", () => {
    it("renders SourceHealthTable with source telemetry and controls", async () => {
      const { SourceHealthTable } = await import("@/components/admin/opportunities/source-health-table")
      const { renderToStaticMarkup } = await import("react-dom/server")
      const React = await import("react")

      const html = renderToStaticMarkup(
        React.createElement(SourceHealthTable, {
          initialSources: [
            {
              id: "src-1",
              slug: "devpost",
              name: "Devpost RSS Feed",
              type: "RSS",
              connectorType: "devpost_rss",
              baseUrl: "https://devpost.com",
              sourceUrl: "https://devpost.com",
              enabled: true,
              priority: 1,
              crawlFrequency: "6 hours",
              rateLimitPerMinute: 30,
              status: "Healthy",
              itemsDiscovered: 42,
              errorsCount: 0,
            },
          ],
        })
      )

      expect(html).toContain("Devpost RSS Feed")
      expect(html).toContain("Healthy")
      expect(html).toContain("6 hours")
      expect(html).toContain("Sync now")
    })

    it("renders ReviewQueueTable with all 7 mandatory administrative actions", async () => {
      const { ReviewQueueTable } = await import("@/components/admin/opportunities/review-queue-table")
      const { renderToStaticMarkup } = await import("react-dom/server")
      const React = await import("react")

      const html = renderToStaticMarkup(
        React.createElement(ReviewQueueTable, {
          initialOpportunities: [
            {
              id: "opp-rev-1",
              title: "Global AI Climate & Sustainable Cities Hackathon",
              slug: "global-ai-climate-hackathon",
              type: "hackathon",
              mode: "hybrid",
              location: "Bengaluru",
              country: "India",
              city: "Bengaluru",
              organizer_id: null,
              company_id: null,
              source_id: null,
              source_url: "https://devpost.com/software/climate-2026",
              registration_url: "https://devpost.com/software/climate-2026/register",
              logo_url: null,
              banner_url: null,
              start_date: null,
              end_date: null,
              registration_deadline: new Date(Date.now() + 45 * 86_400_000).toISOString(),
              expires_at: null,
              eligibility: "Open to students",
              education_requirements: [],
              experience_requirements: null,
              skills: ["Python", "AI"],
              technologies: [],
              categories: ["AI/ML"],
              team_size_min: 1,
              team_size_max: 4,
              prize_pool: 250000,
              prize_pool_currency: "INR",
              prizes: [],
              salary_min: null,
              salary_max: null,
              salary_currency: "INR",
              salary_period: "year",
              stipend_amount: null,
              stipend_currency: "INR",
              stipend_period: "month",
              application_process: [],
              rules: null,
              judging_criteria: [],
              problem_statement: null,
              status: "pending_review",
              verification_status: "pending_review",
              verification_confidence: 0.74,
              verified_at: null,
              verified_by: null,
              verification_notes: null,
              last_verified_at: null,
              content_hash: null,
              featured: false,
              views_count: 0,
              saves_count: 0,
              applicants_count: 0,
              discovered_at: new Date().toISOString(),
              published_at: null,
              updated_at: new Date().toISOString(),
            },
          ],
        })
      )

      expect(html).toContain("Global AI Climate")
      // Actions: Inspect, Approve, Reject, Edit, Merge, Expire, View Source
      expect(html).toContain("Inspect")
      expect(html).toContain("Approve")
      expect(html).toContain("Reject")
      expect(html).toContain("Edit")
      expect(html).toContain("Merge")
      expect(html).toContain("Expire")
      expect(html).toContain("https://devpost.com/software/climate-2026")
    })

    it("renders MergeReviewsTable with similarity score and merge options", async () => {
      const { MergeReviewsTable } = await import("@/components/admin/opportunities/merge-reviews-table")
      const { renderToStaticMarkup } = await import("react-dom/server")
      const React = await import("react")

      const html = renderToStaticMarkup(
        React.createElement(MergeReviewsTable, {
          initialReviews: [
            {
              id: "rev-1",
              primaryOpportunityId: "opp-1",
              primaryOpportunityTitle: "AI Innovation Hackathon 2026",
              candidateSourceUrl: "https://unstop.com/hackathons/ai-innovation-2026",
              candidateTitle: "AI Innovation Challenge 2026",
              candidatePayload: {},
              matchLevel: "strong",
              similarityScore: 0.88,
              signalScores: {
                urlScore: 0.8,
                registrationUrlScore: 0.8,
                sourceIdScore: 0,
                titleScore: 0.95,
                organizerScore: 0.9,
                datesScore: 1.0,
                locationScore: 0.9,
                prizeScore: 0.9,
                descriptionScore: 0.8,
              },
              status: "pending",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })
      )

      expect(html).toContain("AI Innovation Hackathon 2026")
      expect(html).toContain("AI Innovation Challenge 2026")
      expect(html).toContain("88%")
      expect(html).toContain("strong")
      expect(html).toContain("Merge")
      expect(html).toContain("Separate")
    })

    it("exports valid AdminOpportunitiesIntelligencePage default component", async () => {
      const page = await import("@/app/admin/opportunities/page")
      expect(page.default).toBeDefined()
    })
  })
})
