import { describe, it, expect } from "vitest"
import {
  OpportunityChangeDetector,
  OpportunityContinuousUpdater,
  OpportunityExpirationService,
} from "@/lib/intelligence/change-detection"
import type { Opportunity } from "@/types/opportunities"

describe("ASCI Opportunity Continuous Change Detection Engine", () => {
  const baseOpportunity: Opportunity = {
    id: "opp-change-test-1",
    type: "hackathon",
    title: "National Smart City AI Hackathon 2026",
    slug: "national-smart-city-ai-hackathon-2026",
    description: "An intensive 48-hour buildathon for high-impact urban AI systems.",
    short_description: "Build cutting-edge urban AI infrastructure.",
    organizer_id: "org-1",
    company_id: "org-1",
    source_id: "src-unstop",
    source_url: "https://unstop.com/hackathons/smart-city-2026",
    registration_url: "https://unstop.com/hackathons/smart-city-2026/apply",
    logo_url: "https://example.com/logo.png",
    banner_url: "https://example.com/banner.png",
    location: "Bengaluru, Karnataka",
    country: "India",
    city: "Bengaluru",
    mode: "in-person",
    start_date: "2026-11-01T09:00:00.000Z",
    end_date: "2026-11-03T18:00:00.000Z",
    registration_deadline: "2026-10-10T23:59:59.000Z",
    expires_at: "2026-10-10T23:59:59.000Z",
    eligibility: "Open to enrolled engineering undergraduate and graduate students.",
    education_requirements: ["B.Tech", "M.Tech", "BCA", "MCA"],
    experience_requirements: "All experience levels welcome",
    skills: ["Python", "TensorFlow", "React", "PostgreSQL"],
    technologies: ["FastAPI", "Next.js", "Docker"],
    categories: ["Artificial Intelligence", "Smart Cities"],
    team_size_min: 2,
    team_size_max: 4,
    prize_pool: 100000,
    prize_pool_currency: "INR",
    prizes: [
      { rank: 1, title: "Grand Winner", amount: 60000, currency: "INR" },
      { rank: 2, title: "Runner Up", amount: 40000, currency: "INR" },
    ],
    salary_min: null,
    salary_max: null,
    salary_currency: "INR",
    salary_period: "year",
    stipend_amount: null,
    stipend_currency: "INR",
    stipend_period: "month",
    application_process: [
      { step: 1, title: "Abstract Submission", duration: "1 week" },
      { step: 2, title: "Grand Finale Hackathon", duration: "48 hours" },
    ],
    rules: "All code must be written during the hackathon. Pre-existing frameworks allowed.",
    judging_criteria: [
      { name: "Technical Depth", weight: 40, description: "Architecture and execution quality" },
    ],
    problem_statement: "Urban transportation and clean energy grid optimization.",
    status: "published",
    verification_status: "verified",
    verification_confidence: 0.95,
    verified_at: "2026-09-01T12:00:00.000Z",
    verified_by: null,
    verification_notes: "Directly verified",
    last_verified_at: "2026-09-01T12:00:00.000Z",
    content_hash: "hash-v1-initial",
    featured: true,
    views_count: 50,
    saves_count: 12,
    applicants_count: 8,
    discovered_at: "2026-08-30T10:00:00.000Z",
    published_at: "2026-09-01T12:00:00.000Z",
    updated_at: "2026-09-01T12:00:00.000Z",
    version_number: 1,
  }

  // =========================================================================
  // 1. HIGH-PRIORITY SCENARIOS
  // =========================================================================

  describe("1. High-Priority Important Change Classifications", () => {
    it("detects Deadline Extended and marks as high priority", () => {
      // Extended from Oct 10 to Oct 25
      const incoming = {
        registration_deadline: "2026-10-25T23:59:59.000Z",
      }

      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, incoming)

      expect(diff.hasChanges).toBe(true)
      expect(diff.hasImportantChanges).toBe(true)
      expect(diff.changedFields).toContain("deadline")
      expect(diff.importantChanges).toContain("deadline_extended")
      expect(diff.diffs.deadline?.changeType).toBe("deadline_extended")
      expect(diff.diffs.deadline?.priority).toBe("high")
      expect(diff.updateIndicator?.label).toBe("Deadline extended")
      expect(diff.updateIndicator?.priority).toBe("high")
    })

    it("detects Deadline Shortened and marks as high priority", () => {
      // Shortened from Oct 10 to Oct 05
      const incoming = {
        registration_deadline: "2026-10-05T23:59:59.000Z",
      }

      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, incoming)

      expect(diff.hasChanges).toBe(true)
      expect(diff.hasImportantChanges).toBe(true)
      expect(diff.changedFields).toContain("deadline")
      expect(diff.importantChanges).toContain("deadline_shortened")
      expect(diff.diffs.deadline?.changeType).toBe("deadline_shortened")
      expect(diff.diffs.deadline?.priority).toBe("high")
      expect(diff.updateIndicator?.label).toBe("Deadline shortened")
    })

    it("detects Prize Pool increase and marks as high priority", () => {
      // Prize pool doubled from 100,000 to 200,000
      const incoming = {
        prize_pool: 200000,
        prizes: [
          { rank: 1, title: "Grand Winner", amount: 120000, currency: "INR" },
          { rank: 2, title: "Runner Up", amount: 80000, currency: "INR" },
        ],
      }

      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, incoming)

      expect(diff.hasChanges).toBe(true)
      expect(diff.hasImportantChanges).toBe(true)
      expect(diff.changedFields).toContain("prize")
      expect(diff.importantChanges).toContain("prize_changed")
      expect(diff.diffs.prize?.priority).toBe("high")
      expect(diff.updateIndicator?.label).toBe("Prize updated")
    })

    it("detects Eligibility Changes and marks as high priority", () => {
      // Eligibility relaxed or changed
      const incoming = {
        eligibility: "Open to all college students, working professionals, and self-taught developers.",
        education_requirements: ["All Degrees", "Any Branch"],
      }

      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, incoming)

      expect(diff.hasChanges).toBe(true)
      expect(diff.hasImportantChanges).toBe(true)
      expect(diff.changedFields).toContain("eligibility")
      expect(diff.importantChanges).toContain("eligibility_changed")
      expect(diff.diffs.eligibility?.priority).toBe("high")
      expect(diff.updateIndicator?.label).toBe("Eligibility updated")
    })

    it("detects Application Link changed and marks as high priority", () => {
      const incoming = {
        registration_url: "https://unstop.com/hackathons/smart-city-2026/portal-v2/apply",
      }

      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, incoming)

      expect(diff.hasChanges).toBe(true)
      expect(diff.hasImportantChanges).toBe(true)
      expect(diff.changedFields).toContain("application_url")
      expect(diff.importantChanges).toContain("application_link_changed")
      expect(diff.diffs.application_url?.priority).toBe("high")
      expect(diff.updateIndicator?.label).toBe("Application link updated")
    })

    it("detects Opportunity Cancelled from title or status and marks as high priority", () => {
      const incoming = {
        title: "National Smart City AI Hackathon 2026 [CANCELLED]",
        status: "rejected" as const,
      }

      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, incoming)

      expect(diff.hasChanges).toBe(true)
      expect(diff.hasImportantChanges).toBe(true)
      expect(diff.changedFields).toContain("status")
      expect(diff.importantChanges).toContain("opportunity_cancelled")
      expect(diff.updateIndicator?.label).toBe("Opportunity cancelled")
    })
  })

  // =========================================================================
  // 2. STANDARD / REGULAR FIELD TRACKING (12 Tracked Fields)
  // =========================================================================

  describe("2. Tracking All 12 Fields", () => {
    it("tracks changes to title", () => {
      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, {
        title: "National Smart City GenAI Hackathon 2026",
      })
      expect(diff.changedFields).toContain("title")
      expect(diff.diffs.title?.changeType).toBe("title_changed")
    })

    it("tracks changes to start date and end date", () => {
      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, {
        start_date: "2026-11-15T09:00:00.000Z",
        end_date: "2026-11-17T18:00:00.000Z",
      })
      expect(diff.changedFields).toContain("start_date")
      expect(diff.changedFields).toContain("end_date")
    })

    it("tracks changes to location", () => {
      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, {
        location: "Hyderabad, Telangana",
        city: "Hyderabad",
      })
      expect(diff.changedFields).toContain("location")
      expect(diff.diffs.location?.after.city).toBe("Hyderabad")
    })

    it("tracks changes to mode (in-person to hybrid)", () => {
      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, {
        mode: "hybrid",
      })
      expect(diff.changedFields).toContain("mode")
      expect(diff.diffs.mode?.after).toBe("hybrid")
    })

    it("tracks changes to team size limits", () => {
      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, {
        team_size_min: 1,
        team_size_max: 5,
      })
      expect(diff.changedFields).toContain("team_size")
      expect(diff.diffs.team_size?.after.max).toBe(5)
    })

    it("tracks changes to description and short description", () => {
      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, {
        description: "Updated detailed agenda and tracks for the hackathon.",
      })
      expect(diff.changedFields).toContain("description")
    })

    it("returns hasChanges: false when data is identical", () => {
      const identical = {
        title: baseOpportunity.title,
        registration_deadline: baseOpportunity.registration_deadline,
        prize_pool: baseOpportunity.prize_pool,
      }

      const diff = OpportunityChangeDetector.detectDiff(baseOpportunity, identical)
      expect(diff.hasChanges).toBe(false)
      expect(diff.changedFields.length).toBe(0)
      expect(diff.newVersionNumber).toBe(1) // version not incremented
    })
  })

  // =========================================================================
  // 3. AUTOMATIC UPDATE PIPELINE (Detect -> Validate -> Update -> Version -> Record)
  // =========================================================================

  describe("3. Verified Automatic Update Lifecycle Pipeline", () => {
    it("executes complete lifecycle: Detect -> Validate -> Update -> Version Record", async () => {
      const incomingUpdate = {
        registration_deadline: "2026-10-15T23:59:59.000Z", // +5 days
        prize_pool: 200000,                               // +100,000
      }

      const result = await OpportunityContinuousUpdater.processIncomingUpdate(
        baseOpportunity,
        incomingUpdate,
        { changeSource: "test_verified_crawler" }
      )

      expect(result.success).toBe(true)
      expect(result.updated).toBe(true)
      expect(result.previousVersionNumber).toBe(1)
      expect(result.newVersionNumber).toBe(2)

      // Updated opportunity state
      expect(result.updatedOpportunity.registration_deadline).toBe(incomingUpdate.registration_deadline)
      expect(result.updatedOpportunity.prize_pool).toBe(incomingUpdate.prize_pool)
      expect(result.updatedOpportunity.version_number).toBe(2)
      expect(result.updatedOpportunity.latest_change_type).toBe("deadline_extended")
      expect(result.updatedOpportunity.latest_change_summary).toBe("Deadline extended")

      // Version record snapshot
      expect(result.versionRecord).toBeDefined()
      expect(result.versionRecord?.version_number).toBe(2)
      expect(result.versionRecord?.changed_fields).toEqual(
        expect.arrayContaining(["deadline", "prize"])
      )
      // Snapshot strictly captures state BEFORE update
      expect(result.versionRecord?.snapshot.registration_deadline).toBe(baseOpportunity.registration_deadline)
      expect(result.versionRecord?.snapshot.prize_pool).toBe(100000)
    })

    it("supports sequential multi-version progression (Version 1 -> Version 2 -> Version 3)", async () => {
      // Step A: Version 1 -> Version 2 (Deadline extended)
      const v2Result = await OpportunityContinuousUpdater.processIncomingUpdate(
        baseOpportunity,
        { registration_deadline: "2026-10-15T23:59:59.000Z" }
      )
      expect(v2Result.newVersionNumber).toBe(2)

      // Step B: Version 2 -> Version 3 (Prize updated)
      const v3Result = await OpportunityContinuousUpdater.processIncomingUpdate(
        v2Result.updatedOpportunity,
        { prize_pool: 250000 }
      )
      expect(v3Result.previousVersionNumber).toBe(2)
      expect(v3Result.newVersionNumber).toBe(3)
      expect(v3Result.updatedOpportunity.version_number).toBe(3)
      expect(v3Result.versionRecord?.snapshot.version_number).toBe(2)
    })

    it("rejects invalid data at the validation gate without corrupting the record", async () => {
      // Malformed update (negative team size, invalid deadline format)
      const invalidUpdate = {
        team_size_min: -5,
        registration_deadline: "not-a-valid-date",
      }

      const result = await OpportunityContinuousUpdater.processIncomingUpdate(
        baseOpportunity,
        invalidUpdate as any
      )

      expect(result.success).toBe(false)
      expect(result.updated).toBe(false)
      expect(result.errors && result.errors.length > 0).toBe(true)
      // Original opportunity remains untouched
      expect(result.updatedOpportunity.version_number).toBe(1)
      expect(result.updatedOpportunity.team_size_min).toBe(2)
    })

    it("is idempotent: no-op when candidate data has no changes", async () => {
      const result = await OpportunityContinuousUpdater.processIncomingUpdate(
        baseOpportunity,
        { title: baseOpportunity.title }
      )

      expect(result.success).toBe(true)
      expect(result.updated).toBe(false)
      expect(result.newVersionNumber).toBe(1)
      expect(result.versionRecord).toBeUndefined()
    })
  })

  // =========================================================================
  // 4. AUTOMATIC EXPIRATION SERVICE
  // =========================================================================

  describe("4. Automatic Expiration Service", () => {
    it("identifies expired opportunity when deadline has elapsed", () => {
      const pastDeadlineOpp: Opportunity = {
        ...baseOpportunity,
        registration_deadline: "2026-01-01T00:00:00.000Z",
      }

      const now = new Date("2026-09-25T12:00:00.000Z").getTime()
      expect(OpportunityExpirationService.isExpired(pastDeadlineOpp, now)).toBe(true)
    })

    it("identifies active opportunity when deadline is in the future", () => {
      const futureDeadlineOpp: Opportunity = {
        ...baseOpportunity,
        registration_deadline: "2026-12-31T23:59:59.000Z",
      }

      const now = new Date("2026-09-25T12:00:00.000Z").getTime()
      expect(OpportunityExpirationService.isExpired(futureDeadlineOpp, now)).toBe(false)
    })

    it("transitions single opportunity to expired while retaining all data and creating version", async () => {
      const pastDeadlineOpp: Opportunity = {
        ...baseOpportunity,
        registration_deadline: "2026-01-01T00:00:00.000Z",
        status: "published",
      }

      const result = await OpportunityExpirationService.checkAndExpireSingle(
        pastDeadlineOpp,
        { nowTimestamp: new Date("2026-09-25T12:00:00.000Z").getTime() }
      )

      expect(result.expired).toBe(true)
      expect(result.updatedOpportunity.status).toBe("expired")
      expect(result.updatedOpportunity.is_expired).toBe(true)
      expect(result.updatedOpportunity.version_number).toBe(2)
      // Preserved fields intact (not deleted)
      expect(result.updatedOpportunity.title).toBe(baseOpportunity.title)
      expect(result.updatedOpportunity.prize_pool).toBe(baseOpportunity.prize_pool)
      expect(result.versionRecord?.changed_fields).toContain("status")
    })

    it("batch sweeps opportunities, updating expired items while strictly retaining all in dataset", async () => {
      const list: Opportunity[] = [
        {
          ...baseOpportunity,
          id: "opp-active-1",
          registration_deadline: "2026-12-31T23:59:59.000Z", // future
          status: "published",
        },
        {
          ...baseOpportunity,
          id: "opp-expired-1",
          registration_deadline: "2026-01-01T00:00:00.000Z", // past
          status: "published",
        },
        {
          ...baseOpportunity,
          id: "opp-expired-2",
          registration_deadline: "2026-05-01T00:00:00.000Z", // past
          status: "published",
        },
      ]

      const sweep = await OpportunityExpirationService.sweepAllExpired(list, {
        nowTimestamp: new Date("2026-09-25T12:00:00.000Z").getTime(),
      })

      expect(sweep.totalChecked).toBe(3)
      expect(sweep.expiredCount).toBe(2)
      expect(sweep.expiredIds).toEqual(["opp-expired-1", "opp-expired-2"])
      expect(sweep.retainedCount).toBe(3) // All retained!
      expect(list.find((o) => o.id === "opp-active-1")?.status).toBe("published")
      expect(list.find((o) => o.id === "opp-expired-1")?.status).toBe("expired")
      expect(list.find((o) => o.id === "opp-expired-2")?.status).toBe("expired")
    })
  })
})
