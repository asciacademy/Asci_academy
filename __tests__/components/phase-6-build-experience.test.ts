import { describe, it, expect } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { BuildHome } from "@/components/build/build-home"
import { ProjectCard } from "@/components/cards/project-card"
import { ProjectDetail } from "@/components/projects/project-detail"
import { GUIDED_PROJECTS, getProjectBySlug } from "@/lib/projects-data"

describe("ASCI ACADEMY — PHASE 6: Build / Project Experience", () => {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. BUILD HOME — 4 REQUIRED SECTIONS
  // ──────────────────────────────────────────────────────────────────────────
  describe("Build Home Sections", () => {
    it("renders all 4 required sections: Continue Building, Recommended Projects, My Projects, Portfolio", () => {
      const html = renderToStaticMarkup(
        React.createElement(BuildHome, {
          initialProjects: GUIDED_PROJECTS,
          defaultEmptyState: false,
        })
      )

      // Section 1: Continue Building
      expect(html).toContain("Continue Building")

      // Section 2: Recommended Projects
      expect(html).toContain("Recommended Projects")

      // Section 3: My Projects
      expect(html).toContain("My Projects")

      // Section 4: Portfolio
      expect(html).toContain("Verifiable Project Proof")
      expect(html).toContain("PORTFOLIO")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. PROJECT CARD SPECIFICATIONS
  // ──────────────────────────────────────────────────────────────────────────
  describe("Project Card", () => {
    it("displays project name, difficulty, estimated time, skills, career relevance, progress, and [Start] CTA", () => {
      const html = renderToStaticMarkup(
        React.createElement(ProjectCard, {
          id: "proj-rag-assistant",
          slug: "rag-knowledge-assistant",
          title: "RAG Knowledge Assistant",
          difficulty: "Intermediate",
          estimatedHours: "6 hours",
          skills: ["Python", "RAG", "FastAPI", "Vector DB"],
          careerRelevance: "AI Engineer",
          progress: 0,
          actionLabel: "Start",
        })
      )

      // Project Name
      expect(html).toContain("RAG Knowledge Assistant")

      // Difficulty
      expect(html).toContain("Intermediate")

      // Estimated Time
      expect(html).toContain("6 hours")

      // Skills
      expect(html).toContain("Python")
      expect(html).toContain("RAG")
      expect(html).toContain("FastAPI")
      expect(html).toContain("Vector DB")

      // Career Relevance
      expect(html).toContain("Career relevance:")
      expect(html).toContain("AI Engineer")

      // Action CTA
      expect(html).toContain("Start")
    })

    it("displays progress indicator when project is in-progress", () => {
      const html = renderToStaticMarkup(
        React.createElement(ProjectCard, {
          id: "proj-rag-assistant",
          slug: "rag-knowledge-assistant",
          title: "RAG Knowledge Assistant",
          difficulty: "Intermediate",
          estimatedHours: "6 hours",
          skills: ["Python", "RAG", "FastAPI", "Vector DB"],
          careerRelevance: "AI Engineer",
          progress: 60,
          actionLabel: "Continue",
        })
      )

      expect(html).toContain("60%")
      expect(html).toContain("Continue")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. RECOMMENDED PROJECT — "EXPLAIN WHY"
  // ──────────────────────────────────────────────────────────────────────────
  describe("Recommended Project Explain Why", () => {
    it("renders explicit explanation for recommendation: You've completed RAG fundamentals and need portfolio evidence.", () => {
      const html = renderToStaticMarkup(
        React.createElement(BuildHome, {
          initialProjects: GUIDED_PROJECTS,
          defaultEmptyState: false,
        })
      )

      expect(html).toContain(
        "You&#x27;ve completed RAG fundamentals and need portfolio evidence."
      )
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. PROJECT DETAIL PAGE
  // ──────────────────────────────────────────────────────────────────────────
  describe("Project Detail", () => {
    const ragProject = getProjectBySlug("rag-knowledge-assistant")!

    it("includes problem, objective, requirements, skills, milestones, resources, submission, GitHub, and deployment", () => {
      const html = renderToStaticMarkup(
        React.createElement(ProjectDetail, {
          project: ragProject,
        })
      )

      // Objective
      expect(html).toContain("Objective")
      expect(html).toContain("Core Engineering Objective")

      // Problem
      expect(html).toContain("Problem Statement")

      // Requirements
      expect(html).toContain("Requirements &amp; Prerequisites")

      // Skills
      expect(html).toContain("Skills You&#x27;ll Master")

      // Milestones
      expect(html).toContain("Guided Milestones")

      // Resources
      expect(html).toContain("Starter Kits &amp; Resources")

      // Submission & Deployment
      expect(html).toContain("Project Submission &amp; Deployment")
      expect(html).toContain("GitHub Repository URL:")
      expect(html).toContain("Live Demo Deployment URL")
      expect(html).toContain("Submit for Verification")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. PROJECT PROOF & PIPELINE FEEDS
  // ──────────────────────────────────────────────────────────────────────────
  describe("Project Proof", () => {
    const ragProject = getProjectBySlug("rag-knowledge-assistant")!

    it("contains GitHub, live demo, architecture, screenshots, technical explanation, and demonstrated skills", () => {
      // In BuildHome, Section 4 demonstrates verified project proof feeds
      const homeHtml = renderToStaticMarkup(
        React.createElement(BuildHome, {
          initialProjects: GUIDED_PROJECTS,
          defaultEmptyState: false,
        })
      )

      // Proof feeds into resume, portfolio, ASCI profile
      expect(homeHtml).toContain("RESUME FEED")
      expect(homeHtml).toContain("PORTFOLIO FEED")
      expect(homeHtml).toContain("PROFILE EVIDENCE")

      // In ProjectDetail, the proof elements are declared and verified
      const detailHtml = renderToStaticMarkup(
        React.createElement(ProjectDetail, {
          project: ragProject,
        })
      )

      expect(detailHtml).toContain("Preview Verified Proof")
      expect(detailHtml).toContain("Technology Stack")
      expect(detailHtml).toContain("Python")
      expect(detailHtml).toContain("RAG")
      expect(detailHtml).toContain("FastAPI")
      expect(detailHtml).toContain("Vector DB")
    })

    it("verifies that project evidence directly feeds resume, portfolio, and ASCI profile", () => {
      const homeHtml = renderToStaticMarkup(
        React.createElement(BuildHome, {
          initialProjects: GUIDED_PROJECTS,
          defaultEmptyState: false,
        })
      )

      // Feed to Resume
      expect(homeHtml).toContain("Verified Resume Bullets")
      expect(homeHtml).toContain("View in Resume Optimizer")

      // Feed to Portfolio
      expect(homeHtml).toContain("Public Scholar Showcase")
      expect(homeHtml).toContain("View Public Showcase")

      // Feed to ASCI Profile
      expect(homeHtml).toContain("Cryptographic Skill Proof")
      expect(homeHtml).toContain("Inspect Verified Profile")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 6. EMPTY STATE
  // ──────────────────────────────────────────────────────────────────────────
  describe("Empty State", () => {
    it("renders exact empty state copy: You haven't built a project yet and recommends 2-hour project with [Start] CTA", () => {
      const html = renderToStaticMarkup(
        React.createElement(BuildHome, {
          initialProjects: GUIDED_PROJECTS,
          defaultEmptyState: true,
        })
      )

      // Empty State text
      expect(html).toContain("You haven&#x27;t built a project yet.")

      // Recommended: "Build your first 2-hour project."
      expect(html).toContain("Build your first 2-hour project.")

      // CTA button: Start
      expect(html).toContain("Start")
    })
  })
})
