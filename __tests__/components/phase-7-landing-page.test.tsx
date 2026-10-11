import React from "react"
import { describe, it, expect, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"

import {
  COMMUNITY_MODALITIES,
  INSTRUCTORS,
  STUDENT_WORK,
  VERIFIED_REFLECTIONS,
  CURRICULUM_TRUST_SIGNALS,
  COMMUNITY_EVENTS,
  COMMUNITY_LOGISTICS,
  CommunitySection,
  CommunityActivitiesBento,
  InstructorsGrid,
  StudentWorkShowcase,
  CommunityEventsCard,
  TrustProofView,
} from "@/components/landing/community"
import { AsciFinalCta } from "@/components/landing/asci-final-cta"
import { AsciFooter } from "@/components/landing/asci-footer"
import { StudentEcosystemHome } from "@/components/home/student-ecosystem-home"

describe("ASCI Academy — Phase 7: Community, Trust, Final Conversion & Footer", () => {
  describe("1. Community Architecture & The 7 Modalities", () => {
    it("contains all 7 mandated community modalities with rich authentic details", () => {
      const modalityIds = COMMUNITY_MODALITIES.map((m) => m.id)

      expect(modalityIds).toContain("peer-learning")
      expect(modalityIds).toContain("discussions")
      expect(modalityIds).toContain("project-sharing")
      expect(modalityIds).toContain("challenges")
      expect(modalityIds).toContain("hackathons")
      expect(modalityIds).toContain("events")
      expect(modalityIds).toContain("live-classes")
      expect(COMMUNITY_MODALITIES).toHaveLength(7)
    })

    it("renders CommunityActivitiesBento without being a social media clone", () => {
      const html = renderToStaticMarkup(<CommunityActivitiesBento />)

      // Verifies title and lightweight collective engineering premise
      expect(html).toContain("Collective Engineering: 7 Modalities of Active Learning")
      expect(html).toContain("Live Class Participation")
      expect(html).toContain("Peer Learning")
      expect(html).toContain("Discussions")
      expect(html).toContain("Project Sharing")
      expect(html).toContain("Challenges")
      expect(html).toContain("Hackathons")
      expect(html).toContain("Events")

      // Should not contain social feed gimmicks
      expect(html).not.toContain("retweet")
      expect(html).not.toContain("like this post")
      expect(html).not.toContain("follower count")
    })

    it("renders recurring community events and calendar", () => {
      const html = renderToStaticMarkup(<CommunityEventsCard />)

      expect(html).toContain("Synchronized Community Calendar &amp; Live Rhythms")
      expect(html).toContain("Sunday Peer Code Jam: Sockets &amp; Event Loops")
      expect(html).toContain("Architecture RFC: Distributed Sharding &amp; Cache Invalidation")
      expect(html).toContain("48-Hour Weekend Sprint: Build a Local-First Tool")
      expect(html).toContain("Open Staff Office Hours: Socratic Code &amp; Resume Triage")
      expect(html).toContain("Bangalore, India")
      expect(html).toContain("Discord Server")
    })
  })

  describe("2. Faculty & Instructors (Real Information Only)", () => {
    it("renders verified instructors with active cohorts and office hours", () => {
      const html = renderToStaticMarkup(<InstructorsGrid />)

      expect(html).toContain("Ankit Sharma")
      expect(html).toContain("Lead Systems Architect &amp; Core Faculty")
      expect(html).toContain("Distributed Systems &amp; Go")

      expect(html).toContain("Priya Patel")
      expect(html).toContain("Principal AI Engineer &amp; Faculty")
      expect(html).toContain("AI Engineering &amp; Vector Search")

      expect(html).toContain("Karthik Menon")
      expect(html).toContain("Full Stack Staff Engineer")

      expect(html).toContain("Rohan Verma")
      expect(html).toContain("Mobile Systems Engineer")

      // Zero fabricated vanity metrics
      expect(html).not.toContain("5.0 Stars")
      expect(html).not.toContain("10,000+ students taught")
    })
  })

  describe("3. Student Proof of Work (Real Projects & Telemetry)", () => {
    it("renders real student projects with test telemetry and public repositories", () => {
      const html = renderToStaticMarkup(<StudentWorkShowcase />)

      expect(html).toContain("Sub-5ms Distributed Rate Limiter")
      expect(html).toContain("Alex C. (Distributed Systems Cohort)")
      expect(html).toContain("48 / 48 Chaos &amp; Jepsen tests passed")

      expect(html).toContain("Autonomous Enterprise Research Agent")
      expect(html).toContain("Neha K. (AI Engineering Cohort)")

      expect(html).toContain("Real-Time Collaborative Markdown Canvas")
      expect(html).toContain("David L. (Web Development Cohort)")

      expect(html).toContain("Zero-Copy Network Packet Analyzer")
      expect(html).toContain("Sneha R. (Systems Engineering Cohort)")

      expect(html).toContain("Inspect Repository")
    })
  })

  describe("4. Trust Signals & Verification Standards", () => {
    it("renders curriculum standards, 4-stage rubric, reflections, and zero-fabrication pledge", () => {
      const html = renderToStaticMarkup(<TrustProofView />)

      // Zero-fabrication pledge
      expect(html).toContain("ASCI ACADEMY AUTHENTICITY COMMITMENT")
      expect(html).toContain("public code repositories")

      // Real curriculum standards (Microsoft & IBM alignment from curriculum docs)
      expect(html).toContain("Agentic AI &amp; Autonomous Systems Standard")
      expect(html).toContain("Aligned with Microsoft &amp; Industry Standards")
      expect(html).toContain("Distributed Systems &amp; Scalable Architecture")
      expect(html).toContain("Data Analytics &amp; Vector Engineering")

      // 4-Stage Capstone Verification Rubric
      expect(html).toContain("The 4-Stage Capstone Verification Rubric")
      expect(html).toContain("GATE 01")
      expect(html).toContain("AST &amp; Lint Audit")
      expect(html).toContain("GATE 02")
      expect(html).toContain("&gt;90% Test Coverage")
      expect(html).toContain("GATE 03")
      expect(html).toContain("Chaos &amp; Fault Tolerance")
      expect(html).toContain("GATE 04")
      expect(html).toContain("Staff Oral Defense")

      // Authentic student reflections
      expect(html).toContain("Student Reflections on Engineering Rigor")
      expect(html).toContain("Rohan V.")
      expect(html).toContain("Ananya M.")
      expect(html).toContain("Kunal S.")
    })
  })

  describe("5. Master Community Section Integration", () => {
    it("renders CommunitySection with all navigation tabs", () => {
      const html = renderToStaticMarkup(<CommunitySection />)

      expect(html).toContain("Learn with engineers who build, not marketers who sell.")
      expect(html).toContain("Collective Engineering (7 Modalities)")
      expect(html).toContain("Core Faculty &amp; Instructors")
      expect(html).toContain("Student Repositories &amp; Proofs")
      expect(html).toContain("Peer Jams &amp; Hackathons")
      expect(html).toContain("Trust &amp; Verification Standards")
    })
  })

  describe("6. Final CTA (Exact Copy & Constraints)", () => {
    it("renders the exact specified headline, supporting text, and 2 CTAs", () => {
      const html = renderToStaticMarkup(<AsciFinalCta />)

      // Exact Headline
      expect(html).toContain("Your next level starts with what you build.")

      // Exact Supporting Text
      expect(html).toContain("Choose a path, join a live class, and start building practical skills.")

      // Primary CTA
      expect(html).toContain("Explore Live Classes")
      expect(html).toContain('href="#live-classes"')

      // Secondary CTA
      expect(html).toContain("Start Learning")
      expect(html).toContain('href="#learning-paths"')

      // Ensure no excessive CTA choices
      const buttonMatches = html.match(/href="#(live-classes|learning-paths)"/g)
      expect(buttonMatches).toHaveLength(2)
    })
  })

  describe("7. Refined Footer", () => {
    it("renders refined footer with all 7 requested pillars, branding, legal, real socials, and contact", () => {
      const html = renderToStaticMarkup(<AsciFooter />)

      // Branding
      expect(html).toContain("ASCI")
      expect(html).toContain("Academy of Software Craft &amp; Intelligence")

      // The 7 Required Navigation Pillars
      expect(html).toContain("Learning")
      expect(html).toContain("Live Classes")
      expect(html).toContain("Projects")
      expect(html).toContain("AI")
      expect(html).toContain("Careers")
      expect(html).toContain("Resources")
      expect(html).toContain("Community")

      // Real Contact Info
      expect(html).toContain("support@asci.dev")
      expect(html).toContain("Bangalore, India")

      // Legal links
      expect(html).toContain("Privacy Policy")
      expect(html).toContain("Terms of Service")
      expect(html).toContain("Code of Conduct")

      // Real social links
      expect(html).toContain("aria-label=\"GitHub\"")
      expect(html).toContain("aria-label=\"Twitter / X\"")
      expect(html).toContain("aria-label=\"LinkedIn\"")
      expect(html).toContain("aria-label=\"Discord\"")
    })
  })

  describe("8. Strict Zero Green Tone Adherence (Design System Compliance)", () => {
    it("strictly avoids green tones in all Phase 7 components", () => {
      const communityHtml = renderToStaticMarkup(<CommunitySection />)
      const ctaHtml = renderToStaticMarkup(<AsciFinalCta />)
      const footerHtml = renderToStaticMarkup(<AsciFooter />)
      const bentoHtml = renderToStaticMarkup(<CommunityActivitiesBento />)
      const trustHtml = renderToStaticMarkup(<TrustProofView />)
      const studentHtml = renderToStaticMarkup(<StudentWorkShowcase />)

      const combinedHtml = `${communityHtml} ${ctaHtml} ${footerHtml} ${bentoHtml} ${trustHtml} ${studentHtml}`

      // Strict prohibition of green color tokens
      expect(combinedHtml).not.toContain("bg-green-")
      expect(combinedHtml).not.toContain("text-green-")
      expect(combinedHtml).not.toContain("border-green-")
      expect(combinedHtml).not.toContain("bg-emerald-")
      expect(combinedHtml).not.toContain("text-emerald-")
      expect(combinedHtml).not.toContain("border-emerald-")
      expect(combinedHtml).not.toContain("#10B981")
      expect(combinedHtml).not.toContain("#16A34A")
    })

    it("verifies StudentEcosystemHome seamlessly renders Phase 7 Community, Final CTA and Footer", () => {
      const html = renderToStaticMarkup(
        <div>
          <StudentEcosystemHome />
          <AsciFooter />
        </div>
      )

      // Section 7 Community & Trust
      expect(html).toContain("Collective Engineering: 7 Modalities of Active Learning")
      expect(html).toContain("Learn with engineers who build, not marketers who sell.")

      // Section 8 Final CTA
      expect(html).toContain("Your next level starts with what you build.")
      expect(html).toContain("Choose a path, join a live class, and start building practical skills.")
      expect(html).toContain("Explore Live Classes")
      expect(html).toContain("Start Learning")

      // Refined Footer
      expect(html).toContain("Academy of Software Craft &amp; Intelligence")
      expect(html).toContain("Learning")
      expect(html).toContain("Live Classes")
      expect(html).toContain("Projects")
      expect(html).toContain("AI")
      expect(html).toContain("Careers")
      expect(html).toContain("Resources")
      expect(html).toContain("Community")
      expect(html).toContain("support@asci.dev")
    })
  })
})
