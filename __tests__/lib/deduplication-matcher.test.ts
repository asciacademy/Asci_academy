import { describe, it, expect, beforeEach } from "vitest"
import {
  OpportunityDeduplicationMatcher,
  OpportunityMergeExecutor,
  MergeReviewStore,
  resetInMemoryMergeReviews,
  normalizeUrlForComparison,
  calculateTitleSimilarity,
} from "@/lib/intelligence/deduplication"
import type { CandidateOpportunityInput } from "@/lib/intelligence/deduplication/types"

describe("Opportunity Deduplication & Entity Resolution Engine", () => {
  beforeEach(() => {
    resetInMemoryMergeReviews()
  })

  // Sample Existing Canonical Opportunity
  const existingCanonicalHackathon = {
    id: "opp-canonical-001",
    title: "AI Hackathon 2026",
    slug: "ai-hackathon-2026",
    source_url: "https://organizer.gov.in/ai-hackathon-2026",
    registration_url: "https://organizer.gov.in/register",
    organizerName: "Ministry of Electronics & IT",
    organizer: { name: "Ministry of Electronics & IT" },
    mode: "hybrid",
    city: "Bengaluru",
    country: "India",
    start_date: "2026-10-15T09:00:00.000Z",
    end_date: "2026-10-17T18:00:00.000Z",
    registration_deadline: "2026-10-01T23:59:00.000Z",
    prize_pool: 500000,
    prize_pool_currency: "INR",
    skills: ["Python", "Machine Learning"],
    technologies: ["React", "FastAPI"],
    categories: ["AI / Machine Learning", "Web Development"],
    description: "National AI challenge building next-generation multimodal agent systems.",
    version_number: 1,
  }

  // ============================================================================
  // 1. DEDUPLICATION SIGNALS & MATCHING LEVELS
  // ============================================================================
  describe("1. Multi-Signal Deduplication & Matching Levels", () => {
    it("URL Normalization strips tracking parameters, fragments, and www prefixes", () => {
      const dirtyUrl1 = "https://www.devpost.com/hackathons/ai-hack-2026/?utm_source=twitter&ref=asci#overview"
      const dirtyUrl2 = "http://devpost.com/hackathons/ai-hack-2026"

      const clean1 = normalizeUrlForComparison(dirtyUrl1)
      const clean2 = normalizeUrlForComparison(dirtyUrl2)

      expect(clean1).toBe("devpost.com/hackathons/ai-hack-2026")
      expect(clean2).toBe("devpost.com/hackathons/ai-hack-2026")
      expect(clean1).toBe(clean2)
    })

    it("identifies EXACT MATCH on identical normalized source or registration URLs", () => {
      const candidateExact: CandidateOpportunityInput = {
        title: "Completely Different Title Text",
        sourceUrl: "https://organizer.gov.in/ai-hackathon-2026/?utm_campaign=winter26",
        registrationUrl: "https://organizer.gov.in/register",
      }

      const match = OpportunityDeduplicationMatcher.compareOpportunities(
        candidateExact,
        existingCanonicalHackathon
      )

      expect(match.matchLevel).toBe("exact")
      expect(match.compositeScore).toBe(1.0)
      expect(match.matchedOpportunityId).toBe("opp-canonical-001")
      expect(match.requiresReview).toBe(false)
      expect(match.matchReasons).toContain("Exact canonical URL match")
    })

    it("identifies STRONG MATCH for title variations with convergent organizer, dates, and prize signals", () => {
      // Prompt example:
      // Source A: AI Hackathon 2026
      // Source B: AI Innovation Hackathon
      // Source C: AI Hack 2026
      const candidateSourceB: CandidateOpportunityInput = {
        title: "AI Innovation Hackathon",
        sourceUrl: "https://devpost.com/hackathons/ai-innovation-2026",
        organizerName: "Ministry of Electronics & IT",
        startDate: "2026-10-15T09:00:00.000Z",
        endDate: "2026-10-17T18:00:00.000Z",
        mode: "hybrid",
        city: "Bengaluru",
        prizePool: 500000,
        prizePoolCurrency: "INR",
        description: "National AI challenge building next-generation multimodal agent systems.",
      }

      const matchB = OpportunityDeduplicationMatcher.compareOpportunities(
        candidateSourceB,
        existingCanonicalHackathon
      )

      expect(matchB.matchLevel).toBe("strong")
      expect(matchB.compositeScore).toBeGreaterThanOrEqual(0.82)
      expect(matchB.matchedOpportunityId).toBe("opp-canonical-001")
      expect(matchB.requiresReview).toBe(false)

      // Test Source C: AI Hack 2026
      const candidateSourceC: CandidateOpportunityInput = {
        title: "AI Hack 2026",
        sourceUrl: "https://unstop.com/hackathons/ai-hack-2026",
        organizerName: "MeitY - Govt of India", // Substring match
        startDate: "2026-10-15T09:00:00.000Z",
        city: "Bengaluru",
        prizePool: 500000,
        description: "National AI hackathon building multimodal systems.",
      }

      const matchC = OpportunityDeduplicationMatcher.compareOpportunities(
        candidateSourceC,
        existingCanonicalHackathon
      )

      expect(matchC.compositeScore).toBeGreaterThanOrEqual(0.78)
      expect(matchC.matchLevel).toBe("strong")
    })

    it("identifies POSSIBLE MATCH and flags for manual admin review when signals are ambiguous", () => {
      // Similar title, but organizer not stated and slightly different date
      const candidateAmbiguous: CandidateOpportunityInput = {
        title: "AI Hackathon",
        sourceUrl: "https://random-university.edu/ai-hackathon",
        organizerName: null, // Unstated organizer
        startDate: "2026-10-25T09:00:00.000Z", // 10 days later
        mode: "online",
        prizePool: null,
        description: "An artificial intelligence hackathon for engineering learners.",
      }

      const match = OpportunityDeduplicationMatcher.compareOpportunities(
        candidateAmbiguous,
        existingCanonicalHackathon
      )

      // CRITICAL REQUIREMENT: "Possible matches should go to admin review rather than being automatically merged."
      expect(match.matchLevel).toBe("possible")
      expect(match.requiresReview).toBe(true)
      expect(match.compositeScore).toBeGreaterThanOrEqual(0.50)
      expect(match.compositeScore).toBeLessThan(0.78)
      expect(match.matchReasons).toContain("Possible duplicate: requires manual admin review")
    })

    it("identifies DIFFERENT OPPORTUNITY for unrelated events or distinct calendar years", () => {
      const candidateUnrelated: CandidateOpportunityInput = {
        title: "Cybersecurity Capture The Flag 2026",
        sourceUrl: "https://ctf.org/sprint-2026",
        organizerName: "Cyber Defense Guild",
        mode: "online",
        prizePool: 50000,
        description: "Binary exploitation, reverse engineering, and cryptography.",
      }

      const match = OpportunityDeduplicationMatcher.compareOpportunities(
        candidateUnrelated,
        existingCanonicalHackathon
      )

      expect(match.matchLevel).toBe("different")
      expect(match.compositeScore).toBeLessThan(0.58)
      expect(match.matchedOpportunityId).toBeNull()
      expect(match.requiresReview).toBe(false)

      // Same event name but in a completely different calendar year (2025 vs 2026)
      const candidateDifferentYear: CandidateOpportunityInput = {
        title: "AI Hackathon 2025",
        sourceUrl: "https://archive.gov.in/ai-hackathon-2025",
        startDate: "2025-10-15T09:00:00.000Z",
      }

      const matchYear = OpportunityDeduplicationMatcher.compareOpportunities(
        candidateDifferentYear,
        existingCanonicalHackathon
      )
      expect(matchYear.matchLevel).toBe("different")
      expect(matchYear.matchReasons).toContain("Different calendar years - distinct event editions")
    })
  })

  // ============================================================================
  // 2. CANONICAL OPPORTUNITY ARCHITECTURE & MERGE SAFETY
  // ============================================================================
  describe("2. Canonical Multi-Source Mapping & Non-Destructive Merge Safety", () => {
    it("merges candidate into canonical opportunity, preserving every source and updating versions", async () => {
      const candidateDevpost: CandidateOpportunityInput = {
        sourceId: "source-devpost",
        sourceName: "Devpost",
        sourceUrl: "https://devpost.com/hackathons/ai-innovation-2026",
        registrationUrl: "https://devpost.com/hackathons/ai-innovation-2026/register",
        externalId: "devpost-9843",
        title: "AI Innovation Hackathon",
        skills: ["Docker", "Generative AI"], // New skills to union
        technologies: ["Next.js", "Tailwind CSS"], // New tech to union
        categories: ["Generative AI"],
        prizePool: 600000, // Higher prize pool
        prizePoolCurrency: "INR",
        rawPayload: {
          scrapedRules: "Submissions must use Gemini 2.5",
          sponsorList: ["Google DeepMind", "ASCI"],
        },
      }

      const mergeResult = await OpportunityMergeExecutor.mergeCandidateIntoCanonical(
        existingCanonicalHackathon,
        candidateDevpost
      )

      // 1. One ASCI Opportunity with multiple source references
      expect(mergeResult.primaryOpportunityId).toBe("opp-canonical-001")
      expect(mergeResult.sourceMapped.source_id).toBe("source-devpost")
      expect(mergeResult.sourceMapped.source_url).toBe("https://devpost.com/hackathons/ai-innovation-2026")
      expect(mergeResult.sourceMapped.is_canonical).toBe(false) // Secondary source reference preserved!

      // 2. Version history created
      expect(mergeResult.versionCreated.version_number).toBe(2)
      expect(mergeResult.versionCreated.snapshot.title).toBe("AI Hackathon 2026")
      expect(mergeResult.versionCreated.changed_fields).toContain("skills")
      expect(mergeResult.versionCreated.changed_fields).toContain("technologies")

      // 3. Array union safety: Existing skills preserved, new skills added
      const updatedSkills = (mergeResult.updatedOpportunity as any).skills
      expect(updatedSkills).toContain("Python") // Pre-existing
      expect(updatedSkills).toContain("Machine Learning") // Pre-existing
      expect(updatedSkills).toContain("Docker") // Merged from candidate
      expect(updatedSkills).toContain("Generative AI") // Merged from candidate

      // 4. Source payload preserved untouched
      expect(mergeResult.sourceMapped.raw_data).toBeDefined()
    })
  })

  // ============================================================================
  // 3. MANUAL REVIEW WORKFLOW: MERGE / KEEP SEPARATE / REVIEW LATER
  // ============================================================================
  describe("3. Manual Review Workflow Triage", () => {
    it("enqueues possible duplicates and supports [Merge], [Keep Separate], and [Review Later]", async () => {
      const candidate: CandidateOpportunityInput = {
        title: "AI Hackathon",
        sourceUrl: "https://university.org/ai-hack",
        description: "Collegiate hackathon exploring AI and agentic systems.",
      }

      const matchResult = OpportunityDeduplicationMatcher.compareOpportunities(
        candidate,
        existingCanonicalHackathon
      )

      // Step 1: Enqueue into review store
      const review = await MergeReviewStore.createMergeReview(
        existingCanonicalHackathon,
        candidate,
        matchResult
      )

      expect(review.status).toBe("pending")
      expect(review.primaryOpportunityId).toBe("opp-canonical-001")

      // Step 2: Fetch pending reviews
      const pendingList = await MergeReviewStore.getPendingReviews()
      expect(pendingList.length).toBeGreaterThan(0)
      expect(pendingList[0].id).toBe(review.id)

      // Step 3: Action [Review Later]
      const deferred = await MergeReviewStore.resolveReview(review.id, "review_later", {
        notes: "Need to verify with organizer team",
      })
      expect(deferred.decision).toBe("review_later")

      // Step 4: Action [Merge]
      const merged = await MergeReviewStore.resolveReview(review.id, "merge", {
        primaryOpportunity: existingCanonicalHackathon,
        reviewedBy: "admin@asci.academy",
        notes: "Confirmed identical event via campus partner announcement.",
      })
      expect(merged.success).toBe(true)
      expect(merged.decision).toBe("merged")
      expect(merged.mergeResult?.primaryOpportunityId).toBe("opp-canonical-001")
    })

    it("handles [Keep Separate] decision without altering canonical opportunity", async () => {
      const candidate: CandidateOpportunityInput = {
        title: "Distinct Tech Contest 2026",
        sourceUrl: "https://contest.org/2026",
      }

      const matchResult = OpportunityDeduplicationMatcher.compareOpportunities(
        candidate,
        existingCanonicalHackathon
      )

      const review = await MergeReviewStore.createMergeReview(
        existingCanonicalHackathon,
        candidate,
        matchResult
      )

      // Action: [Keep Separate]
      const resolution = await MergeReviewStore.resolveReview(review.id, "keep_separate", {
        reviewedBy: "admin@asci.academy",
        notes: "Independent competition organized by different body.",
      })

      expect(resolution.success).toBe(true)
      expect(resolution.decision).toBe("kept_separate")
    })
  })
})
