import { describe, it, expect } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import {
  ProgressionLoopEngine,
  CANONICAL_PATHWAYS,
} from "@/lib/student-intelligence/progression-loop"
import { GUIDED_PROJECTS } from "@/lib/projects-data"
import { ProjectDetail } from "@/components/projects/project-detail"
import { SkillEvidenceView } from "@/components/skills/skill-evidence-view"
import { UnifiedCoursePlayer } from "@/components/curriculum/unified-course-player"

describe("ASCI Academy — Phase 4: Learning → Practice → Build → Proof", () => {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. CORE LOOP: LEARN → PRACTICE → BUILD → ASSESS → PROVE → APPLY
  // ──────────────────────────────────────────────────────────────────────────
  describe("1. Continuous Progression Core Loop", () => {
    it("generates all 6 sequential stages in the continuous progression loop", () => {
      const loop = ProgressionLoopEngine.getProgressionLoopForLesson(
        "rag-fundamentals",
        "agentic-ai"
      )

      expect(loop.steps).toHaveLength(6)
      const stages = loop.steps.map((s) => s.stage)
      expect(stages).toEqual(["LEARN", "PRACTICE", "BUILD", "ASSESS", "PROVE", "APPLY"])

      // Check step numbering
      loop.steps.forEach((step, idx) => {
        expect(step.stageNumber).toBe(idx + 1)
      })
    })

    it("bridges course completion into Practice, Build, and Prove actionable links", () => {
      const loop = ProgressionLoopEngine.getProgressionLoopForLesson(
        "rag-fundamentals",
        "agentic-ai"
      )

      // 01 · Practice this
      expect(loop.practiceAction).toBeDefined()
      expect(loop.practiceAction.title).toContain("Build a simple retrieval pipeline")
      expect(loop.practiceAction.minutes).toBeGreaterThan(0)
      expect(loop.practiceAction.href).toContain("/practice")

      // 02 · Build this
      expect(loop.buildAction).toBeDefined()
      expect(loop.buildAction.title).toBe("RAG Knowledge Assistant")
      expect(loop.buildAction.hours).toBeDefined()
      expect(loop.buildAction.href).toContain("/projects/rag-knowledge-assistant")

      // 03 · Prove this
      expect(loop.proveAction).toBeDefined()
      expect(loop.proveAction.title).toContain("Assessment")
      expect(loop.proveAction.criteriaCount).toBeGreaterThan(0)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 2. CANONICAL EXAMPLE: RAG FUNDAMENTALS → AI ENGINEER
  // ──────────────────────────────────────────────────────────────────────────
  describe("2. Canonical RAG Pathway", () => {
    it("connects RAG Fundamentals to practice, project, evidence, and career", () => {
      const ragPathway = CANONICAL_PATHWAYS.find((p) => p.id === "pathway-rag")
      expect(ragPathway).toBeDefined()
      if (!ragPathway) return

      // Lesson
      expect(ragPathway.learn.lessonTitle).toContain("RAG Fundamentals")

      // Practice
      expect(ragPathway.practice.title).toBe("Build a simple retrieval pipeline")
      expect(ragPathway.practice.difficulty).toBe("Medium")

      // Project
      expect(ragPathway.build.projectTitle).toBe("RAG Knowledge Assistant")
      expect(ragPathway.build.technologies).toContain("Python")
      expect(ragPathway.build.technologies).toContain("LangChain")

      // Evidence & Proof
      expect(ragPathway.prove.evidenceTypes).toEqual([
        "github",
        "demo",
        "architecture",
        "assessment",
      ])
      expect(ragPathway.prove.resumeBullets.length).toBeGreaterThanOrEqual(2)

      // Career
      expect(ragPathway.apply.roleTitle).toBe("AI Engineer")
      expect(ragPathway.apply.targetCompanies.length).toBeGreaterThan(0)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 3. SKILL EVIDENCE: 4 PILLARS & VIDEO ONLY LIMITATION
  // ──────────────────────────────────────────────────────────────────────────
  describe("3. Skill Evidence 4 Pillars & Video Limitation Rule", () => {
    it("reports all 4 pillars: What you learned, practiced, built, and proved", () => {
      const evidence = ProgressionLoopEngine.getSkillEvidenceOverview("RAG Architecture", {
        lessonsCount: 4,
        codingProblemsSolved: 2,
        projectsCompleted: [
          { title: "RAG Knowledge Assistant", tech: ["RAG Architecture", "Python"] },
        ],
        assessmentsPassed: 1,
      })

      expect(evidence.skillName).toBe("RAG Architecture")
      expect(evidence.whatYouLearned.length).toBeGreaterThan(0)
      expect(evidence.whatYouPracticed.length).toBeGreaterThan(0)
      expect(evidence.whatYouBuilt.length).toBeGreaterThan(0)
      expect(evidence.whatYouProved.length).toBeGreaterThan(0)
      expect(evidence.breakdown.courseEvidence).toBeGreaterThan(0)
      expect(evidence.breakdown.practiceEvidence).toBeGreaterThan(0)
      expect(evidence.breakdown.projectEvidence).toBeGreaterThan(0)
      expect(evidence.breakdown.assessmentEvidence).toBeGreaterThan(0)
      expect(evidence.overallMastery).toBeGreaterThanOrEqual(50)
    })

    it("strictly refuses meaningful mastery for video/lesson completion alone (max 20%)", () => {
      const videoOnlyEvidence = ProgressionLoopEngine.getSkillEvidenceOverview("System Design", {
        lessonsCount: 20, // completed 20 video lessons
        codingProblemsSolved: 0,
        projectsCompleted: [],
        assessmentsPassed: 0,
      })

      // Must never exceed course evidence cap (20%)
      expect(videoOnlyEvidence.overallMastery).toBeLessThanOrEqual(20)

      // Next recommended step must urge building a project or practicing
      expect(videoOnlyEvidence.nextRecommendedStep.stage).toBe("BUILD")
      expect(videoOnlyEvidence.nextRecommendedStep.reason).toContain("Course completion alone cannot award mastery")
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 4. PROJECT SYSTEM & RECOMMENDER
  // ──────────────────────────────────────────────────────────────────────────
  describe("4. Project System & Recommendation Engine", () => {
    it("ensures canonical projects have goal, resources, assessment rubrics, and resume bullets", () => {
      const ragProject = GUIDED_PROJECTS.find((p) => p.slug === "rag-knowledge-assistant")
      expect(ragProject).toBeDefined()
      if (!ragProject) return

      // Required Phase 4 fields
      expect(ragProject.goal).toBeDefined()
      expect(ragProject.goal!.length).toBeGreaterThan(30)
      expect(ragProject.resources).toBeDefined()
      expect(ragProject.resources!.length).toBeGreaterThan(0)
      expect(ragProject.assessment).toBeDefined()
      expect(ragProject.assessment!.benchmarkScore).toBeGreaterThanOrEqual(80)
      expect(ragProject.assessment!.automatedRubrics.length).toBeGreaterThan(0)
      expect(ragProject.resumeBullets).toBeDefined()
      expect(ragProject.resumeBullets!.length).toBeGreaterThan(0)
    })

    it("recommends AI projects when student career goal is AI Engineer", () => {
      const recommendations = ProgressionLoopEngine.recommendProjects(
        {
          career_goal: "AI Engineer",
          target_roles: ["AI Engineer", "ML Engineer"],
          skills: ["Python"],
          completed_courses: [{ course_id: "agentic-ai", title: "Generative AI Systems", completed_at: "2026-09-20" }],
        },
        GUIDED_PROJECTS
      )

      expect(recommendations.length).toBeGreaterThan(0)
      const topRec = recommendations[0]
      expect(topRec.project.category).toBe("AI")
      expect(topRec.matchScore).toBeGreaterThanOrEqual(80)
      expect(topRec.recommendedTier).toBe("High Priority")
    })

    it("converts completed project into portfolio item, resume bullets, and verified proof token", () => {
      const ragProject = GUIDED_PROJECTS.find((p) => p.slug === "rag-knowledge-assistant")!
      const portfolio = ProgressionLoopEngine.convertProjectToPortfolio(ragProject, {
        repoUrl: "https://github.com/scholar/rag-assistant",
        demoUrl: "https://rag-demo.asci.app",
      })

      expect(portfolio.portfolioItem.id).toBe("port-rag-knowledge-assistant")
      expect(portfolio.portfolioItem.repoUrl).toBe("https://github.com/scholar/rag-assistant")
      expect(portfolio.portfolioItem.demoUrl).toBe("https://rag-demo.asci.app")
      expect(portfolio.resumeBullets.length).toBeGreaterThan(0)
      expect(portfolio.profileEvidenceToken).toMatch(/^ASCI-PROJ-/)
    })
  })

  // ──────────────────────────────────────────────────────────────────────────
  // 5. STATIC COMPONENT RENDERING
  // ──────────────────────────────────────────────────────────────────────────
  describe("5. Component Static UI Rendering", () => {
    it("renders SkillEvidenceView with the 4 pillars and proof hash", () => {
      const html = renderToStaticMarkup(
        React.createElement(SkillEvidenceView, {
          skillSlug: "rag-architecture",
          skillName: "RAG Architecture",
        })
      )

      expect(html).toContain("WHAT YOU LEARNED")
      expect(html).toContain("WHAT YOU PRACTICED")
      expect(html).toContain("WHAT YOU BUILT")
      expect(html).toContain("WHAT YOU PROVED")
      expect(html).toContain("Proof Hash:")
      expect(html).toContain("Copy proof hash")
    })

    it("renders ProjectDetail with technical goal, resources, assessment rubrics, and resume bullets", () => {
      const ragProject = GUIDED_PROJECTS.find((p) => p.slug === "rag-knowledge-assistant")!
      const html = renderToStaticMarkup(
        React.createElement(ProjectDetail, {
          project: ragProject,
        })
      )

      // Goal Callout
      expect(html).toContain("Core Technical Goal")
      // Resources
      expect(html).toContain("Starter Kits &amp; Resources")
      // Assessment Rubrics
      expect(html).toContain("Assessment &amp; Evaluation Rubric")
      expect(html).toContain("Benchmark:")
      // Resume Evidence Bullets
      expect(html).toContain("Verified Resume Bullet Points")
    })

    it("renders UnifiedCoursePlayer progression bridge on lesson completion", () => {
      const mockParts = [
        {
          id: "part-1",
          partNumber: 1,
          title: "Foundations",
          chapters: [
            {
              id: "ch-1",
              title: "Vector Search",
              lessons: [
                {
                  id: "rag-fundamentals",
                  title: "RAG Fundamentals & Vector Search",
                  duration: "25 min",
                  videoUrl: "https://example.com/video",
                  description: "Introduction to RAG pipelines",
                  keyPoints: ["Embeddings", "Cosine Similarity"],
                  codeSnippets: [],
                  quiz: {
                    question: "What is dense retrieval?",
                    options: ["Vector search", "Keyword search"],
                    correctIndex: 0,
                    explanation: "Dense retrieval uses vector embeddings.",
                  },
                },
              ],
            },
          ],
        },
      ]

      const html = renderToStaticMarkup(
        React.createElement(UnifiedCoursePlayer, {
          courseTitle: "Generative AI & Enterprise RAG Systems",
          courseSlug: "agentic-ai",
          trackBadge: "AI & ML",
          parts: mockParts as any,
          initialCompletedLessonIds: ["rag-fundamentals"],
        })
      )

      // Verify that the continuous progression loop options are rendered
      expect(html).toContain("Practice This")
      expect(html).toContain("Build This")
      expect(html).toContain("Prove This")
      expect(html).toContain("Core Progression Loop")
    })
  })
})
