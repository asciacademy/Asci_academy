import { describe, it, expect, beforeEach } from "vitest"
import {
  OpportunityNormalizationPipeline,
  calculateContentHash,
  ContentHasherAndCache,
} from "@/lib/intelligence/normalization"
import type { RawOpportunity } from "@/types/opportunities"

describe("AI Opportunity Extraction & Normalization Layer", () => {
  beforeEach(() => {
    ContentHasherAndCache.clearCache()
  })

  // Sample raw messy web content
  const sampleRawHackathonContent = `
    <html>
      <body>
        <h1>National Smart City Innovation Hackathon 2026</h1>
        <p class="org">Organized by: Ministry of Electronics & IT in collaboration with ASCI Academy</p>
        <div class="dates">
          <span>Registration closes on October 15, 2026</span>
          <p>Hackathon begins: November 1, 2026 and concludes November 3, 2026</p>
        </div>
        <div class="rewards">
          <h2>Grand Prizes</h2>
          <p>Total Cash Prize Pool: INR 500,000</p>
          <p>1st Place: ₹2,50,000 | 2nd Place: ₹1,50,000 | 3rd Place: ₹1,00,000</p>
        </div>
        <div class="details">
          <h3>Eligibility & Team Composition</h3>
          <p>Open to undergraduate and graduate engineering students across India.</p>
          <p>Team size: 2 to 4 members per team.</p>
          <p>Format: Hybrid event with preliminary rounds online and finals in Bengaluru, Karnataka.</p>
        </div>
        <div class="requirements">
          <h4>Required Technologies & Skills</h4>
          <p>Applicants should be proficient in Python, python 3, ReactJS, Next.js, Docker, and Generative AI.</p>
        </div>
      </body>
    </html>
  `

  // ============================================================================
  // 1. STRICT RULE: NO INVENTED INFORMATION & EVIDENCE RETENTION
  // ============================================================================
  describe("1. Strict Rule Enforcement: Zero Hallucination & Source Evidence", () => {
    it("strictly sets missing fields to null with null evidence (no guesses or assumptions)", async () => {
      const result = await OpportunityNormalizationPipeline.processRawContent(
        sampleRawHackathonContent,
        {
          sourceUrl: "https://innovate.gov.in/hackathon-2026",
          typeHint: "hackathon",
        }
      )

      // Fields not established in the text MUST BE strictly null, NOT guessed
      expect(result.data.salaryMin).toBeNull()
      expect(result.data.salaryMax).toBeNull()
      expect(result.data.stipendAmount).toBeNull()
      expect(result.data.problemStatement).toBeNull()

      // Evidence for unmentioned fields must be null
      expect(result.evidenceMap.salary_min.value).toBeNull()
      expect(result.evidenceMap.salary_min.evidence).toBeNull()
      expect(result.evidenceMap.stipend_amount.value).toBeNull()
      expect(result.evidenceMap.stipend_amount.evidence).toBeNull()
    })

    it("retains exact verbatim source evidence for every extracted field", async () => {
      const result = await OpportunityNormalizationPipeline.processRawContent(
        sampleRawHackathonContent,
        {
          sourceUrl: "https://innovate.gov.in/hackathon-2026",
        }
      )

      // Title evidence
      expect(result.evidenceMap.title.value).toContain("National Smart City Innovation Hackathon 2026")
      expect(result.evidenceMap.title.evidence).toBeDefined()
      expect(result.evidenceMap.title.confidence).toBe("high")

      // Deadline evidence
      expect(result.evidenceMap.registration_deadline.evidence).toMatch(/Registration closes on October 15/i)

      // Prize pool evidence
      expect(result.evidenceMap.prize_pool.evidence).toMatch(/Total Cash Prize Pool: INR 500,000/i)

      // Team size evidence
      expect(result.evidenceMap.team_size_min.evidence).toMatch(/Team size: 2 to 4/i)
      expect(result.evidenceMap.team_size_min.value).toBe(2)
      expect(result.evidenceMap.team_size_max.value).toBe(4)
    })
  })

  // ============================================================================
  // 2. CONFIDENCE BREAKDOWN
  // ============================================================================
  describe("2. Field and Overall Confidence Scoring", () => {
    it("generates field-level and overall confidence ratings", async () => {
      const result = await OpportunityNormalizationPipeline.processRawContent(
        sampleRawHackathonContent
      )

      expect(["high", "medium", "low"]).toContain(result.overallConfidence)
      expect(result.verificationConfidence).toBeGreaterThanOrEqual(0.0)
      expect(result.verificationConfidence).toBeLessThanOrEqual(1.0)
      expect(result.verificationConfidence).toBeGreaterThan(0.5) // Rich content scores well
    })
  })

  // ============================================================================
  // 3. TAXONOMY NORMALIZATION & VALIDATION
  // ============================================================================
  describe("3. Taxonomy Normalization & Strict Validation", () => {
    it("normalizes taxonomy variations (Python 3, ReactJS -> Python, React) and validates constraints", async () => {
      const result = await OpportunityNormalizationPipeline.processRawContent(
        sampleRawHackathonContent,
        { sourceUrl: "https://innovate.gov.in/hackathon-2026" }
      )

      // Canonical taxonomy
      expect(result.data.skills).toContain("Python")
      expect(result.data.skills).toContain("React")
      expect(result.data.skills).toContain("Next.js")
      expect(result.data.skills).toContain("Docker")
      expect(result.data.skills).toContain("Generative AI")

      // Deduplication: No duplicate Python entries
      const pythonCount = result.data.skills.filter((s) => s === "Python").length
      expect(pythonCount).toBe(1)

      // Location & Mode normalization
      expect(result.data.mode).toBe("hybrid")
      expect(result.data.city).toBe("Bengaluru")
      expect(result.data.country).toBe("India")

      // Validation check
      expect(result.validation.valid).toBe(true)
      expect(result.validation.errors).toHaveLength(0)

      // Clean slug generation
      expect(result.data.slug).toBe("national-smart-city-innovation-hackathon-2026")

      // Numeric boundaries
      expect(result.data.teamSizeMin).toBe(2)
      expect(result.data.teamSizeMax).toBe(4)
      expect(result.data.prizePool).toBe(500000)
      expect(result.data.prizePoolCurrency).toBe("INR")
    })

    it("rejects invalid URLs and catches date inconsistencies", async () => {
      const messyText = `
        <h1>Bug Bounty Sprint</h1>
        <p>Apply at invalid-url-without-protocol</p>
        <p>Starts on 2026-12-01 and ends on 2026-11-01</p>
      `

      const result = await OpportunityNormalizationPipeline.processRawContent(messyText, {
        sourceUrl: "not-a-valid-http-url",
      })

      // Invalid URLs must be sanitized to null
      expect(result.data.sourceUrl).toBeNull()

      // Chronological warnings should be surfaced
      expect(result.validation.warnings.length).toBeGreaterThan(0)
    })
  })

  // ============================================================================
  // 4. PRESERVATION OF ORIGINAL CONTENT
  // ============================================================================
  describe("4. Preservation of Source Wording", () => {
    it("preserves untouched raw source content alongside normalized fields", async () => {
      const result = await OpportunityNormalizationPipeline.processRawContent(
        sampleRawHackathonContent
      )

      // Raw content must be strictly preserved without text truncation or deletion
      expect(result.rawContent).toBe(sampleRawHackathonContent)
    })
  })

  // ============================================================================
  // 5. AI COST CONTROL: CONTENT HASHING & DEDUPLICATION CACHE
  // ============================================================================
  describe("5. AI Cost Control: Content Hashing & Cache", () => {
    it("generates deterministic SHA-256 hashes and skips AI re-extraction on unchanged content", async () => {
      const hash1 = calculateContentHash(sampleRawHackathonContent, "https://test.asci.io/item")
      const hash2 = calculateContentHash(sampleRawHackathonContent, "https://test.asci.io/item")
      expect(hash1).toBe(hash2)
      expect(hash1).toHaveLength(64) // SHA-256 hex length

      // Run 1: First time processing
      const firstRun = await OpportunityNormalizationPipeline.processRawContent(
        sampleRawHackathonContent,
        { sourceUrl: "https://test.asci.io/item" }
      )
      expect(firstRun.isCached).toBe(false)
      expect(firstRun.contentHash).toBe(hash1)

      // Run 2: Exact same content -> Cache hit, skips AI re-extraction
      const secondRun = await OpportunityNormalizationPipeline.processRawContent(
        sampleRawHackathonContent,
        { sourceUrl: "https://test.asci.io/item" }
      )
      expect(secondRun.isCached).toBe(true)
      expect(secondRun.contentHash).toBe(hash1)
      expect(secondRun.data.title).toBe(firstRun.data.title)

      // Run 3: Forced reprocess bypasses cache
      const forcedRun = await OpportunityNormalizationPipeline.processRawContent(
        sampleRawHackathonContent,
        { sourceUrl: "https://test.asci.io/item", forceReprocess: true }
      )
      expect(forcedRun.isCached).toBe(false)

      // Run 4: Altered content generates new hash and reprocesses
      const modifiedContent = sampleRawHackathonContent + "\n<p>Update: Prize increased to ₹6,00,000</p>"
      const modifiedRun = await OpportunityNormalizationPipeline.processRawContent(
        modifiedContent,
        { sourceUrl: "https://test.asci.io/item" }
      )
      expect(modifiedRun.isCached).toBe(false)
      expect(modifiedRun.contentHash).not.toBe(hash1)
    })

    it("processes RawOpportunity objects directly from the Discovery Queue", async () => {
      const queueItem: RawOpportunity = {
        source: "unstop-test-connector",
        sourceUrl: "https://unstop.com/hackathons/gemini-build-2026",
        url: "https://unstop.com/hackathons/gemini-build-2026",
        title: "Gemini Agentic AI Buildathon",
        description: "Build autonomous multi-agent developer tools with Gemini 2.5",
        organization: "Google DeepMind & ASCI",
        rawContent: "<h1>Gemini Agentic AI Buildathon</h1><p>Organized by Google DeepMind. Closes on 2026-11-20. Total cash prize: INR 10,00,000. Skills: Python, TypeScript, React, Gemini.</p>",
        discoveredAt: new Date().toISOString(),
        typeHint: "hackathon",
      }

      const result = await OpportunityNormalizationPipeline.processRawOpportunity(queueItem)

      expect(result.data.title).toBe("Gemini Agentic AI Buildathon")
      expect(result.data.type).toBe("hackathon")
      expect(result.data.sourceUrl).toBe("https://unstop.com/hackathons/gemini-build-2026")
      expect(result.data.skills).toContain("Python")
      expect(result.data.skills).toContain("TypeScript")
      expect(result.data.prizePool).toBe(1000000)
      expect(result.validation.valid).toBe(true)
    })
  })
})
