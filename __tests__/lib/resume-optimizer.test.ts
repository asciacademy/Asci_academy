import { describe, it, expect, beforeEach } from "vitest"
import {
  extractSourceFacts,
  extractNumbersAndMetrics,
  analyzeResumeForTargetJob,
} from "@/lib/resume-optimizer/optimizer-engine"
import {
  getInitialVersions,
  DEFAULT_MASTER_RESUME_DATA,
  cloneResumeVersion,
  applySuggestionToVersion,
} from "@/lib/resume-optimizer/version-store"
import { PREDEFINED_TARGET_JOBS } from "@/lib/resume-optimizer/predefined-jobs"
import { generateAtsDocxBlob } from "@/lib/resume-optimizer/export/docx-exporter"
import type { StructuredResumeData } from "@/lib/resume-analyzer/types"

describe("ASCI AI Resume Optimizer Engine", () => {
  const googleAiJob = PREDEFINED_TARGET_JOBS.find((j) => j.id === "job-google-ai")!
  const razorpayBackendJob = PREDEFINED_TARGET_JOBS.find((j) => j.id === "job-razorpay-backend")!

  it("extracts source metrics and technologies accurately without hallucination", () => {
    const facts = extractSourceFacts(DEFAULT_MASTER_RESUME_DATA)

    // Should find the 500+ users present in sample resume
    expect(Array.from(facts.metrics)).toContain("500+ users")
    // Should find verified technologies
    expect(facts.technologies.has("python")).toBe(true)
    expect(facts.technologies.has("react")).toBe(true)
    expect(facts.technologies.has("go")).toBe(true)
  })

  it("performs comprehensive gap analysis against target role", () => {
    const result = analyzeResumeForTargetJob(DEFAULT_MASTER_RESUME_DATA, googleAiJob)

    expect(result.overallMatchScore).toBeGreaterThan(0)
    expect(result.overallMatchScore).toBeLessThanOrEqual(100)
    expect(result.skillsMatch.matched.length).toBeGreaterThan(0)
    expect(result.traceabilityReport.zeroFabricationConfirmed).toBe(true)
    expect(result.traceabilityReport.verifiedTraceableCount).toBe(result.suggestions.length)
  })

  it("STRICT REWRITE RULE: Rewrites 'Worked on a web application' with metric ONLY if metric exists in source", () => {
    // Resume with 500+ users in source material
    const resumeWithMetric: StructuredResumeData = {
      ...DEFAULT_MASTER_RESUME_DATA,
      experience: [
        {
          company: "Campus Tech",
          role: "Developer",
          responsibilities: ["Worked on a web application for internal team telemetry."],
          achievements: ["Active platform reached 500+ users across departments."],
          technologies: ["React", "TypeScript"],
        },
      ],
    }

    const result = analyzeResumeForTargetJob(resumeWithMetric, googleAiJob)
    const webAppSugg = result.suggestions.find((s) => s.originalText.includes("Worked on a web application"))

    expect(webAppSugg).toBeDefined()
    expect(webAppSugg?.suggestedRewrite).toContain("500+ users")
    expect(webAppSugg?.isMetricFromSource).toBe(true)
    expect(webAppSugg?.sourceTrace).toContain("500+ users")
  })

  it("STRICT REWRITE RULE: NEVER fabricates metrics when no metric exists in user source material", () => {
    // Resume WITHOUT any user metrics anywhere in source
    const resumeWithoutMetrics: StructuredResumeData = {
      personal: { name: "Test Candidate", email: "test@candidate.com" },
      education: [],
      experience: [
        {
          company: "Startup Co",
          role: "Developer",
          responsibilities: ["Worked on a web application for internal operations."],
          achievements: [],
          technologies: ["React"],
        },
      ],
      projects: [],
      skills: {
        languages: ["JavaScript"],
        frameworks: ["React"],
        databases: [],
        cloud: [],
        devops: [],
        ai_ml: [],
        tools: [],
        soft_skills: [],
      },
      certifications: [],
    }

    const result = analyzeResumeForTargetJob(resumeWithoutMetrics, googleAiJob)
    const webAppSugg = result.suggestions.find((s) => s.originalText.includes("Worked on a web application"))

    expect(webAppSugg).toBeDefined()
    // MUST NOT invent "500+ users" or any fabricated numbers!
    expect(webAppSugg?.suggestedRewrite).not.toContain("500+ users")
    expect(webAppSugg?.suggestedRewrite).not.toMatch(/\b\d+\+\s*users\b/i)
    expect(webAppSugg?.isMetricFromSource).toBe(false)
    expect(webAppSugg?.sourceTrace).toContain("No metrics invented")
  })

  it("detects and corrects colloquial phrasing to canonical engineering terminology", () => {
    const resumeWithColloquial: StructuredResumeData = {
      ...DEFAULT_MASTER_RESUME_DATA,
      experience: [
        {
          company: "Test Corp",
          role: "SWE",
          responsibilities: [
            "Responsible for query latency and made code faster in database layer.",
            "Fixed bugs reported by quality team.",
          ],
          achievements: [],
          technologies: ["Go", "PostgreSQL"],
        },
      ],
    }

    const result = analyzeResumeForTargetJob(resumeWithColloquial, razorpayBackendJob)

    const latencySugg = result.suggestions.find((s) => s.originalText.includes("made code faster"))
    expect(latencySugg).toBeDefined()
    expect(latencySugg?.suggestedRewrite).toContain("optimized execution runtime and algorithmic latency")

    const bugsSugg = result.suggestions.find((s) => s.originalText.includes("Fixed bugs"))
    expect(bugsSugg).toBeDefined()
    expect(bugsSugg?.suggestedRewrite).toContain("resolved high-priority defects and edge cases")
  })
})

describe("Resume Multi-Version Store", () => {
  it("provides the 5 required tailored resume versions", () => {
    const versions = getInitialVersions()
    const names = versions.map((v) => v.name)

    expect(names).toContain("Master Resume")
    expect(names).toContain("AI Engineer Resume")
    expect(names).toContain("Software Engineer Resume")
    expect(names).toContain("Frontend Resume")
    expect(names).toContain("Backend Resume")
  })

  it("applies accepted rewrite suggestions to the target resume version", () => {
    const versions = getInitialVersions()
    const master = versions[0]

    const updated = applySuggestionToVersion(
      master,
      "sugg-exp-0-0",
      "Built a high-performance React web application used by 500+ users.",
      "experience",
      0,
      0
    )

    expect(updated.data.experience[0].responsibilities[0]).toBe(
      "Built a high-performance React web application used by 500+ users."
    )
  })
})

describe("ATS DOCX Exporter", () => {
  it("generates a valid DOCX file blob from resume data", async () => {
    const blob = await generateAtsDocxBlob(DEFAULT_MASTER_RESUME_DATA, "AI Systems Engineer")

    expect(blob).toBeDefined()
    expect(blob.size).toBeGreaterThan(100)
    expect(blob.type).toContain("wordprocessingml")
  })
})
