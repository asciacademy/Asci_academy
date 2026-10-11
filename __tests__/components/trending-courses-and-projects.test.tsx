import React from "react"
import { describe, it, expect, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}))
import {
  TrendingCourses,
  COURSES_DATA,
} from "@/components/landing/redesign/trending-courses"
import {
  RealWorldProjects,
  REAL_WORLD_PROJECTS,
} from "@/components/landing/redesign/projects"
import { AsciLandingPage } from "@/components/landing/landing-page"

describe("ASCI Academy — Trending Courses & Real World Projects Redesign", () => {
  describe("Trending Engineering Courses Component", () => {
    it("contains 8 industry-aligned engineering courses across 4 domains", () => {
      expect(COURSES_DATA).toHaveLength(8)

      const categories = Array.from(new Set(COURSES_DATA.map((c) => c.category)))
      expect(categories).toContain("AI & ML")
      expect(categories).toContain("Systems & DSA")
      expect(categories).toContain("Full Stack")
      expect(categories).toContain("Cloud & DevOps")
    })

    it("renders the editorial header, category filters, and course cards", () => {
      const html = renderToStaticMarkup(<TrendingCourses />)

      // Section header (eyebrow pill removed for clean typography)
      expect(html).not.toContain("Curriculum Catalog")
      expect(html).toContain("Trending Engineering Courses")
      expect(html).toContain("Direct hands-on courses built and taught by engineers")
      expect(html).toContain("Explore All Courses")

      // Category filters
      expect(html).toContain("All")
      expect(html).toContain("AI &amp; ML")
      expect(html).toContain("Full Stack")
      expect(html).toContain("Systems &amp; DSA")
      expect(html).toContain("Cloud &amp; DevOps")

      // Specific course titles
      expect(html).toContain("Production AI Systems &amp; Agentic Workflows")
      expect(html).toContain("A2Z Data Structures &amp; Algorithmic Patterns")
      expect(html).toContain("Full Stack Next.js 15, React 19 &amp; TypeScript")
      expect(html).toContain("System Design for High Scale Infrastructure")
      expect(html).toContain("Cloud-Native Infrastructure with Docker &amp; Kubernetes")
      expect(html).toContain("Semantic Vector Search &amp; Embedding Models")
      expect(html).toContain("Modern Systems Programming with C++20")
      expect(html).toContain("Cross-Platform Mobile Engineering with Expo")

      // Levels and durations
      expect(html).toContain("Intermediate")
      expect(html).toContain("Beginner")
      expect(html).toContain("Advanced")
      expect(html).toContain("42 Hours")
      expect(html).toContain("60 Hours")

      // Navigation target
      expect(html).toContain('href="/courses"')
      expect(html).toContain('href="/dsa"')

      // Adheres strictly to design rules: zero green tones
      expect(html).not.toMatch(/text-emerald|text-green|bg-emerald|bg-green|border-emerald|border-green/i)
    })
  })

  describe("Real World Production Capstones Component", () => {
    it("contains 6 architectural production capstones", () => {
      expect(REAL_WORLD_PROJECTS).toHaveLength(6)

      const titles = REAL_WORLD_PROJECTS.map((p) => p.title)
      expect(titles).toContain("Distributed Key-Value Store with Raft Consensus")
      expect(titles).toContain("AI Multi-Agent Task Orchestration Engine")
      expect(titles).toContain("Full Stack Multi-Tenant Enterprise Platform")
      expect(titles).toContain("Real-Time Collaborative Canvas Engine")
      expect(titles).toContain("Hybrid Vector Search Engine from Scratch")
      expect(titles).toContain("Cloud-Native Telemetry & Observability Suite")
    })

    it("renders the editorial header, capstone cards, and skills", () => {
      const html = renderToStaticMarkup(<RealWorldProjects />)

      // Section header (eyebrow pill removed for clean typography)
      expect(html).not.toContain("Production Capstones")
      expect(html).toContain("Build Real Engineering Systems")
      expect(html).toContain("Build and deploy production-grade software that proves your engineering craftsmanship")
      expect(html).toContain("Explore All Capstones")

      // Capstone project details
      expect(html).toContain("Distributed Key-Value Store with Raft Consensus")
      expect(html).toContain("24 Hours")
      expect(html).toContain("Consensus Protocols")
      expect(html).toContain("Inspect Architecture")

      expect(html).toContain("AI Multi-Agent Task Orchestration Engine")
      expect(html).toContain("28 Hours")
      expect(html).toContain("Self-Correction")

      // Difficulties
      expect(html).toContain("Capstone")
      expect(html).toContain("Advanced")
      expect(html).toContain("Intermediate")

      // Navigation target
      expect(html).toContain('href="/projects"')

      // Adheres strictly to design rules: zero green tones
      expect(html).not.toMatch(/text-emerald|text-green|bg-emerald|bg-green|border-emerald|border-green/i)
    })
  })

  describe("Landing Page Integration", () => {
    it("renders TrendingCourses and verifies Production Capstones section is unmounted", () => {
      const pageHtml = renderToStaticMarkup(<AsciLandingPage />)

      // Trending courses should be present without decorative eyebrow pill
      expect(pageHtml).toContain("Trending Engineering Courses")
      expect(pageHtml).not.toContain("Curriculum Catalog")

      // Production Capstones section should NOT be present on landing page
      expect(pageHtml).not.toContain("Build Real Engineering Systems")
      expect(pageHtml).not.toContain("Explore All Capstones")

      // Student Telemetry / Workspace preview should NOT be present on landing page
      expect(pageHtml).not.toContain("Student Telemetry")
      expect(pageHtml).not.toContain("Your Live Engineering Workspace &amp; Progress")
      expect(pageHtml).not.toContain("Open Student Dashboard")

      // Final CTA banner should NOT be present on landing page
      expect(pageHtml).not.toContain("Start building your engineering career with ASCI Academy")
      expect(pageHtml).not.toContain("Open Access Curriculum &amp; Challenges")

      // Footer01 with ASCI data should be mounted
      expect(pageHtml).toContain("ASCI")
      expect(pageHtml).toContain("Academy of Software Craft &amp; Intelligence")
      expect(pageHtml).toContain("All systems operational")
      expect(pageHtml).toContain("All rights reserved")
    })
  })

  describe("Classic & Professional RedesignFooter Component", () => {
    it("renders authoritative brand, 5-column navigation, and cryptographic verification", async () => {
      const { RedesignFooter } = await import("@/components/landing/redesign/cta-and-footer")
      const html = renderToStaticMarkup(<RedesignFooter />)

      // Brand & Academic Designation
      expect(html).toContain("ASCI")
      expect(html).toContain("Academy")
      expect(html).toContain("Academy of Software Craft &amp; Intelligence")
      expect(html).toContain("Operational • All Systems Normal")

      // Cryptographic verification & registry
      expect(html).toContain("Verifiable SHA-256 Credentials")
      expect(html).toContain("Official Credential Verification Registry")
      expect(html).toContain('href="/verify"')

      // Technical newsletter
      expect(html).toContain("The Engineering Dispatch")
      expect(html).toContain("Subscribe")

      // 5 Classic Navigation Columns
      expect(html).toContain("Participate")
      expect(html).toContain("Competitions &amp; Challenges")
      expect(html).toContain("Hackathons &amp; Sprints")

      expect(html).toContain("Apply &amp; Careers")
      expect(html).toContain("Engineering Internships")
      expect(html).toContain("Software Engineering Jobs")

      expect(html).toContain("Curriculum")
      expect(html).toContain("Engineering Courses")
      expect(html).toContain("100 Days of Code Program")

      expect(html).toContain("Practice Arena")
      expect(html).toContain("Mock Coding Tests")
      expect(html).toContain("A2Z Coding Problems")

      expect(html).toContain("Institution")
      expect(html).toContain("For Enterprise Employers")
      expect(html).toContain("Axel AI Engineering Assistant")

      // Legal & Social Links
      expect(html).toContain("Privacy Policy")
      expect(html).toContain("Terms of Service")
      expect(html).toContain("Honor Code")
      expect(html).toContain("All rights reserved")

      // Adheres strictly to design rules: zero green tones
      expect(html).not.toMatch(/text-emerald|text-green|bg-emerald|bg-green|border-emerald|border-green/i)
    })
  })
})

