import { describe, it, expect, beforeEach, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import {
  CareerReadinessEngine,
  RoleGapEngine,
  ResumeOpportunityComparator,
  ApplicationPreparationEngine,
  InterviewPracticeGenerator,
} from "@/lib/career-intelligence"
import type {
  CareerProfileReadiness,
  RoleGapPathway,
  ResumeOpportunityComparison,
  ApplicationPreparationKit,
  InterviewPracticeSession,
} from "@/lib/career-intelligence/types"
import { CareerProfileReadinessView } from "@/components/career/career-profile-readiness-view"
import { OpportunityPrepModal } from "@/components/career/opportunity-prep-modal"
import type { Opportunity } from "@/types/opportunities"
import type { ApplicationRecord } from "@/lib/application-tracker/types"

describe("ASCI ACADEMY — PHASE 6: Career Intelligence System", () => {
  beforeEach(() => {
    // Provide safe mock for window and localStorage in Node vitest environment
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
  // 1. CAREER PROFILE & 5-PILLAR READINESS EVALUATION
  // =========================================================================
  describe("1. Career Profile Readiness Engine", () => {
    it("evaluates all 5 readiness pillars: Target role, Skill, Portfolio, Resume, Interview, and Applications", () => {
      const evaluation: CareerProfileReadiness = CareerReadinessEngine.evaluateReadiness({
        targetRole: "AI Engineer",
        studentSkills: ["Python", "Machine Learning", "PyTorch", "Git"],
        completedProjectIds: ["proj-rag-knowledge-assistant"],
        completedLessons: ["rag-fundamentals", "evals-benchmarking"],
        resumeText: "Built high-throughput RAG search pipeline using Python, FastAPI, and PyTorch. Deployed microservices on AWS ECS with Docker. Improved retrieval latency by 45% and accuracy by 38% under high load.",
        resumeMetrics: ["38% accuracy improvement"],
      })

      // 1. Target Role
      expect(evaluation.targetRole).toBe("AI Engineer")

      // 2. Skill Readiness
      expect(evaluation.skillReadiness).toBeDefined()
      expect(evaluation.skillReadiness.score).toBeGreaterThan(0)
      expect(evaluation.skillReadiness.verifiedCount).toBeGreaterThan(0)
      const demonstrated = evaluation.skillReadiness.skills.filter(
        (s) => s.status === "demonstrated" || s.status === "mastered"
      )
      expect(demonstrated.length).toBeGreaterThan(0)
      const missing = evaluation.skillReadiness.skills.filter((s) => s.status === "missing")
      expect(missing.length).toBeGreaterThan(0)

      // 3. Portfolio Readiness
      expect(evaluation.portfolioReadiness).toBeDefined()
      expect(evaluation.portfolioReadiness.score).toBeGreaterThan(0)
      expect(evaluation.portfolioReadiness.projects.length).toBeGreaterThan(0)
      expect(evaluation.portfolioReadiness.verifiedProofsCount).toBeGreaterThanOrEqual(1)

      // 4. Resume Readiness (strictly anti-fabricated)
      expect(evaluation.resumeReadiness).toBeDefined()
      expect(evaluation.resumeReadiness.antiFabricationVerified).toBe(true)
      expect(evaluation.resumeReadiness.formatScore).toBeGreaterThanOrEqual(60)
      expect(evaluation.resumeReadiness.metricsFound.some((m) => m.includes("38%"))).toBe(true)

      // 5. Interview Readiness
      expect(evaluation.interviewReadiness).toBeDefined()
      expect(typeof evaluation.interviewReadiness.score).toBe("number")

      // 6. Application Activity
      expect(evaluation.applicationActivity).toBeDefined()
      expect(typeof evaluation.applicationActivity.activeApplicationsCount).toBe("number")
      expect(typeof evaluation.applicationActivity.upcomingDeadlinesCount).toBe("number")

      // Overall Synthesized Index
      expect(evaluation.overallReadinessScore).toBeGreaterThan(0)
      expect(evaluation.overallReadinessScore).toBeLessThanOrEqual(100)
    })
  })

  // =========================================================================
  // 2. ROLE GAP ANALYSIS (CANONICAL 4 STEPS)
  // =========================================================================
  describe("2. Canonical 4-Step Role Gap Analysis", () => {
    it("executes the canonical sequence: Required skills -> Student evidence -> Missing skills -> Recommended action", () => {
      const pathway: RoleGapPathway = RoleGapEngine.analyzeRoleGap("AI Engineer", {
        skills: ["Python", "Machine Learning"],
        completedProjects: ["proj-rag-knowledge-assistant"],
        completedLessons: ["rag-fundamentals"],
      })

      expect(pathway.targetRole).toBe("AI Engineer")
      expect(pathway.steps.length).toBeGreaterThan(0)

      // Step 1: Required skills
      const pythonStep = pathway.steps.find((s) => s.requiredSkill === "Python")
      expect(pythonStep).toBeDefined()
      expect(pythonStep?.requiredSkill).toBe("Python")

      // Step 2: Student evidence
      expect(pythonStep?.studentEvidence.hasEvidence).toBe(true)
      expect(pythonStep?.studentEvidence.evidenceType).toBeDefined()

      // Step 3: Missing skills
      const missingStep = pathway.steps.find((s) => s.isMissing)
      expect(missingStep).toBeDefined()
      expect(missingStep?.isMissing).toBe(true)
      expect(missingStep?.missingExplanation).not.toBeNull()

      // Step 4: Recommended action
      expect(missingStep?.recommendedAction).toBeDefined()
      expect(missingStep?.recommendedAction.title).toBeDefined()
      expect(missingStep?.recommendedAction.href).toBeDefined()
    })
  })

  // =========================================================================
  // 3. RESUME INTELLIGENCE & STRICT ZERO-FABRICATION
  // =========================================================================
  describe("3. Resume Intelligence & Anti-Fabrication Engine", () => {
    it("analyzes skills, projects, experience, keywords, impact, format, and role alignment without fabricating data", () => {
      const studentResumeText = `
        Alex Mercer - AI & Software Engineer
        Experience:
        - Built an asynchronous retrieval-augmented generation engine using Python, FastAPI, and PyTorch.
        - Decreased query response latency by 45% through batch vector embeddings.
        - Deployed microservices using Docker on AWS ECS.
      `

      const evalResult = CareerReadinessEngine.evaluateReadiness({
        targetRole: "AI Engineer",
        studentSkills: ["Python", "FastAPI", "PyTorch"],
        resumeText: studentResumeText,
        resumeMetrics: ["45%"],
      })

      // 1. Skills & Keywords Extracted
      expect(evalResult.resumeReadiness.keywordScore).toBeGreaterThan(0)

      // 2. Impact / Quantified Metrics
      expect(evalResult.resumeReadiness.metricsFound).toContain("45%")

      // 3. Format & ATS Compliance
      expect(evalResult.resumeReadiness.formatScore).toBeGreaterThanOrEqual(70)

      // 4. Role Alignment
      expect(evalResult.resumeReadiness.roleAlignmentScore).toBeGreaterThanOrEqual(40)

      // 5. CRITICAL: Never Fabricate Experience
      expect(evalResult.resumeReadiness.antiFabricationVerified).toBe(true)
    })
  })

  // =========================================================================
  // 4. RESUME → OPPORTUNITY COMPARISON
  // =========================================================================
  describe("4. Resume → Opportunity Comparison", () => {
    const mockOpportunity: Opportunity = {
      id: "opp-ml-google-1",
      title: "Senior AI / Machine Learning Engineer",
      type: "job",
      mode: "hybrid",
      description: "Looking for an engineer skilled in Python, PyTorch, Docker, and Kubernetes.",
      company: { id: "c-google", name: "Google", is_verified: true },
      skills: ["Python", "PyTorch", "Docker", "Kubernetes"],
      registration_deadline: "2026-12-31T23:59:59Z",
      source_url: "https://careers.google.com/jobs/1",
    }

    it("compares resume, skills, projects, and job requirements to show Strong matches, Missing evidence, and Recommended improvements", () => {
      const comparison: ResumeOpportunityComparison = ResumeOpportunityComparator.compare(
        {
          skills: ["Python", "PyTorch"],
          resumeText: "Engineered Python and PyTorch deep learning models.",
          projects: [
            {
              title: "RAG Assistant",
              description: "Built semantic search pipeline",
              technologies: ["Python", "PyTorch"],
              hasDemo: true,
              hasRepo: true,
            },
          ],
        },
        mockOpportunity
      )

      expect(comparison.opportunityId).toBe("opp-ml-google-1")

      // Strong matches
      const strongMatchItems = comparison.strongMatches.map((m) => m.item)
      expect(strongMatchItems).toContain("Python")
      expect(strongMatchItems).toContain("PyTorch")

      // Missing evidence
      const missingReqs = comparison.missingEvidence.map((m) => m.requirement)
      expect(missingReqs).toContain("Docker")
      expect(missingReqs).toContain("Kubernetes")

      // Recommended improvements
      expect(comparison.recommendedImprovements.length).toBeGreaterThan(0)
      const resumeImp = comparison.recommendedImprovements.find((r) => r.category === "resume")
      expect(resumeImp).toBeDefined()
      expect(resumeImp?.suggestion).toContain("Docker")

      // Anti-fabrication guarantee notice
      expect(comparison.antiFabricationNotice).toContain("strict authenticity")
    })
  })

  // =========================================================================
  // 5. APPLICATION PREPARATION (4 PILLARS & CONTEXTUAL ADVICE)
  // =========================================================================
  describe("5. Application Preparation Engine", () => {
    const mockOpportunity: Opportunity = {
      id: "opp-docker-job",
      title: "Cloud AI Infrastructure Engineer",
      type: "job",
      mode: "online",
      description: "Requires expertise in Python, PyTorch, and Docker deployment.",
      skills: ["Python", "PyTorch", "Docker"],
      company: { id: "c-infra", name: "InfraCorp", is_verified: true },
    }

    it("generates a 4-pillar kit: resume prep, project prep, skill prep, interview prep", () => {
      const prepKit: ApplicationPreparationKit = ApplicationPreparationEngine.generatePrepKit(
        {
          skills: ["Python", "PyTorch"],
          resumeText: "Built deep learning pipelines with PyTorch and Python.",
        },
        mockOpportunity
      )

      // Pillar 1: Resume Prep
      expect(prepKit.resumePrep.tailoredBulletPoints.length).toBeGreaterThan(0)
      expect(Boolean(prepKit.resumePrep.tailoredBulletPoints[0].basisInFact)).toBe(true) // Fact-based!
      expect(prepKit.resumePrep.antiFabricationGuarantee).toContain("strictly prohibits AI fabrication")

      // Pillar 2: Project Prep
      expect(prepKit.projectPrep.suggestedCapstonesToBuild.length).toBeGreaterThan(0)

      // Pillar 3: Skill Prep
      expect(prepKit.skillPrep.quickBridges.length).toBeGreaterThan(0)
      const dockerBridge = prepKit.skillPrep.quickBridges.find((b) => b.skill === "Docker")
      expect(dockerBridge).toBeDefined()

      // Pillar 4: Interview Prep
      expect(prepKit.interviewPrep.targetedQuestions.length).toBeGreaterThan(0)
      expect(prepKit.interviewPrep.targetedQuestions[0].category).toBeDefined()

      // Non-Automatic Application Guardrail
      expect(prepKit.userApprovalGate.userControlsSubmission).toBe(true)
      expect(prepKit.userApprovalGate.disclaimer).toContain("ASCI never automatically applies to jobs")
    })

    it("generates accurate contextual advice: 'You match this role well, but your resume lacks evidence of Docker deployment.'", () => {
      const advice = ApplicationPreparationEngine.getMissingEvidenceAdvice(["Docker"], "AI Engineer")
      expect(advice).not.toBeNull()
      expect(advice?.message).toBe("You match this role well, but your resume lacks evidence of Docker deployment.")
      expect(advice?.actionLabel).toBe("Improve profile")
    })
  })

  // =========================================================================
  // 6. INTERVIEW PRACTICE GENERATOR
  // =========================================================================
  describe("6. Interview Practice Generator", () => {
    it("generates targeted practice questions based on role, skills, opportunity, and student weaknesses", () => {
      const session: InterviewPracticeSession = InterviewPracticeGenerator.generateSession({
        targetRole: "AI Engineer",
        skills: ["Python", "PyTorch"],
        opportunityName: "Google Brain AI Engineer",
        studentWeaknesses: ["Docker deployment", "Distributed Inference"],
      })

      expect(session.targetRole).toBe("AI Engineer")
      expect(session.opportunityName).toBe("Google Brain AI Engineer")
      expect(session.studentWeaknesses).toContain("Docker deployment")
      expect(session.questions.length).toBeGreaterThanOrEqual(4)

      // Verify question properties
      const weaknessQuestion = session.questions.find((q) => q.targetedSkillOrGap === "Docker deployment")
      expect(weaknessQuestion).toBeDefined()
      expect(weaknessQuestion?.category).toBe("technical")
      expect(weaknessQuestion?.evaluationChecklist.length).toBeGreaterThan(0)
    })
  })

  // =========================================================================
  // 7. APPLICATION PIPELINE DATA MODEL
  // =========================================================================
  describe("7. Application Pipeline Data Model", () => {
    it("stores status, deadline, next action, resume version, notes, and interview preparation", () => {
      const appRecord: ApplicationRecord = {
        id: "app-test-1",
        user_id: "user-theja-1",
        opportunity_id: "opp-google-1",
        company_name: "Google",
        role_title: "AI Engineer",
        status: "Interview",
        deadline: "2026-10-15T18:00:00Z",
        next_action: "Prepare System Design round focusing on Docker and inference",
        resume_version: "v2.1-ai-tailored.pdf",
        notes: "Technical phone screen passed. Met hiring manager.",
        interview_preparation: {
          session_id: "session-google-1",
          topics_to_revise: ["Vector search", "Docker multi-stage builds"],
          completed_questions_count: 5,
        },
        user_approval_granted: true,
        created_at: "2026-09-20T10:00:00Z",
        updated_at: "2026-09-26T04:00:00Z",
      }

      expect(appRecord.status).toBe("Interview")
      expect(appRecord.deadline).toBe("2026-10-15T18:00:00Z")
      expect(appRecord.next_action).toContain("System Design")
      expect(appRecord.resume_version).toBe("v2.1-ai-tailored.pdf")
      expect(appRecord.notes).toContain("Technical phone screen passed")
      expect(appRecord.interview_preparation?.topics_to_revise).toContain("Docker multi-stage builds")
      expect(appRecord.user_approval_granted).toBe(true)
    })
  })

  // =========================================================================
  // 8. STRICT NON-AUTOMATIC APPLY GUARDRAIL
  // =========================================================================
  describe("8. Non-Automatic Application Guardrail", () => {
    it("enforces explicit user confirmation before any application submission is recorded", () => {
      const guardrail = ApplicationPreparationEngine.checkSubmissionPermission(false)
      expect(guardrail.allowed).toBe(false)
      expect(guardrail.reason).toContain("Explicit user approval is required")

      const approvedGuardrail = ApplicationPreparationEngine.checkSubmissionPermission(true)
      expect(approvedGuardrail.allowed).toBe(true)
      expect(approvedGuardrail.studentControlsFinalSubmission).toBe(true)
    })
  })

  // =========================================================================
  // 9. UI COMPONENTS RENDERING
  // =========================================================================
  describe("9. Phase 6 UI Components", () => {
    it("renders CareerProfileReadinessView with 5 readiness gauges and 4-step canonical pathway", () => {
      const html = renderToStaticMarkup(
        <CareerProfileReadinessView
          targetRole="AI Engineer"
          studentSkills={["Python", "Machine Learning", "Git"]}
        />
      )

      expect(html).toContain("AI Engineer")
      expect(html).toContain("Target Role:")
      expect(html).toContain("Skill Readiness")
      expect(html).toContain("Portfolio Readiness")
      expect(html).toContain("Resume Readiness")
      expect(html).toContain("Interview Readiness")
      expect(html).toContain("Pipeline Activity")

      // 4-Step canonical flow
      expect(html).toContain("Role Gap Analysis Pathway")
      expect(html).toContain("Required skills → Student evidence → Missing skills → Recommended action")
      expect(html).toContain("1. Required Skill")
      expect(html).toContain("2. Student Evidence")
    })

    it("renders OpportunityPrepModal with Strong matches, Missing evidence, and strict submission banner", () => {
      const mockOpp: Opportunity = {
        id: "opp-prep-modal-test",
        title: "AI Engineer",
        company: { id: "c-1", name: "Anthropic", is_verified: true },
        skills: ["Python", "PyTorch", "Docker"],
      }

      const html = renderToStaticMarkup(
        <OpportunityPrepModal
          opportunity={mockOpp}
          isOpen={true}
          onClose={() => {}}
          studentSkills={["Python", "PyTorch"]}
        />
      )

      expect(html).toContain("Application Preparation")
      expect(html).toContain("Anthropic")
      expect(html).toContain("Strong Matches")
      expect(html).toContain("Missing Evidence")
      expect(html).toContain("Explicit Student Control")
      expect(html).toContain("never automatically applies")
    })
  })
})
