import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { CareerRoadmap } from "@/components/career/career-roadmap"
import { CareerGoalSection } from "@/components/career/career-goal-section"
import { SkillGapSection } from "@/components/career/skill-gap-section"
import { ResumeDashboard } from "@/components/career/resume-dashboard"
import { ProjectsSection } from "@/components/career/projects-section"
import { PortfolioSection } from "@/components/career/portfolio-section"
import { ApplicationsSection } from "@/components/career/applications-section"
import { CareerWorkspace } from "@/components/career/career-workspace"

// Mock Next.js navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/career",
}))

describe("ASCI Career Dedicated Workspace", () => {
  // ══════════════════════════════════════════════════════════════════════════
  // 1. CAREER ROADMAP (VISUAL PIPELINE)
  // ══════════════════════════════════════════════════════════════════════════
  describe("1. Visual Career Roadmap", () => {
    it("renders the simple visual pipeline: Goal ↓ Skills ↓ Courses ↓ Projects ↓ Opportunities ↓ Applications ↓ Career", () => {
      const html = renderToStaticMarkup(<CareerRoadmap activeStepId="skills" />)

      expect(html).toContain('data-testid="career-roadmap-visual"')
      expect(html).toContain("Goal → Skills → Courses → Projects → Opportunities → Applications → Career")
      expect(html).toContain("Goal")
      expect(html).toContain("Skills")
      expect(html).toContain("Courses")
      expect(html).toContain("Projects")
      expect(html).toContain("Opportunities")
      expect(html).toContain("Applications")
      expect(html).toContain("Career")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 2. CAREER GOAL SECTION
  // ══════════════════════════════════════════════════════════════════════════
  describe("2. Career Goal Section", () => {
    it("shows Target role, Current readiness, Skills required, Skills owned, Skill gaps, Recommended learning, and Recommended opportunities", () => {
      const html = renderToStaticMarkup(<CareerGoalSection initialTargetRole="AI Engineer" />)

      // Section container
      expect(html).toContain('data-testid="career-goal-section"')

      // Target role
      expect(html).toContain("Target Role:")
      expect(html).toContain("AI Engineer")

      // Current readiness
      expect(html).toContain("Current Readiness")
      expect(html).toContain("68%")

      // Skills required
      expect(html).toContain("Skills Required for AI Engineer")
      expect(html).toContain("Machine Learning")
      expect(html).toContain("Deep Learning")
      expect(html).toContain("AI Agents")

      // Skills owned
      expect(html).toContain("Skills Owned (Mastered)")
      expect(html).toContain("Python ✓")
      expect(html).toContain("SQL ✓")

      // Skill gaps
      expect(html).toContain("Identified Skill Gaps")

      // Recommended learning
      expect(html).toContain("Recommended Learning Tracks")

      // Recommended opportunities
      expect(html).toContain("Recommended Opportunities Matching Target Role")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 3. SKILL GAP SECTION
  // ══════════════════════════════════════════════════════════════════════════
  describe("3. Skill Gap Section", () => {
    it("renders the exact AI Engineer example with current level, target level, and recommended actions", () => {
      const html = renderToStaticMarkup(<SkillGapSection targetRoleName="AI Engineer" />)

      expect(html).toContain('data-testid="skill-gap-section"')

      // Example from user prompt:
      // Python ✓
      expect(html).toContain("Python ✓")
      // SQL ✓
      expect(html).toContain("SQL ✓")
      // ML 58%
      expect(html).toContain("ML 58%")
      // Deep Learning 32%
      expect(html).toContain("Deep Learning 32%")
      // LLMs 20%
      expect(html).toContain("LLMs 20%")
      // AI Agents 5%
      expect(html).toContain("AI Agents 5%")

      // Each skill shows: current level, target level, recommended action
      expect(html).toContain("Current: <strong>58%</strong>")
      expect(html).toContain("Target: <strong>85%</strong>")
      expect(html).toContain("Recommended Action")
      expect(html).toContain("Complete Scikit-Learn Feature Engineering &amp; Model Evaluation module")
      expect(html).toContain("Build Autonomous ReAct Agent Loop Capstone Project")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 4. RESUME DASHBOARD
  // ══════════════════════════════════════════════════════════════════════════
  describe("4. Resume Dashboard", () => {
    it("shows Current resume, ATS score, last updated, versions, and analysis", () => {
      const html = renderToStaticMarkup(<ResumeDashboard />)

      expect(html).toContain('data-testid="resume-dashboard"')

      // Current resume
      expect(html).toContain("Current Resume")
      expect(html).toContain("Alex_Carter_AI_Systems_Engineer.pdf")

      // ATS score
      expect(html).toContain("ATS Compatibility")
      expect(html).toContain("88")
      expect(html).toContain("/ 100")

      // Last updated
      expect(html).toContain("Last Updated")
      expect(html).toContain("September 25, 2026")

      // Versions
      expect(html).toContain("Resume Versions &amp; Archive")
      expect(html).toContain("v3.2")
      expect(html).toContain("v3.1")
      expect(html).toContain("v2.0")

      // Analysis
      expect(html).toContain("Resume Analysis &amp; Keyword Alignment")
      expect(html).toContain("Keywords Matched")
      expect(html).toContain("Formatting Score")
      expect(html).toContain("Impact Metrics")
      expect(html).toContain("Keywords to add for 95+ score:")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 5. PROJECTS SECTION
  // ══════════════════════════════════════════════════════════════════════════
  describe("5. Projects Section", () => {
    it("shows project, skills, GitHub link, demo link, and description", () => {
      const html = renderToStaticMarkup(<ProjectsSection />)

      expect(html).toContain('data-testid="career-projects-section"')

      // Project title
      expect(html).toContain("Production RAG Pipeline with Hybrid Retrieval")
      expect(html).toContain("Autonomous Multi-Agent Orchestrator")

      // Skills
      expect(html).toContain("Skills:")
      expect(html).toContain("Python")
      expect(html).toContain("LangGraph")
      expect(html).toContain("PyTorch")

      // GitHub link
      expect(html).toContain("GitHub")
      expect(html).toContain("https://github.com/asci-org/production-rag-agent")

      // Demo link
      expect(html).toContain("Live Demo")
      expect(html).toContain("https://rag-demo.asci.academy")

      // Description
      expect(html).toContain("Vector database indexing with BM25 keyword fusion")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 6. PORTFOLIO SECTION (FUTURE-READY PLACEHOLDER)
  // ══════════════════════════════════════════════════════════════════════════
  describe("6. Portfolio Section Placeholder", () => {
    it("strictly shows 'Portfolio builder — Coming soon' without fake portfolio content", () => {
      const html = renderToStaticMarkup(<PortfolioSection />)

      expect(html).toContain('data-testid="career-portfolio-section"')
      // Exact prompt requirement
      expect(html).toContain("Portfolio builder — Coming soon")
      expect(html).toContain("Notify Me When Ready")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 7. APPLICATIONS SECTION
  // ══════════════════════════════════════════════════════════════════════════
  describe("7. Applications Section", () => {
    it("renders applications pipeline with roles, companies, status, and deadlines", () => {
      const html = renderToStaticMarkup(<ApplicationsSection />)

      expect(html).toContain('data-testid="career-applications-section"')
      expect(html).toContain("Applications Tracker")
      expect(html).toContain("Anthropic")
      expect(html).toContain("AI Systems Engineer")
      expect(html).toContain("Interview")
      expect(html).toContain("Next Action:")
    })
  })

  // ══════════════════════════════════════════════════════════════════════════
  // 8. MASTER CAREER WORKSPACE
  // ══════════════════════════════════════════════════════════════════════════
  describe("8. Master Career Workspace", () => {
    it("renders the root workspace with roadmap, sub-navigation tabs, and active tab content", () => {
      const html = renderToStaticMarkup(<CareerWorkspace initialTab="goal" />)

      expect(html).toContain('data-testid="career-workspace-root"')
      expect(html).toContain("ASCI Career Operating Workspace")
      expect(html).toContain('data-testid="career-roadmap-visual"')
      expect(html).toContain("Career Goal")
      expect(html).toContain("Skills")
      expect(html).toContain("Resume")
      expect(html).toContain("Projects")
      expect(html).toContain("Portfolio")
      expect(html).toContain("Applications")

      // Active goal content
      expect(html).toContain('data-testid="career-goal-section"')
    })

    it("renders skills tab when initialTab is skills", () => {
      const html = renderToStaticMarkup(<CareerWorkspace initialTab="skills" />)
      expect(html).toContain('data-testid="skill-gap-section"')
    })

    it("renders resume tab when initialTab is resume", () => {
      const html = renderToStaticMarkup(<CareerWorkspace initialTab="resume" />)
      expect(html).toContain('data-testid="resume-dashboard"')
    })

    it("renders projects tab when initialTab is projects", () => {
      const html = renderToStaticMarkup(<CareerWorkspace initialTab="projects" />)
      expect(html).toContain('data-testid="career-projects-section"')
    })

    it("renders portfolio tab when initialTab is portfolio", () => {
      const html = renderToStaticMarkup(<CareerWorkspace initialTab="portfolio" />)
      expect(html).toContain('data-testid="career-portfolio-section"')
      expect(html).toContain("Portfolio builder — Coming soon")
    })

    it("renders applications tab when initialTab is applications", () => {
      const html = renderToStaticMarkup(<CareerWorkspace initialTab="applications" />)
      expect(html).toContain('data-testid="career-applications-section"')
    })
  })
})
