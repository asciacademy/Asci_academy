import { describe, it, expect, vi } from "vitest"
import { OpportunityVerificationEngine } from "@/lib/intelligence/verification/engine"
import { validateUrlSyntax, probeUrlAccessibility } from "@/lib/intelligence/verification/url-checker"
import { detectSpamAndScams } from "@/lib/intelligence/verification/spam-detector"
import type { Opportunity } from "@/types/opportunities"
import type { DeduplicationMatchResult } from "@/lib/intelligence/deduplication/types"

describe("ASCI Opportunity Verification System", () => {
  // Fixed simulated current timestamp for deterministic date testing: Oct 1, 2026
  const SIMULATED_NOW = new Date("2026-10-01T12:00:00.000Z")

  // Mock valid canonical opportunity
  const baseValidOpportunity: Opportunity = {
    id: "opp-verify-001",
    title: "National Smart Mobility Hackathon 2026",
    slug: "national-smart-mobility-hackathon-2026",
    type: "hackathon",
    mode: "hybrid",
    status: "discovered",
    verification_status: "unverified",
    verification_confidence: 0,
    verified_at: null,
    verified_by: null,
    verification_notes: null,
    last_verified_at: null,
    source_id: "src-unstop-001",
    organizer_id: "org-meity-001",
    company_id: null,
    source_url: "https://unstop.com/hackathons/smart-mobility-2026",
    registration_url: "https://unstop.com/hackathons/smart-mobility-2026/register",
    logo_url: "https://unstop.com/logo.png",
    banner_url: "https://unstop.com/banner.png",
    location: "Bengaluru, Karnataka",
    country: "India",
    city: "Bengaluru",
    start_date: "2026-11-10T09:00:00.000Z",
    end_date: "2026-11-12T18:00:00.000Z",
    registration_deadline: "2026-10-31T23:59:59.000Z", // Future relative to SIMULATED_NOW
    expires_at: "2026-10-31T23:59:59.000Z",
    eligibility: "Open to all engineering students across India",
    education_requirements: ["B.Tech", "M.Tech", "MCA"],
    experience_requirements: null,
    skills: ["AI", "Computer Vision", "Rust", "TypeScript"],
    technologies: ["PyTorch", "Next.js"],
    categories: ["Smart Cities", "Autonomous Systems"],
    team_size_min: 2,
    team_size_max: 4,
    prize_pool: 1000000,
    prize_pool_currency: "INR",
    prizes: [
      { rank: 1, title: "Grand Winner", amount: 500000, currency: "INR" },
      { rank: 2, title: "Runner Up", amount: 300000, currency: "INR" },
    ],
    salary_min: null,
    salary_max: null,
    salary_currency: "INR",
    salary_period: "year",
    stipend_amount: null,
    stipend_currency: "INR",
    stipend_period: "month",
    description: "Design innovative software and hardware systems for next-generation smart mobility.",
    short_description: "Premier national smart mobility hackathon.",
    rules: "Teams must submit original source code during the 48-hour sprint.",
    judging_criteria: [],
    application_process: [],
    problem_statement: "Urban traffic congestion and clean energy routing optimization.",
    content_hash: "hash123",
    featured: false,
    views_count: 0,
    saves_count: 0,
    applicants_count: 0,
    discovered_at: "2026-09-30T10:00:00.000Z",
    published_at: null,
    updated_at: "2026-09-30T10:00:00.000Z",
    organizer: {
      id: "org-meity-001",
      name: "Ministry of Electronics & IT",
      slug: "meity",
      logo_url: null,
      website_url: "https://meity.gov.in",
      is_verified: true,
      created_at: "2026-01-01T00:00:00.000Z",
      updated_at: "2026-01-01T00:00:00.000Z",
    },
    source: {
      id: "src-unstop-001",
      name: "Unstop",
      slug: "unstop",
      type: "API",
      base_url: "https://unstop.com",
      created_at: "2026-01-01T00:00:00.000Z",
      updated_at: "2026-01-01T00:00:00.000Z",
    },
  }

  // Safe mock HTTP prober for unit testing (avoids live network dependencies)
  const mockHttpProber = async (url: string) => {
    if (url.includes("fake-url") || url.includes("dead-link") || url.includes(".invalid")) {
      return { ok: false, status: 404, latencyMs: 30 }
    }
    if (url.includes("500-error")) {
      return { ok: false, status: 500, latencyMs: 20 }
    }
    return { ok: true, status: 200, latencyMs: 45 }
  }

  // ============================================================================
  // TEST SUITE 1: Fake & Malformed URLs
  // ============================================================================
  describe("1. Fake, Malformed & Dead URLs Detection", () => {
    it("rejects malformed and non-HTTP URL protocols", () => {
      expect(validateUrlSyntax("ftp://invalid-server.com/opp").isValid).toBe(false)
      expect(validateUrlSyntax("javascript:alert(1)").isValid).toBe(false)
      expect(validateUrlSyntax("not-a-valid-url").isValid).toBe(false)
      expect(validateUrlSyntax("").isValid).toBe(false)
    })

    it("flags test and blacklisted fake domains", () => {
      const result = validateUrlSyntax("https://fake-url-not-exist.xyz/hackathon")
      expect(result.isValid).toBe(false)
      expect(result.isFakeOrBlacklisted).toBe(true)
    })

    it("triggers circuit breaker when source URL is a dead link (404/500)", async () => {
      const opportunityWithDeadUrl: Opportunity = {
        ...baseValidOpportunity,
        source_url: "https://unstop.com/hackathons/dead-link-not-found",
      }

      const result = await OpportunityVerificationEngine.verifyOpportunity(
        opportunityWithDeadUrl,
        {
          currentTime: SIMULATED_NOW,
          httpProber: mockHttpProber,
        }
      )

      // CRITICAL: A dead source URL MUST hold publication
      expect(result.decision).toBe("hold")
      expect(result.suggestedStatus).toBe("rejected")
      expect(result.signals.urlAccessibility).toBeLessThanOrEqual(0.20)
      expect(result.confidenceScore).toBeLessThan(0.40)
      expect(result.failureReasons.some((r) => r.includes("Source URL is unreachable"))).toBe(true)
    })
  })

  // ============================================================================
  // TEST SUITE 2: Expired Deadlines & Chronology
  // ============================================================================
  describe("2. Expired Deadlines & Chronological Validation", () => {
    it("flags expired deadlines (deadline < now) and routes to hold/expired", async () => {
      const expiredOpportunity: Opportunity = {
        ...baseValidOpportunity,
        registration_deadline: "2026-08-15T23:59:59.000Z", // 1.5 months in past relative to SIMULATED_NOW
      }

      const result = await OpportunityVerificationEngine.verifyOpportunity(expiredOpportunity, {
        currentTime: SIMULATED_NOW,
        httpProber: mockHttpProber,
      })

      expect(result.isExpired).toBe(true)
      expect(result.decision).toBe("hold")
      expect(result.suggestedStatus).toBe("expired")
      expect(result.signals.deadlineValidity).toBe(0.0)
      expect(result.failureReasons.some((r) => r.includes("expired"))).toBe(true)
    })

    it("flags illogical date sequences where start_date is after end_date", async () => {
      const illogicalDatesOpportunity: Opportunity = {
        ...baseValidOpportunity,
        start_date: "2026-11-20T00:00:00.000Z",
        end_date: "2026-11-10T00:00:00.000Z", // End date before start date!
      }

      const result = await OpportunityVerificationEngine.verifyOpportunity(
        illogicalDatesOpportunity,
        {
          currentTime: SIMULATED_NOW,
          httpProber: mockHttpProber,
        }
      )

      expect(result.failureReasons.some((r) => r.includes("Start date is after end date"))).toBe(true)
      expect(result.signals.deadlineValidity).toBeLessThanOrEqual(0.70)
    })

    it("sweeps expired opportunities in batch without deleting records", async () => {
      const opp1: Opportunity = {
        ...baseValidOpportunity,
        id: "opp-batch-1",
        status: "published",
        registration_deadline: "2026-09-01T00:00:00.000Z", // Expired
      }
      const opp2: Opportunity = {
        ...baseValidOpportunity,
        id: "opp-batch-2",
        status: "published",
        registration_deadline: "2026-12-01T00:00:00.000Z", // Still active
      }
      const opp3: Opportunity = {
        ...baseValidOpportunity,
        id: "opp-batch-3",
        status: "verified",
        registration_deadline: "2026-08-01T00:00:00.000Z", // Expired
      }

      const sweepResult = await OpportunityVerificationEngine.sweepAndExpireOpportunities(
        [opp1, opp2, opp3],
        { currentTime: SIMULATED_NOW }
      )

      expect(sweepResult.totalChecked).toBe(3)
      expect(sweepResult.expiredCount).toBe(2)
      expect(sweepResult.updatedIds).toEqual(["opp-batch-1", "opp-batch-3"])
      // CRITICAL: Records are preserved for analytics, not deleted
      expect(sweepResult.retainedForAnalyticsCount).toBe(2)
      expect(opp1.status).toBe("expired")
      expect(opp1.is_expired).toBe(true)
      expect(opp2.status).toBe("published") // Unaffected
    })
  })

  // ============================================================================
  // TEST SUITE 3: Incomplete Records
  // ============================================================================
  describe("3. Incomplete Records & Missing Required Fields", () => {
    it("penalizes incomplete opportunities missing description and critical fields", async () => {
      const incompleteOpportunity: Partial<Opportunity> = {
        id: "opp-incomplete-001",
        title: "Mystery Event",
        source_url: "https://unstop.com/hackathons/mystery",
        description: "", // Missing description
        short_description: null,
        mode: "online",
        type: "hackathon",
        skills: [],
        categories: [],
      }

      const result = await OpportunityVerificationEngine.verifyOpportunity(
        incompleteOpportunity as Opportunity,
        {
          currentTime: SIMULATED_NOW,
          httpProber: mockHttpProber,
        }
      )

      expect(result.signals.fieldCompleteness).toBeLessThan(0.50)
      expect(result.decision).toBe("hold")
      expect(result.failureReasons.some((r) => r.includes("Missing"))).toBe(true)
    })
  })

  // ============================================================================
  // TEST SUITE 4: Conflicting Sources
  // ============================================================================
  describe("4. Multi-Source Corroboration & Conflicting Sources", () => {
    it("awards high cross-source agreement when 2+ sources corroborate consistently", async () => {
      const existingSources = [
        {
          sourceName: "Unstop",
          sourceUrl: "https://unstop.com/hackathons/smart-mobility-2026",
          isCanonical: true,
          discoveredAt: "2026-09-30T10:00:00.000Z",
        },
        {
          sourceName: "Devpost",
          sourceUrl: "https://devpost.com/hackathons/smart-mobility-2026",
          isCanonical: false,
          discoveredAt: "2026-09-30T11:00:00.000Z",
        },
      ]

      const result = await OpportunityVerificationEngine.verifyOpportunity(baseValidOpportunity, {
        currentTime: SIMULATED_NOW,
        httpProber: mockHttpProber,
        existingSources,
      })

      expect(result.signals.crossSourceAgreement).toBe(1.0)
      expect(result.confidenceScore).toBeGreaterThanOrEqual(0.85)
      expect(result.decision).toBe("publish")
    })

    it("penalizes cross-source score when sources have widely diverging timestamps/details", async () => {
      const conflictingSources = [
        {
          sourceName: "Unstop",
          sourceUrl: "https://unstop.com/hackathons/smart-mobility-2026",
          isCanonical: true,
          discoveredAt: "2026-01-01T10:00:00.000Z", // 9 months earlier!
        },
        {
          sourceName: "Unknown Blog",
          sourceUrl: "https://random-blog.net/hackathon-2026",
          isCanonical: false,
          discoveredAt: "2026-09-30T11:00:00.000Z",
        },
      ]

      const result = await OpportunityVerificationEngine.verifyOpportunity(baseValidOpportunity, {
        currentTime: SIMULATED_NOW,
        httpProber: mockHttpProber,
        existingSources: conflictingSources,
      })

      expect(result.signals.crossSourceAgreement).toBe(0.40)
      expect(result.failureReasons.some((r) => r.includes("Conflicting source records"))).toBe(true)
    })
  })

  // ============================================================================
  // TEST SUITE 5: Duplicate Opportunities
  // ============================================================================
  describe("5. Duplicate Opportunities Integration", () => {
    it("routes high collision duplicate to admin review instead of auto-publishing", async () => {
      const duplicateResult: DeduplicationMatchResult = {
        candidateTitle: baseValidOpportunity.title,
        matchedOpportunityId: "existing-canonical-opp-999",
        matchedOpportunityTitle: baseValidOpportunity.title,
        compositeScore: 0.94,
        matchLevel: "strong",
        requiresReview: false,
        signalBreakdown: {
          titleScore: 0.95,
          organizerScore: 1.0,
          dateScore: 1.0,
          locationScore: 1.0,
          prizeScore: 1.0,
          descriptionScore: 0.85,
        },
        matchReasons: ["Strong convergent duplicate across all dimensions"],
      }

      const result = await OpportunityVerificationEngine.verifyOpportunity(baseValidOpportunity, {
        currentTime: SIMULATED_NOW,
        httpProber: mockHttpProber,
        deduplicationResult: duplicateResult,
      })

      // Duplicate detected -> requires canonical merge, cannot auto-publish as new
      expect(result.isDuplicate).toBe(true)
      expect(result.decision).toBe("review")
      expect(result.suggestedStatus).toBe("pending_review")
      expect(result.signals.duplicateConfidence).toBeLessThan(0.30)
    })
  })

  // ============================================================================
  // TEST SUITE 6: Spam & Phishing Scam Detection
  // ============================================================================
  describe("6. Spam, Phishing & Scam Heuristics", () => {
    it("detects cryptocurrency giveaway scams and immediately halts publication", async () => {
      const scamOpportunity: Opportunity = {
        ...baseValidOpportunity,
        title: "Guaranteed Crypto Giveaway Hackathon 2026",
        description: "Send 0.1 ETH to verify your wallet and double your money in 24 hours! Free bitcoin giveaway.",
      }

      const scan = detectSpamAndScams({
        title: scamOpportunity.title,
        description: scamOpportunity.description,
      })

      expect(scan.isSpam).toBe(true)
      expect(scan.safetyScore).toBeLessThan(0.20)

      const result = await OpportunityVerificationEngine.verifyOpportunity(scamOpportunity, {
        currentTime: SIMULATED_NOW,
        httpProber: mockHttpProber,
      })

      expect(result.isSpam).toBe(true)
      expect(result.decision).toBe("hold")
      expect(result.suggestedStatus).toBe("rejected")
      expect(result.suggestedVerificationStatus).toBe("rejected")
    })

    it("detects upfront fee telegram recruitment scams", () => {
      const telegramScam = {
        title: "Work From Home Data Entry Intern",
        description: "Work from home earn 50000 per day no experience. Pay registration fee to GPay to secure slot. Join telegram channel @easy_cash_fast.",
      }

      const scan = detectSpamAndScams(telegramScam)
      expect(scan.isSpam).toBe(true)
      expect(scan.reasons.some((r) => r.includes("scam phrase"))).toBe(true)
    })
  })

  // ============================================================================
  // TEST SUITE 7: Publication Rules & Configurable Thresholds
  // ============================================================================
  describe("7. Publication Rules & Configurable Thresholds", () => {
    it("automatically publishes high confidence verified opportunity", async () => {
      const result = await OpportunityVerificationEngine.verifyOpportunity(baseValidOpportunity, {
        currentTime: SIMULATED_NOW,
        httpProber: mockHttpProber,
      })

      expect(result.confidenceScore).toBeGreaterThanOrEqual(0.82)
      expect(result.decision).toBe("publish")
      expect(result.suggestedStatus).toBe("published")
      expect(result.suggestedVerificationStatus).toBe("verified")
      expect(result.passed).toBe(true)
    })

    it("respects customized stricter publication thresholds", async () => {
      // Set an ultra-strict auto-publish threshold of 0.98
      const customStrictConfig = {
        autoPublishThreshold: 0.98,
        adminReviewThreshold: 0.60,
      }

      const result = await OpportunityVerificationEngine.verifyOpportunity(baseValidOpportunity, {
        currentTime: SIMULATED_NOW,
        httpProber: mockHttpProber,
        config: customStrictConfig,
      })

      // Since score is ~0.88-0.90, it falls below 0.98 and routes to admin review!
      expect(result.confidenceScore).toBeLessThan(0.98)
      expect(result.decision).toBe("review")
      expect(result.suggestedStatus).toBe("pending_review")
    })
  })
})
