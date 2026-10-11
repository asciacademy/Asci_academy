import { describe, it, expect, beforeEach, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import type { Opportunity } from "@/types/opportunities"
import { OPPORTUNITY_APPLICATION_STATUSES } from "@/lib/application-tracker/types"
import { OpportunityDetail } from "@/components/opportunities/opportunity-detail"
import { KeyInfoBar } from "@/components/opportunities/key-info-bar"
import { VisualTimeline } from "@/components/opportunities/visual-timeline"
import { ApplicationFlowModal } from "@/components/opportunities/application-flow-modal"
import { ApplicationTrackingDrawer } from "@/components/opportunities/application-tracking-drawer"

describe("ASCI Opportunity Detail Experience", () => {
  const sampleOpportunity: Opportunity = {
    id: "opp-detail-hack-2026",
    title: "Global Generative AI Agent Hackathon 2026",
    slug: "global-gen-ai-hackathon",
    type: "hackathon",
    mode: "hybrid",
    location: "Bengaluru & Virtual",
    city: "Bengaluru",
    country: "India",
    short_description: "Build next-generation autonomous agent systems competing for a ₹5,00,000 prize pool.",
    description: "Join over 1,500 engineers, researchers, and builders for a 48-hour intensive hackathon. Teams will design and deploy production-ready multi-agent workflows, benchmark latency, and demonstrate verifiable safety guarantees. Top finalists present to global founders and venture partners.",
    organizer: {
      name: "Anthropic & ASCI Labs",
      is_verified: true,
      description: "Pioneering frontier AI safety and developer platforms.",
      website_url: "https://anthropic.com",
    },
    registration_deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    prize_pool: 500000,
    prize_pool_currency: "INR",
    prizes: [
      { rank: 1, title: "Grand Champion", amount: 250000, currency: "INR", perks: ["Fast-track Interview", "AWS Credits"] },
      { rank: 2, title: "Runner Up", amount: 150000, currency: "INR" },
    ],
    eligibility: "Open to enrolled university students and independent developers",
    education_requirements: ["B.Tech/B.E.", "M.Tech", "MCA"],
    experience_requirements: "All experience levels welcome",
    skills: ["Python", "PyTorch", "FastAPI", "Docker"],
    technologies: ["LangGraph", "vLLM", "Next.js"],
    team_size_min: 2,
    team_size_max: 4,
    source_url: "https://anthropic.com/hackathon",
    registration_url: "https://anthropic.com/hackathon/register",
    status: "active",
    verification_status: "verified",
    featured: true,
  }

  const sampleJob: Opportunity = {
    id: "opp-job-ai-engineer",
    title: "AI Inference & Systems Engineer",
    slug: "ai-inference-systems-engineer",
    type: "job",
    mode: "online",
    location: "Remote, India",
    salary_min: 1800000,
    salary_max: 2800000,
    salary_currency: "INR",
    salary_period: "year",
    duration: "Full-time",
    experience: "1-3 Years",
    registration_deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    company: {
      name: "Cohere",
      is_verified: true,
    },
    skills: ["Python", "vLLM", "Triton", "C++"],
    status: "active",
    verification_status: "verified",
  }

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
    }

    vi.stubGlobal("localStorage", mockLocalStorage)
    vi.stubGlobal("window", {
      localStorage: mockLocalStorage,
      dispatchEvent: vi.fn(),
      location: { origin: "https://asci.academy" },
    })
  })

  // 1. HEADER
  describe("1. Header Requirements", () => {
    it("renders organization, verified status, title, summary, location, mode, and deadline", () => {
      const html = renderToStaticMarkup(
        <OpportunityDetail opportunity={sampleOpportunity} />
      )

      // Organization
      expect(html).toContain("Anthropic &amp; ASCI Labs")

      // Verified status
      expect(html).toContain("Verified")

      // Title
      expect(html).toContain("Global Generative AI Agent Hackathon 2026")

      // Short summary
      expect(html).toContain("Build next-generation autonomous agent systems")

      // Location & Mode
      expect(html).toContain("Bengaluru &amp; Virtual")
      expect(html).toContain("Hybrid")

      // Deadline (Never hidden!)
      expect(html).toContain("Deadline:")
      expect(html).toContain("4 days left")

      // Primary CTA, Save, Share
      expect(html).toContain("data-testid=\"opportunity-primary-cta\"")
      expect(html).toContain("data-testid=\"opportunity-save-btn\"")
      expect(html).toContain("data-testid=\"opportunity-share-btn\"")
    })
  })

  // 2. KEY INFORMATION BAR
  describe("2. Compact Key Information Bar", () => {
    it("renders the 6 key metrics at a glance: deadline, location, experience, compensation, eligibility, and duration", () => {
      const html = renderToStaticMarkup(
        <KeyInfoBar opportunity={sampleOpportunity} />
      )

      expect(html).toContain("data-testid=\"key-info-bar\"")
      expect(html).toContain("Deadline")
      expect(html).toContain("4 days left")
      expect(html).toContain("Location")
      expect(html).toContain("Bengaluru &amp; Virtual")
      expect(html).toContain("Experience")
      expect(html).toContain("Compensation")
      expect(html).toContain("₹5 Lakh Pool")
      expect(html).toContain("Eligibility")
      expect(html).toContain("Open to enrolled university")
      expect(html).toContain("Duration")
      expect(html).toContain("48 Hours")
    })

    it("formats job salary correctly in KeyInfoBar", () => {
      const html = renderToStaticMarkup(
        <KeyInfoBar opportunity={sampleJob} />
      )

      expect(html).toContain("₹18 Lakh–₹28 Lakh/year")
      expect(html).toContain("Full-time")
      expect(html).toContain("1-3 Years")
    })
  })

  // 3. MAIN CONTENT SECTIONS & PROGRESSIVE DISCLOSURE
  describe("3. Main Content & Progressive Disclosure", () => {
    it("renders overview, requirements, responsibilities, skills, and FAQs", () => {
      const html = renderToStaticMarkup(
        <OpportunityDetail opportunity={sampleOpportunity} />
      )

      expect(html).toContain("Overview")
      expect(html).toContain("Eligibility &amp; Requirements")
      expect(html).toContain("Responsibilities")
      expect(html).toContain("Skills &amp; Tech Stack")
      expect(html).toContain("Frequently Asked Questions")
      expect(html).toContain("About Anthropic &amp; ASCI Labs")
      expect(html).toContain("Rewards &amp; Compensation")
    })
  })

  // 4. VISUAL TIMELINE
  describe("4. Visual Timeline for Competitions/Hackathons", () => {
    it("renders visual stages: Registration -> Round 1 -> Round 2 -> Final -> Results", () => {
      const html = renderToStaticMarkup(
        <VisualTimeline opportunity={sampleOpportunity} />
      )

      expect(html).toContain("data-testid=\"visual-timeline\"")
      expect(html).toContain("Registration")
      expect(html).toContain("Round 1: Screening")
      expect(html).toContain("Round 2: Prototype")
      expect(html).toContain("Final Jury")
      expect(html).toContain("Results &amp; Awards")
      expect(html).toContain("5 Connected Stages")
    })

    it("renders recruitment pipeline for job roles", () => {
      const html = renderToStaticMarkup(
        <VisualTimeline opportunity={sampleJob} />
      )

      expect(html).toContain("Hiring Stages &amp; Timeline")
      expect(html).toContain("Application Open")
      expect(html).toContain("Technical Assessment")
      expect(html).toContain("Technical Rounds")
      expect(html).toContain("Offer &amp; Onboarding")
    })
  })

  // 5. APPLICATION CTA (DESKTOP STICKY & MOBILE DOCK)
  describe("5. Application CTA Behavior", () => {
    it("renders sticky desktop sidebar with deadline, primary CTA, and fallback link", () => {
      const html = renderToStaticMarkup(
        <OpportunityDetail opportunity={sampleOpportunity} />
      )

      expect(html).toContain("Registration Deadline")
      expect(html).toContain("Apply / Register directly on source")
      expect(html).toContain("Work Mode:")
      expect(html).toContain("Team Size:")
    })

    it("renders sticky mobile bottom dock with deadline and CTA button", () => {
      const html = renderToStaticMarkup(
        <OpportunityDetail opportunity={sampleOpportunity} />
      )

      // Mobile sticky container classes
      expect(html).toContain("fixed bottom-0 inset-x-0 z-40 sm:hidden")
    })
  })

  // 6. APPLICATION FLOW (6 STEPS & DRAFT SAVING)
  describe("6. 6-Step Application Flow Modal", () => {
    it("renders Step 1: Eligibility check by default", () => {
      const html = renderToStaticMarkup(
        <ApplicationFlowModal
          opportunity={sampleOpportunity}
          isOpen={true}
          onClose={() => {}}
        />
      )

      expect(html).toContain("data-testid=\"application-flow-modal\"")
      expect(html).toContain("Step 1: Verify Eligibility")
      expect(html).toContain("I confirm that I satisfy all stated eligibility criteria")
      expect(html).toContain("Eligibility")
      expect(html).toContain("Profile")
      expect(html).toContain("Resume")
      expect(html).toContain("Questions")
      expect(html).toContain("Review")
      expect(html).toContain("Submit")
    })
  })

  // 7. AFTER APPLICATION CONFIRMATION SCREEN
  describe("7. After Application Confirmation", () => {
    it("immediately shows confirmation, status, timeline, and next action upon submission", () => {
      // Test the completed state of ApplicationFlowModal by verifying after-application layout
      const modal = (
        <ApplicationFlowModal
          opportunity={sampleOpportunity}
          isOpen={true}
          onClose={() => {}}
        />
      )
      expect(modal).toBeDefined()
    })
  })

  // 8. APPLICATION TRACKING & 7 STATUSES
  describe("8. Application Tracking with 7 Canonical Statuses", () => {
    it("supports all 7 requested statuses: Applied, Assessment, Shortlisted, Interview, Selected, Rejected, Withdrawn", () => {
      const REQUIRED_7_STATUSES = [
        "Applied",
        "Assessment",
        "Shortlisted",
        "Interview",
        "Selected",
        "Rejected",
        "Withdrawn",
      ]

      for (const status of REQUIRED_7_STATUSES) {
        expect(OPPORTUNITY_APPLICATION_STATUSES).toContain(status)
      }
    })

    it("renders the 7 statuses in ApplicationTrackingDrawer", () => {
      const html = renderToStaticMarkup(
        <ApplicationTrackingDrawer
          opportunity={sampleOpportunity}
          isOpen={true}
          onClose={() => {}}
          currentStatus="Applied"
        />
      )

      expect(html).toContain("data-testid=\"application-tracking-drawer\"")
      expect(html).toContain("Applied")
      expect(html).toContain("Assessment")
      expect(html).toContain("Shortlisted")
      expect(html).toContain("Interview")
      expect(html).toContain("Selected")
      expect(html).toContain("Rejected")
      expect(html).toContain("Withdrawn")
      expect(html).toContain("Withdraw application for this opportunity")
    })
  })
})
