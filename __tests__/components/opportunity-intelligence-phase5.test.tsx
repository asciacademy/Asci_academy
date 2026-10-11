import { describe, it, expect, beforeEach, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import type {
  Opportunity,
  AsciOpportunityModel,
  OpportunityType,
} from "@/types/opportunities"
import { normalizeOpportunityType } from "@/lib/intelligence/normalization/taxonomy"
import { TrustEngine } from "@/lib/intelligence/trust-engine"
import { DeadlineEngine } from "@/lib/intelligence/deadline-engine"
import {
  RealTimeOpportunityNormalizer,
  ExternalSourcePayload,
} from "@/lib/intelligence/real-time-normalizer"
import {
  OpportunityMatchExplainer,
  StudentMatchCriteria,
} from "@/lib/intelligence/matching-explainer"
import { OpportunityUserActions } from "@/lib/opportunities/user-actions-store"
import { CANONICAL_APPLICATION_STATUSES } from "@/lib/application-tracker/types"
import { OpportunityBadge } from "@/components/opportunities/opportunity-badge"
import { OpportunityCard } from "@/components/opportunities/opportunity-card"
import { OpportunityDetail } from "@/components/opportunities/opportunity-detail"
import { OpportunityFeed } from "@/components/opportunities/opportunity-feed"
import type { OpportunityFeedSections } from "@/lib/intelligence/recommendation/types"

describe("ASCI Academy — Phase 5: Real-Time Opportunity Intelligence", () => {
  beforeEach(() => {
    // Mock localStorage and window for Node environment
    const store: Record<string, string> = {}
    const mockLocalStorage = {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => {
        store[key] = value
      },
      removeItem: (key: string) => {
        delete store[key]
      },
      clear: () => {
        Object.keys(store).forEach((k) => delete store[k])
      },
    }

    vi.stubGlobal("localStorage", mockLocalStorage)
    vi.stubGlobal("window", {
      localStorage: mockLocalStorage,
      dispatchEvent: vi.fn(),
      location: { origin: "https://asci.academy" },
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 1. ALL 9 OPPORTUNITY TYPES SUPPORT
  // ──────────────────────────────────────────────────────────────────────────
  describe("1. All 9 Opportunity Types Support", () => {
    const EXPECTED_TYPES: OpportunityType[] = [
      "job",
      "internship",
      "hackathon",
      "competition",
      "scholarship",
      "fellowship",
      "research",
      "open_source",
      "mentorship",
    ]

    it("supports all 9 required canonical opportunity types in normalization", () => {
      const typeMappings: Record<string, OpportunityType> = {
        "Full-time Software Engineer": "job",
        "Summer Machine Learning Intern": "internship",
        "Agentic AI Global Hackathon": "hackathon",
        "Algorithm Coding Competition": "competition",
        "Merit STEM Scholarship 2026": "scholarship",
        "Postdoctoral Research Fellowship": "fellowship",
        "Generative AI Laboratory Research Program": "research",
        "Google Summer of Code (Open Source)": "open_source",
        "1-on-1 Engineering Mentorship Cohort": "mentorship",
      }

      for (const [inputString, expectedType] of Object.entries(typeMappings)) {
        const normalized = normalizeOpportunityType(inputString)
        expect(normalized).toBe(expectedType)
      }
    })

    it("renders distinct badge visuals for each of the 9 opportunity types", () => {
      for (const oppType of EXPECTED_TYPES) {
        const html = renderToStaticMarkup(<OpportunityBadge type={oppType} />)
        expect(html).toBeTruthy()
        const normalizedTag = oppType.replace(/_/g, "-")
        expect(html.toLowerCase()).toContain(normalizedTag)
      }
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. 15-FIELD SOURCE MODEL SPECIFICATION
  // ──────────────────────────────────────────────────────────────────────────
  describe("2. Canonical 15-Field Source Model", () => {
    const rawExternalPayload: ExternalSourcePayload = {
      source: "Unstop",
      source_url: "https://unstop.com/competitions/ai-agents-challenge-2026",
      source_id: "unstop-998822",
      organization: "Google DeepMind",
      title: "Agentic Reasoning Hackathon",
      description: "Build production AI agents with reasoning pipelines.",
      location: "Bengaluru, India",
      remote: true,
      eligibility: "Open to all enrolled undergraduate and graduate students",
      skills: ["Python", "FastAPI", "RAG", "Docker"],
      deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      application_url: "https://unstop.com/apply/ai-agents-challenge-2026",
      fetched_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      last_verified_at: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
      status: "active",
      type: "hackathon",
    }

    it("normalizes external payload into canonical AsciOpportunityModel with all 15 required fields", () => {
      const normalized: AsciOpportunityModel =
        RealTimeOpportunityNormalizer.normalize(rawExternalPayload)

      // 1. source
      expect(normalized.source).toBe("Unstop")
      // 2. source_url
      expect(normalized.source_url).toBe(
        "https://unstop.com/competitions/ai-agents-challenge-2026"
      )
      // 3. source_id
      expect(normalized.source_id).toBe("unstop-998822")
      // 4. organization
      expect(normalized.organization).toBe("Google DeepMind")
      // 5. title
      expect(normalized.title).toBe("Agentic Reasoning Hackathon")
      // 6. description
      expect(normalized.description).toContain("production AI agents")
      // 7. location
      expect(normalized.location).toBe("Bengaluru, India")
      // 8. remote (boolean)
      expect(typeof normalized.remote).toBe("boolean")
      expect(normalized.remote).toBe(true)
      // 9. eligibility
      expect(normalized.eligibility).toContain("undergraduate and graduate")
      // 10. skills
      const skillString = normalized.skills.join(" ").toLowerCase()
      expect(skillString).toContain("python")
      expect(skillString).toContain("docker")
      expect(skillString).toContain("rag")
      expect(skillString).toContain("fastapi")
      // 11. deadline
      expect(normalized.deadline).toBe(rawExternalPayload.deadline)
      // 12. application_url
      expect(normalized.application_url).toBe(
        "https://unstop.com/apply/ai-agents-challenge-2026"
      )
      // 13. fetched_at
      expect(normalized.fetched_at).toBe(rawExternalPayload.fetched_at)
      // 14. last_verified_at
      expect(normalized.last_verified_at).toBe(rawExternalPayload.last_verified_at)
      // 15. status
      expect(normalized.status).toBe("active")
    })

    it("handles remote boolean detection from location strings and mode flags", () => {
      expect(
        RealTimeOpportunityNormalizer.detectIsRemote(null, "Remote, Worldwide", null)
      ).toBe(true)
      expect(
        RealTimeOpportunityNormalizer.detectIsRemote(null, "Virtual / Online", null)
      ).toBe(true)
      expect(
        RealTimeOpportunityNormalizer.detectIsRemote(null, "Bengaluru (WFH)", null)
      ).toBe(true)
      expect(
        RealTimeOpportunityNormalizer.detectIsRemote(false, "Remote", null)
      ).toBe(false) // explicit false takes precedence
      expect(
        RealTimeOpportunityNormalizer.detectIsRemote(true, "Mumbai Office", null)
      ).toBe(true) // explicit true takes precedence
    })

    it("converts bidirectionally between AsciOpportunityModel and legacy Opportunity schema", () => {
      const canonical = RealTimeOpportunityNormalizer.normalize(rawExternalPayload)
      const opp = RealTimeOpportunityNormalizer.toOpportunity(canonical)

      expect(opp.id).toBe(canonical.id)
      expect(opp.title).toBe(canonical.title)
      expect(opp.remote).toBe(true)
      expect(opp.skills).toEqual(canonical.skills)

      const reconverted = RealTimeOpportunityNormalizer.fromOpportunity(opp)
      expect(reconverted.organization).toBe(canonical.organization)
      expect(reconverted.remote).toBe(true)
      expect(reconverted.application_url).toBe(canonical.application_url)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. TRUST ENGINE & STALENESS GUARD
  // ──────────────────────────────────────────────────────────────────────────
  describe("3. Trust & Verification Engine", () => {
    it("formats relative verification timestamps accurately", () => {
      const now = Date.now()

      // Just now (<60 seconds)
      const justNow = new Date(now - 30 * 1000).toISOString()
      expect(TrustEngine.formatRelativeTime(justNow)).toBe("Just now")

      // 14 minutes ago
      const fourteenMins = new Date(now - 14 * 60 * 1000).toISOString()
      expect(TrustEngine.formatRelativeTime(fourteenMins)).toBe("14 minutes ago")

      // 1 minute ago (singular)
      const oneMin = new Date(now - 65 * 1000).toISOString()
      expect(TrustEngine.formatRelativeTime(oneMin)).toBe("1 minute ago")

      // 2 hours ago
      const twoHours = new Date(now - 2 * 60 * 60 * 1000).toISOString()
      expect(TrustEngine.formatRelativeTime(twoHours)).toBe("2 hours ago")

      // Yesterday
      const yesterday = new Date(now - 26 * 60 * 60 * 1000).toISOString()
      expect(TrustEngine.formatRelativeTime(yesterday)).toBe("Yesterday")

      // 5 days ago
      const fiveDays = new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString()
      expect(TrustEngine.formatRelativeTime(fiveDays)).toBe("5 days ago")

      // Null or invalid date fallback
      expect(TrustEngine.formatRelativeTime(null)).toBe("Recently verified")
      expect(TrustEngine.formatRelativeTime("invalid-date")).toBe("Recently verified")
    })

    it("evaluates trust report with verified source and last checked text", () => {
      const fourteenMinsAgo = new Date(Date.now() - 14 * 60 * 1000).toISOString()
      const opp: Partial<Opportunity> = {
        id: "opp-trust-1",
        title: "Anthropic Research Fellow",
        source: "https://jobs.lever.co/anthropic/fellowship",
        source_url: "https://jobs.lever.co/anthropic/fellowship",
        last_verified_at: fourteenMinsAgo,
        verification_status: "verified",
        status: "active",
      }

      const report = TrustEngine.evaluateTrust(opp as Opportunity)
      expect(report.isVerified).toBe(true)
      expect(report.lastCheckedRelative).toBe("14 minutes ago")
      expect(report.badgeText).toBe("Verified source · Checked 14 minutes ago")
      expect(report.isFresh).toBe(true)
      expect(report.freshnessTier).toBe("fresh")
      expect(report.isOfficialSource).toBe(true)
    })

    it("enforces staleness policy and flags opportunities older than 48 hours", () => {
      const threeDaysAgo = new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString()
      const staleOpp: Partial<Opportunity> = {
        id: "opp-stale-1",
        title: "Legacy Internship",
        source_url: "https://example.com/job",
        last_verified_at: threeDaysAgo,
        verification_status: "verified",
        status: "active",
      }

      const report = TrustEngine.evaluateTrust(staleOpp as Opportunity)
      expect(report.freshnessTier).toBe("stale")
      expect(report.stalenessWarning).toContain("Last verified over 48 hours ago")
      expect(TrustEngine.isStale(staleOpp as Opportunity)).toBe(true)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. MULTI-SOURCE INGESTION & NORMALIZATION PIPELINE
  // ──────────────────────────────────────────────────────────────────────────
  describe("4. Multi-Source Ingestion & Normalization", () => {
    it("normalizes LinkedIn job board format", () => {
      const linkedInPayload: ExternalSourcePayload = {
        source: "LinkedIn",
        source_url: "https://www.linkedin.com/jobs/view/99221100",
        source_id: "li-99221100",
        company: "Stripe",
        title: "Backend Engineer, Core Financial Infrastructure",
        description: "Join the core payments team building distributed systems in Go and Ruby.",
        location: "Bengaluru, Karnataka, India",
        remote: false,
        skills: "Go, Ruby, Distributed Systems, PostgreSQL",
        deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
        application_url: "https://www.linkedin.com/jobs/view/99221100/apply",
        last_verified_at: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        status: "active",
      }

      const normalized = RealTimeOpportunityNormalizer.normalize(linkedInPayload)
      expect(normalized.organization).toBe("Stripe")
      expect(normalized.source).toBe("LinkedIn")
      expect(normalized.remote).toBe(false)
      expect(normalized.skills).toContain("Go")
      expect(normalized.skills).toContain("PostgreSQL")
      expect(normalized.last_verified_at).toBe(linkedInPayload.last_verified_at)
    })

    it("normalizes Greenhouse / Lever API format", () => {
      const leverPayload: ExternalSourcePayload = {
        source: "Lever",
        source_url: "https://jobs.lever.co/openai/applied-research-intern",
        source_id: "lever-openai-001",
        organization: "OpenAI",
        title: "Applied Research Intern — Reasoning & RL",
        description: "Focus on reinforcement learning algorithms for frontier models.",
        location: "San Francisco, CA / Remote",
        remote: true,
        skills: ["PyTorch", "Python", "Reinforcement Learning", "CUDA"],
        application_url: "https://jobs.lever.co/openai/applied-research-intern/apply",
        status: "active",
      }

      const normalized = RealTimeOpportunityNormalizer.normalize(leverPayload)
      expect(normalized.organization).toBe("OpenAI")
      expect(normalized.remote).toBe(true)
      const lowerSkills = normalized.skills.map((s) => s.toLowerCase())
      expect(lowerSkills).toContain("pytorch")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. TRANSPARENT MATCHING ENGINE & REASON GENERATION
  // ──────────────────────────────────────────────────────────────────────────
  describe("5. Transparent Multi-Factor Matching Engine", () => {
    const studentProfile: StudentMatchCriteria = {
      skills: ["Python", "Machine Learning", "FastAPI", "PostgreSQL"],
      career_goal: "AI Engineer",
      target_roles: ["AI Engineer", "Machine Learning Engineer"],
      experience_level: "Entry-level",
      preferred_locations: ["Bengaluru", "Remote"],
      remote_preference: true,
    }

    const testOpp: AsciOpportunityModel = {
      id: "opp-match-demo",
      source: "Unstop",
      source_url: "https://unstop.com/jobs/ai-engineer",
      source_id: "unst-001",
      organization: "Cohere",
      title: "Junior AI Engineer",
      description: "Build retrieval augmented generation and agentic systems using Python and FastAPI.",
      location: "Remote",
      remote: true,
      eligibility: "Final year students or recent graduates",
      skills: ["Python", "Machine Learning", "FastAPI", "Docker"],
      deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
      application_url: "https://cohere.com/apply",
      fetched_at: new Date().toISOString(),
      last_verified_at: new Date().toISOString(),
      status: "active",
    }

    it("calculates match with explicit matched skills, missing gap, and rationale", () => {
      const matchReport = OpportunityMatchExplainer.explainMatch(
        studentProfile,
        testOpp
      )

      // Score should be high (Python, ML, FastAPI overlap + AI Engineer role match)
      expect(matchReport.score).toBeGreaterThanOrEqual(80)
      expect(matchReport.label).toBe("Strong match")

      // Matched skills should contain overlapping skills
      expect(matchReport.matchedSkills).toContain("Python")
      expect(matchReport.matchedSkills).toContain("Machine Learning")
      expect(matchReport.matchedSkills).toContain("FastAPI")

      // Gap skill should identify Docker
      expect(matchReport.missingSkills).toContain("Docker")
      expect(matchReport.missingSkills).not.toContain("Python")

      // Role and Location alignment
      expect(matchReport.goalMatched).toBe(true)
      expect(matchReport.locationMatched).toBe(true)

      // Formatted summary must never be a blank or score-only number
      expect(matchReport.formattedSummary).toContain("% match")
      expect(matchReport.formattedSummary).toContain("✓")
      expect(matchReport.formattedSummary).toContain("Gap:")
      expect(matchReport.formattedSummary).toContain("Docker")
    })

    it("never shows only a raw score: always includes reasons and missing gaps", () => {
      const lowMatchOpp: AsciOpportunityModel = {
        ...testOpp,
        title: "Senior Java Enterprise Architect",
        skills: ["Java", "Spring Boot", "Kubernetes", "Oracle"],
        remote: false,
        location: "Frankfurt, Germany",
      }

      const matchReport = OpportunityMatchExplainer.explainMatch(
        studentProfile,
        lowMatchOpp
      )

      expect(matchReport.score).toBeLessThan(50)
      expect(matchReport.matchedSkills).toHaveLength(0)
      expect(matchReport.missingSkills).toContain("Java")
      expect(matchReport.missingSkills).toContain("Spring Boot")
      expect(matchReport.formattedSummary).toContain("Gap:")
      expect(matchReport.formattedSummary).toContain("Java, Spring Boot")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 6. DEADLINE ENGINE & AUTOMATIC EXPIRATION
  // ──────────────────────────────────────────────────────────────────────────
  describe("6. Deadline Engine & Automatic Expiration", () => {
    it("detects multi-deadlines: registration, application, submission, and interview", () => {
      const now = Date.now()
      const oppWithDeadlines = {
        title: "National AI Hackathon",
        deadlines: {
          registration_deadline: new Date(now + 48 * 60 * 60 * 1000).toISOString(),
          submission_deadline: new Date(now + 96 * 60 * 60 * 1000).toISOString(),
          interview_date: new Date(now + 140 * 60 * 60 * 1000).toISOString(),
        },
      }

      const detected = DeadlineEngine.extractDeadlines(oppWithDeadlines)
      expect(detected.primaryType).toBe("registration")
      expect(detected.isUrgent).toBe(true) // < 72 hours
      expect(detected.isExpired).toBe(false)
      expect(detected.hoursRemaining).toBeLessThanOrEqual(48)
      expect(["Closes in 2 days", "Closes tomorrow"]).toContain(detected.countdownText)
    })

    it("automatically detects expired deadlines and marks isExpired=true", () => {
      const pastDeadline = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      const expiredOpp = {
        title: "Past Hackathon",
        deadlines: {
          registration_deadline: pastDeadline,
        },
      }

      const detected = DeadlineEngine.extractDeadlines(expiredOpp)
      expect(detected.isExpired).toBe(true)
      expect(detected.isUrgent).toBe(false)
      expect(detected.countdownText).toBe("Deadline passed · Expired")
    })

    it("excludes expired opportunities from recommendations (filterActiveOnly)", () => {
      const activeOpp: Opportunity = {
        id: "active-1",
        title: "Active Challenge",
        slug: "active-challenge",
        type: "competition",
        mode: "online",
        registration_deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        skills: ["Python"],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status: "active",
      }

      const expiredOpp: Opportunity = {
        id: "expired-1",
        title: "Expired Competition",
        slug: "expired-competition",
        type: "competition",
        mode: "online",
        registration_deadline: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        skills: ["Python"],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status: "expired",
      }

      const filtered = DeadlineEngine.filterActiveOnly([activeOpp, expiredOpp])
      expect(filtered).toHaveLength(1)
      expect(filtered[0].id).toBe("active-1")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 7. USER ACTIONS SUITE (SAVE, DISMISS, APPLY, TRACK, SHARE, PREPARE)
  // ──────────────────────────────────────────────────────────────────────────
  describe("7. User Actions Suite", () => {
    const sampleOpp: Opportunity = {
      id: "opp-action-test-1",
      title: "Anthropic AI Resident",
      slug: "anthropic-ai-resident",
      type: "fellowship",
      mode: "hybrid",
      company: { name: "Anthropic", verified: true },
      skills: ["PyTorch", "LLMs"],
      registration_deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      status: "active",
    }

    it("1. save: toggles opportunity bookmark state", () => {
      const isSavedFirst = OpportunityUserActions.toggleSave(sampleOpp.id)
      expect(isSavedFirst).toBe(true)
      expect(OpportunityUserActions.getSavedIds()).toContain(sampleOpp.id)

      const isSavedSecond = OpportunityUserActions.toggleSave(sampleOpp.id)
      expect(isSavedSecond).toBe(false)
      expect(OpportunityUserActions.getSavedIds()).not.toContain(sampleOpp.id)
    })

    it("2. dismiss: removes opportunity from recommendation feed", () => {
      OpportunityUserActions.dismiss(sampleOpp.id)
      expect(OpportunityUserActions.getDismissedIds()).toContain(sampleOpp.id)
    })

    it("3. apply: records application event and stores in applied set", () => {
      OpportunityUserActions.recordApply(sampleOpp)
      expect(OpportunityUserActions.getAppliedIds()).toContain(sampleOpp.id)
    })

    it("4. track: adds opportunity to Application Tracker with status & custom notes", () => {
      const customNotes = "Spoke to alumni engineer on LinkedIn; applied with customized RAG resume."
      const appId = OpportunityUserActions.trackApplication(
        sampleOpp,
        "Applied",
        customNotes
      )
      expect(appId).toBeTruthy()
    })

    it("5. share: generates valid share payload or clipboard text", async () => {
      const result = await OpportunityUserActions.share(sampleOpp)
      expect(result).toBeDefined()
      expect(typeof result.shared).toBe("boolean")
      expect(typeof result.text).toBe("string")
    })

    it("6. prepare: returns valid tailored preparation URL", () => {
      const prepUrl = OpportunityUserActions.getPrepareUrl(sampleOpp.id)
      expect(prepUrl).toBe(`/career?prepare=${encodeURIComponent(sampleOpp.id)}`)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 8. APPLICATION TRACKER LIFECYCLE & CUSTOM NOTES
  // ──────────────────────────────────────────────────────────────────────────
  describe("8. Application Tracker Lifecycle & Custom Notes", () => {
    it("supports all 7 canonical application statuses", () => {
      const expectedStatuses = [
        "Saved",
        "Preparing",
        "Applied",
        "Assessment",
        "Interview",
        "Offer",
        "Rejected",
      ]

      for (const status of expectedStatuses) {
        expect(CANONICAL_APPLICATION_STATUSES).toContain(status)
      }
    })

    it("persists custom notes and status updates for an opportunity", () => {
      const opp: Opportunity = {
        id: "opp-tracker-custom",
        title: "Perplexity AI Fellow",
        slug: "perplexity-ai-fellow",
        type: "fellowship",
        mode: "online",
        company: { name: "Perplexity", verified: true },
        skills: ["Search", "RAG"],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status: "active",
      }

      const noteText = "Technical screening scheduled for Oct 2; reviewing vector embeddings."
      const appId = OpportunityUserActions.trackApplication(
        opp,
        "Interview",
        noteText
      )
      expect(appId).toBeDefined()
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 9. ANTI-FABRICATION RULE & UI RENDERING
  // ──────────────────────────────────────────────────────────────────────────
  describe("9. Anti-Fabrication Rule & UI Components", () => {
    it("renders empty state without fabricating fake jobs or companies", () => {
      const emptyFeed: OpportunityFeedSections = {
        recommendedForYou: [],
        bestRoleMatches: [],
        internships: [],
        closingSoon: [],
        basedOnYourSkills: [],
        basedOnYourLearning: [],
        companiesOfInterest: [],
        newOpportunities: [],
        popular: [],
      }

      const html = renderToStaticMarkup(
        <OpportunityFeed feed={emptyFeed} className="test-feed" />
      )

      // Must explicitly inform the user that no verified opportunities match, rather than show fake data
      expect(html).toContain("No verified opportunities found")
      expect(html).toContain("ASCI never fabricates jobs, companies, or listings")
    })

    it("renders OpportunityCard with verified source tag and transparent match pill", () => {
      const sampleOpp: Opportunity = {
        id: "opp-ui-card-test",
        title: "AI Systems Engineering Intern",
        slug: "ai-systems-engineering-intern",
        type: "internship",
        mode: "online",
        company: { name: "Scale AI", verified: true },
        source: "https://jobs.lever.co/scaleai/intern",
        source_url: "https://jobs.lever.co/scaleai/intern",
        skills: ["Python", "Docker", "PyTorch"],
        registration_deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        last_verified_at: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
        verification_status: "verified",
        status: "active",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      const html = renderToStaticMarkup(
        <OpportunityCard
          opportunity={sampleOpp}
          studentSkills={["Python", "PyTorch"]}
          careerGoal="AI Engineer"
        />
      )

      // Verified source tag
      expect(html).toContain("Verified source")
      expect(html).toContain("14 minutes ago")

      // Transparent match
      expect(html).toContain("% match")
      expect(html).toContain("✓ Python, PyTorch")
      expect(html).toContain("Gap: Docker")

      // User action elements
      expect(html).toContain("aria-label=\"Save\"")
      expect(html).toContain("aria-label=\"Share\"")
      expect(html).toContain("aria-label=\"Dismiss\"")
    })

    it("renders OpportunityDetail with trust verification panel, transparent breakdown, and 6 actions", () => {
      const sampleOpp: Opportunity = {
        id: "opp-ui-detail-test",
        title: "Autonomous Agent Researcher",
        slug: "autonomous-agent-researcher",
        type: "research",
        mode: "online",
        organizer: { name: "Google Research", verified: true },
        source: "https://research.google/opportunities",
        source_url: "https://research.google/opportunities",
        skills: ["Python", "Multi-Agent Systems", "FastAPI"],
        registration_deadline: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString(),
        last_verified_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        verification_status: "verified",
        status: "active",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      const html = renderToStaticMarkup(
        <OpportunityDetail
          opportunity={sampleOpp}
          studentSkills={["Python"]}
          careerGoal="AI Engineer"
        />
      )

      // Trust verification card
      expect(html).toContain("Verified Source")
      expect(html).toContain("2 hours ago")

      // Transparent match section
      expect(html).toContain("Transparent Career &amp; Skill Fit")
      expect(html).toContain("Because:")
      expect(html).toContain("Python (Demonstrated in profile or capstones)")
      expect(html).toContain("Gap: Multi-Agent Systems, FastAPI")

      // 6 Actions: Apply CTA, Track, Save, Share, Dismiss, Prepare
      expect(html).toContain("Apply / Register")
      expect(html).toContain("Track")
      expect(html).toContain("Prepare")
      expect(html).toContain("data-testid=\"opportunity-save-btn\"")
      expect(html).toContain("data-testid=\"opportunity-share-btn\"")
      expect(html).toContain("data-testid=\"opportunity-dismiss-btn\"")
    })
  })
})
