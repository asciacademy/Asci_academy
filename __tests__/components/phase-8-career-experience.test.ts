import { describe, it, expect, beforeEach, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import {
  CareerCommandCenter,
  PIPELINE_STAGES,
  SEED_CAREER_APPLICATIONS,
} from "@/components/career/career-command-center"
import { OpportunityPrepModal } from "@/components/career/opportunity-prep-modal"
import type { Opportunity } from "@/types/opportunities"

describe("ASCI ACADEMY — PHASE 8: Career Command Center", () => {
  beforeEach(() => {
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
      length: 0,
      key: (i: number) => null,
    }

    if (typeof (globalThis as any).localStorage === "undefined") {
      ;(globalThis as any).localStorage = mockLocalStorage
    } else {
      Object.assign((globalThis as any).localStorage, mockLocalStorage)
    }

    if (typeof (globalThis as any).window === "undefined") {
      ;(globalThis as any).window = {
        localStorage: mockLocalStorage,
        open: vi.fn(),
      }
    } else {
      Object.defineProperty((globalThis as any).window, "localStorage", {
        value: mockLocalStorage,
        writable: true,
      })
      ;(globalThis as any).window.open = vi.fn()
    }
  })

  // =========================================================================
  // 1. HEADER
  // =========================================================================
  describe("1. Header Section", () => {
    it("renders Career title, AI Engineer target role, and readiness quote", () => {
      const html = renderToStaticMarkup(
        React.createElement(CareerCommandCenter, { targetRole: "AI Engineer" })
      )

      // Title
      expect(html).toContain("Career")
      // Target Role
      expect(html).toContain("AI Engineer")
      // Subtitle / quote
      expect(html).toContain("Your current career readiness")
      // Evidence-calibrated description
      expect(html).toContain("Evidence-calibrated command center")
    })
  })

  // =========================================================================
  // 2. READINESS (4 AREAS, NO FAKE PRECISION)
  // =========================================================================
  describe("2. Readiness 4 Areas & Anti-Fake-Precision Guardrail", () => {
    it("evaluates Skills, Projects, Resume, and Interview using calibrated qualitative proof instead of fake precision decimals", () => {
      const html = renderToStaticMarkup(
        React.createElement(CareerCommandCenter, { targetRole: "AI Engineer" })
      )

      // Area 1: Skills
      expect(html).toContain("Skills")
      expect(html).toContain("High Readiness")
      expect(html).toContain("8 / 10 Verified")

      // Area 2: Projects
      expect(html).toContain("Projects")
      expect(html).toContain("Demonstrated Evidence")
      expect(html).toContain("2 of 3 Deployed")

      // Area 3: Resume
      expect(html).toContain("Resume")
      expect(html).toContain("ATS Aligned")
      expect(html).toContain("Verified Match")

      // Area 4: Interview
      expect(html).toContain("Interview")
      expect(html).toContain("Practice Recommended")
      expect(html).toContain("1 Screen Active")

      // Strict Anti-Fake Precision verification
      expect(html).toContain("Zero Fake Precision")
      expect(html).not.toMatch(/\b(7[0-9]\.[0-9]%|8[0-9]\.[0-9]%|9[0-9]\.[0-9]%)\b/)
    })
  })

  // =========================================================================
  // 3. APPLICATIONS PIPELINE (6 CANONICAL STAGES)
  // =========================================================================
  describe("3. Applications Pipeline", () => {
    it("displays pipeline across all six canonical stages: Saved, Preparing, Applied, Assessment, Interview, Offer", () => {
      const html = renderToStaticMarkup(React.createElement(CareerCommandCenter))

      expect(PIPELINE_STAGES).toEqual([
        "Saved",
        "Preparing",
        "Applied",
        "Assessment",
        "Interview",
        "Offer",
      ])

      // Verify each stage rendered in pipeline stepper / filter
      expect(html).toContain("Saved")
      expect(html).toContain("Preparing")
      expect(html).toContain("Applied")
      expect(html).toContain("Assessment")
      expect(html).toContain("Interview")
      expect(html).toContain("Offer")

      // Seed data contains active applications across stages
      expect(SEED_CAREER_APPLICATIONS.some((a) => a.stage === "Interview")).toBe(true)
      expect(SEED_CAREER_APPLICATIONS.some((a) => a.stage === "Assessment")).toBe(true)
      expect(SEED_CAREER_APPLICATIONS.some((a) => a.stage === "Preparing")).toBe(true)
      expect(SEED_CAREER_APPLICATIONS.some((a) => a.stage === "Applied")).toBe(true)
      expect(SEED_CAREER_APPLICATIONS.some((a) => a.stage === "Saved")).toBe(true)
    })
  })

  // =========================================================================
  // 4. DEADLINES (PRIORITIZING ACTIVE APPLICATIONS)
  // =========================================================================
  describe("4. Deadlines Prioritization", () => {
    it("prioritizes active applications (Interview, Assessment, Applied, Preparing) over saved bookmarks", () => {
      const html = renderToStaticMarkup(React.createElement(CareerCommandCenter))

      expect(html).toContain("Deadlines &amp; Next Actions")
      expect(html).toContain("Prioritizing active applications")
      expect(html).toContain("Active Priority Queue")

      // Active applications with urgent indicators appear
      expect(html).toContain("Tomorrow at 3:30 PM")
      expect(html).toContain("2 days left")
      expect(html).toContain("Acme Labs")
      expect(html).toContain("Anthropic")
    })
  })

  // =========================================================================
  // 5. RESUME SECTION
  // =========================================================================
  describe("5. Resume Section", () => {
    it("shows current resume, target role, alignment, missing evidence, and recommended improvement", () => {
      const html = renderToStaticMarkup(
        React.createElement(CareerCommandCenter, { targetRole: "AI Engineer" })
      )

      // Current resume
      expect(html).toContain("alex_rivera_ai_engineer_2026.pdf")
      // Target role
      expect(html).toContain("Target Role")
      expect(html).toContain("AI Engineer")
      // Alignment
      expect(html).toContain("Strong Alignment — Verified ATS Match")
      // Missing evidence
      expect(html).toContain("Missing Evidence:")
      expect(html).toContain("Missing production containerization &amp; Kubernetes deployment proof.")
      expect(html).toContain("No documented latency SLA under concurrent loads")
      // Recommended improvement
      expect(html).toContain("Recommended Improvement:")
      expect(html).toContain(
        "Add one deployed backend project with quantified retrieval throughput"
      )
    })
  })

  // =========================================================================
  // 6. INTERVIEW SECTION
  // =========================================================================
  describe("6. Interview Section", () => {
    it("shows upcoming interview, practice recommendation, and weak areas", () => {
      const html = renderToStaticMarkup(React.createElement(CareerCommandCenter))

      // Upcoming interview
      expect(html).toContain("Upcoming Interview")
      expect(html).toContain("Acme Labs · Systems &amp; ML Architecture Round 2")
      expect(html).toContain("Tomorrow 3:30 PM")

      // Practice recommendation
      expect(html).toContain("Practice Recommendation")
      expect(html).toContain(
        "Complete targeted system design simulation on Vector Indexing, Cache Eviction, and Streaming FastAPI responses."
      )

      // Weak areas
      expect(html).toContain("Identified Weak Areas:")
      expect(html).toContain("Distributed Vector Indexing")
      expect(html).toContain("Memory profiling for vLLM &amp; PagedAttention")
      expect(html).toContain("Asynchronous Event Queues &amp; Celery")
    })
  })

  // =========================================================================
  // 7. PROFILE STRENGTH (6 PILLARS)
  // =========================================================================
  describe("7. Profile Strength", () => {
    it("shows Skills, Projects, GitHub, Resume, Certificates, and Portfolio", () => {
      const html = renderToStaticMarkup(React.createElement(CareerCommandCenter))

      expect(html).toContain("Profile Strength")
      // 1. Skills
      expect(html).toContain('data-testid="profile-strength-skills"')
      expect(html).toContain("8 / 10 Core Verified")
      // 2. Projects
      expect(html).toContain('data-testid="profile-strength-projects"')
      expect(html).toContain("3 Capstones Shipped")
      // 3. GitHub
      expect(html).toContain('data-testid="profile-strength-github"')
      expect(html).toContain("Connected &amp; Active")
      // 4. Resume
      expect(html).toContain('data-testid="profile-strength-resume"')
      expect(html).toContain("AI Engineer V2.4")
      // 5. Certificates
      expect(html).toContain('data-testid="profile-strength-certificates"')
      expect(html).toContain("2 Credentials Verified")
      // 6. Portfolio
      expect(html).toContain('data-testid="profile-strength-portfolio"')
      expect(html).toContain("alexrivera.ai/portfolio")
    })
  })

  // =========================================================================
  // 8. CAREER RECOMMENDATIONS
  // =========================================================================
  describe("8. Career Recommendations", () => {
    it("displays the exact prompt example: 'Add one deployed backend project to strengthen your AI Engineer profile.' with [View recommendation] CTA", () => {
      const html = renderToStaticMarkup(React.createElement(CareerCommandCenter))

      // Exact prompt example
      expect(html).toContain(
        "Add one deployed backend project to strengthen your AI Engineer profile."
      )
      // View recommendation CTA button
      expect(html).toContain("View recommendation")
      expect(html).toContain('data-testid="view-recommendation-btn"')
    })
  })

  // =========================================================================
  // 9. OPPORTUNITY CONNECTION ("PREPARE FOR THIS ROLE")
  // =========================================================================
  describe("9. Opportunity Connection & Non-Automatic Apply", () => {
    it("allows 'Prepare for this role' and opens skill gap, resume alignment, project evidence, and interview preparation without auto-applying", () => {
      const html = renderToStaticMarkup(React.createElement(CareerCommandCenter))

      // Prepare for this role button
      expect(html).toContain("Prepare for this role")
      expect(html).toContain('data-testid="prepare-for-this-role-btn"')

      // Non-auto apply constraint guarantee
      expect(html).toContain("Do not automatically apply:")
      expect(html).toContain("ASCI never submits applications automatically")

      // Render OpportunityPrepModal directly and verify all 4 canonical areas
      const mockOpp: Opportunity = {
        id: "opp-prep-test-role",
        title: "AI Engineer",
        type: "job",
        mode: "hybrid",
        company: { id: "c-prep", name: "Acme Labs", is_verified: true },
        skills: ["Python", "FastAPI", "Vector DBs", "Docker"],
      }

      const modalHtml = renderToStaticMarkup(
        React.createElement(OpportunityPrepModal, {
          opportunity: mockOpp,
          isOpen: true,
          onClose: () => {},
          studentSkills: ["Python", "FastAPI"],
        })
      )

      // Verify the 4 canonical area tabs
      expect(modalHtml).toContain("skill gap")
      expect(modalHtml).toContain("resume alignment")
      expect(modalHtml).toContain("project evidence")
      expect(modalHtml).toContain("interview preparation")

      // Strict Anti-Auto Apply banner in modal
      expect(modalHtml).toContain("Explicit Student Control:")
      expect(modalHtml).toContain(
        "ASCI never automatically applies to jobs without your explicit approval"
      )
      expect(modalHtml).toContain("Review &amp; Apply on Official Source")
    })
  })
})
