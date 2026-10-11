import { describe, it, expect } from "vitest"
import {
  DEFAULT_RESUME_DOCUMENT,
  CURATED_TARGET_JOBS,
  auditATSCompatibility,
  analyzeJobMatch,
  evaluateMultiDimensionalQuality,
  generatePrioritizedRecommendations,
  getRoleBenchmark,
  runPreflightVerification,
  RESUME_TEMPLATES,
  convertStructuredDataToResumeDocument,
} from "@/lib/resume-intelligence"

describe("Resume Intelligence & Career Optimization Platform", () => {
  const doc = DEFAULT_RESUME_DOCUMENT
  const googleJob = CURATED_TARGET_JOBS[0]

  describe("1. ATS Parsing Diagnostics & Formatting Risks", () => {
    it("diagnoses machine readability and detects standard section headings", () => {
      const report = auditATSCompatibility(doc)

      expect(report.score).toBeGreaterThanOrEqual(85)
      expect(report.overallRating).toMatch(/Excellent|Strong/)
      expect(report.parsingChecks.length).toBeGreaterThanOrEqual(5)

      const contactCheck = report.parsingChecks.find((c) => c.id === "parse-contact")
      expect(contactCheck?.detected).toBe(true)
      expect(contactCheck?.confidence).toBe("High")

      const headingsCheck = report.parsingChecks.find((c) => c.id === "parse-headings")
      expect(headingsCheck?.detected).toBe(true)

      const datesCheck = report.parsingChecks.find((c) => c.id === "parse-dates")
      expect(datesCheck?.detected).toBe(true)
    })

    it("verifies formatting risks do not contain parser-breaking anomalies", () => {
      const report = auditATSCompatibility(doc)
      const tablesRisk = report.formattingRisks.find((r) => r.id === "risk-tables")
      expect(tablesRisk?.detected).toBe(false)

      const imagesRisk = report.formattingRisks.find((r) => r.id === "risk-images")
      expect(imagesRisk?.detected).toBe(false)
    })
  })

  describe("2. Target Job Match Engine & Keyword Taxonomy", () => {
    it("accurately categorizes matched, missing, and weak evidence keywords", () => {
      const report = analyzeJobMatch(doc, googleJob)

      expect(report.matchScore).toBeGreaterThanOrEqual(70)
      expect(report.targetJob.company).toBe("Google")
      expect(report.targetJob.title).toBe("Software Engineering Intern")

      // Check matched skills (Python, Algorithms, Distributed Systems, Git)
      const matchedNames = report.matchedKeywords.map((k) => k.name.toLowerCase())
      expect(matchedNames).toContain("distributed systems")

      // Check categorized breakdown
      expect(report.requiredSkillsMatchPercent).toBeGreaterThan(0)
      expect(report.matchedKeywords.length).toBeGreaterThan(0)

      // Ensure anti-stuffing guidance on missing keywords
      if (report.missingKeywords.length > 0) {
        const missing = report.missingKeywords[0]
        expect(missing.recommendation).toContain("Only add")
      }
    })
  })

  describe("3. Multi-Dimensional Quality Scoring Engine", () => {
    it("computes 8 independent quality dimensions with transparent definitions and evidence", () => {
      const ats = auditATSCompatibility(doc)
      const job = analyzeJobMatch(doc, googleJob)
      const quality = evaluateMultiDimensionalQuality(doc, ats, job)

      expect(quality.overallScore).toBeGreaterThanOrEqual(80)
      expect(quality.overallRating).toMatch(/Excellent|Strong/)

      // Check all 8 required dimensions
      const dims = [
        quality.atsCompatibility,
        quality.contentStrength,
        quality.technicalDepth,
        quality.quantifiedImpact,
        quality.keywordAlignment,
        quality.readability,
        quality.experienceRelevance,
        quality.formattingReliability,
      ]

      for (const d of dims) {
        expect(d.score).toBeGreaterThan(0)
        expect(d.score).toBeLessThanOrEqual(100)
        expect(d.definition).toBeTruthy()
        expect(d.strengths).toBeInstanceOf(Array)
        expect(d.strengths.length).toBeGreaterThan(0)
        expect(d.recommendedActions).toBeInstanceOf(Array)
      }
    })
  })

  describe("4. Recommendation Prioritizer (Impact x Relevance x Confidence / Effort)", () => {
    it("ranks recommendations and surfaces top 3 actionable items", () => {
      const ats = auditATSCompatibility(doc)
      const job = analyzeJobMatch(doc, googleJob)
      const { top3, allRecommendations } = generatePrioritizedRecommendations(doc, ats, job)

      expect(top3.length).toBeLessThanOrEqual(3)
      expect(allRecommendations.length).toBeGreaterThanOrEqual(top3.length)

      // Check rank ordering
      for (let i = 0; i < top3.length; i++) {
        expect(top3[i].rank).toBe(i + 1)
        expect(top3[i].problem).toBeTruthy()
        expect(top3[i].whyItMatters).toBeTruthy()
        expect(top3[i].evidence).toBeTruthy()
        expect(top3[i].suggestedAction).toBeTruthy()
      }

      // Check anti-fabrication prompt rule
      const quantifyRec = allRecommendations.find((r) => r.category === "Quantified Impact")
      if (quantifyRec?.suggestedBulletRewrite?.missingProofPrompt) {
        expect(quantifyRec.suggestedBulletRewrite.missingProofPrompt).toContain("Enter your real")
      }
    })
  })

  describe("5. Role Benchmarking Engine", () => {
    it("compares candidate against cohort with transparent source labeling", () => {
      const benchmark = getRoleBenchmark(doc, "Google", "Software Engineering Intern")

      expect(benchmark.roleTitle).toBe("Software Engineering Intern")
      expect(benchmark.company).toBe("Google")
      expect(benchmark.sourceLabel).toContain("Platform Curated Benchmark")
      expect(benchmark.sourceDisclaimer).toContain("Not private corporate data")
      expect(benchmark.dimensions.length).toBe(6)

      const techDim = benchmark.dimensions.find((d) => d.id === "dim-tech-skills")
      expect(techDim?.candidateScore).toBe(94)
      expect(techDim?.typicalStrongScore).toBe(92)
      expect(techDim?.topBenchmarkScore).toBe(96)
    })
  })

  describe("6. ATS-Safe Templates & Pre-Flight Export", () => {
    it("validates all presets are 100% ATS-safe with single-column layouts", () => {
      expect(RESUME_TEMPLATES.length).toBeGreaterThanOrEqual(7)
      for (const t of RESUME_TEMPLATES) {
        expect(t.isATSSafe).toBe(true)
        expect(t.tags).toContain("ATS SAFE")
      }
    })

    it("verifies pre-flight export checks before generation", () => {
      const ats = auditATSCompatibility(doc)
      const preflight = runPreflightVerification(doc, ats)

      expect(preflight.readyForExport).toBe(true)
      expect(preflight.suggestedFilename).toContain("Resume.pdf")
      expect(preflight.checks.length).toBeGreaterThanOrEqual(5)

      const overflowCheck = preflight.checks.find((c) => c.id === "check-overflow")
      expect(overflowCheck?.status).toBe("pass")

      const brokenBulletsCheck = preflight.checks.find((c) => c.id === "check-broken-bullets")
      expect(brokenBulletsCheck?.status).toBe("pass")
    })
  })

  describe("7. Resume Data Converter", () => {
    it("translates parsed raw structured data into ResumeDocument domain models", () => {
      const rawData = {
        personal: {
          name: "Arjun Sundaram",
          email: "arjun@example.com",
          headline: "Software Engineer",
        },
        experience: [
          {
            company: "Apex Labs",
            role: "SDE Intern",
            dates: "May 2025 - Aug 2025",
            responsibilities: ["Optimized Kafka streaming pipeline throughput by 3.4x."],
            achievements: [],
            technologies: ["Kafka", "Go"],
          },
        ],
        projects: [
          {
            name: "RaftKV",
            description: "Distributed key-value store with Raft consensus.",
            technologies: ["Go", "Raft"],
            links: [],
          },
        ],
        skills: {
          languages: ["Go", "Rust"],
          frameworks: ["gRPC"],
          databases: ["PostgreSQL", "Redis"],
          cloud: ["AWS"],
          devops: ["Docker"],
          ai_ml: [],
          tools: [],
          soft_skills: [],
        },
        education: [],
        certifications: [],
      }

      const converted = convertStructuredDataToResumeDocument(rawData, "arjun_resume.pdf")

      expect(converted.contact.fullName).toBe("Arjun Sundaram")
      expect(converted.contact.email).toBe("arjun@example.com")
      expect(converted.experience[0].company).toBe("Apex Labs")
      expect(converted.experience[0].bullets[0].analysis?.quantification).toBe("Present")
      expect(converted.projects[0].name).toBe("RaftKV")
      expect(converted.skills[0].skills).toContain("Go")
    })
  })
})
