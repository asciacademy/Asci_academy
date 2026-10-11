import { describe, it, expect } from "vitest"
import {
  normalizeDocumentText,
  detectSections,
  extractInformation,
  analyzeResumeQuality,
  validateResumeData,
  parseResumeText,
} from "@/lib/resume-analyzer"
import type { ResumeSection } from "@/lib/resume-analyzer/types"

const SAMPLE_FULL_RESUME = `
Arjun Sundaram
Bengaluru, India | +91 98401 23456 | arjun.sundaram@alumni.asci.edu
linkedin.com/in/arjunsundaram-eng | github.com/arjunsundaram | arjunsundaram.dev

PROFESSIONAL SUMMARY
Systems-focused Software Engineer with deep expertise in Go, Rust, TypeScript, and distributed architectures. Proven track record building high-throughput microservices handling 25,000+ req/sec, optimizing zero-copy serialization pipelines, and deploying fault-tolerant Kubernetes infrastructure.

EDUCATION
Indian Institute of Technology Madras
Bachelor of Technology in Computer Science & Engineering | 2026 | CGPA: 9.2 / 10.0

TECHNICAL SKILLS
Languages: Go, Rust, TypeScript, Python, SQL, C++, Java, Bash
Frameworks: React, Next.js, Node.js, FastAPI, gRPC, Gin, Express
Databases: PostgreSQL, Redis, Apache Kafka, DynamoDB, MongoDB
Cloud: AWS, Google Cloud, Azure
DevOps: Docker, Kubernetes, Terraform, Prometheus, CI/CD, Git, Linux
AI/ML: PyTorch, LangChain, Vector Embeddings, RAG, OpenAI API
Tools: Postman, VS Code, Grafana, Figma, JIRA
Soft Skills: System Design, Asymptotic Analysis, Distributed Consensus, Agile Leadership, Technical Communication

WORK EXPERIENCE
ASCI Cloud Infrastructure Fellow | Distributed Systems Fellow | Aug 2025 – Present
• Architected an in-memory distributed key-value cache engine in Go with Raft consensus, sustaining 35,000 IOPS under sub-millisecond p99 latency.
• Implemented consistent hashing with virtual nodes and automated peer discovery via gossip protocol, preventing cold-start node skew across cluster reshuffles.
• Engineered zero-copy byte buffers and custom binary serialization, eliminating 82% of heap allocations on critical hot paths.
Technologies: Go, Raft, gRPC, Prometheus, Docker

Apex Fintech Labs | Software Engineering Intern | May 2025 – Jul 2025
• Benchmarked and refactored core trade-settlement pipeline using Kafka partitioned streams, accelerating throughput by 3.4x during peak market open volatility.
• Designed automated canary deployment controllers with Prometheus metric alerting, reducing incident mean-time-to-resolution (MTTR) by 45%.
Technologies: Python, Apache Kafka, Docker, Kubernetes, Redis

PROJECTS
RaftKV — Distributed Fault-Tolerant State Machine
Link: https://github.com/arjunsundaram/raft-kv
• Implemented full Raft consensus specification including leader election, log replication, snapshotting, and dynamic membership transitions.
• Passed automated Jepsen network partition fault-injection suites with zero data loss across simulated split-brain events.
Technologies: Go, Raft, gRPC, Prometheus
Impact: Sustained 99.999% consistency during arbitrary 3-node network drops.

HyperStream — Real-Time Collaborative Canvas Platform
Link: https://hyperstream.asci.dev
• Built peer-to-peer conflict-free replicated data type (CRDT) canvas allowing 50+ concurrent users with deterministic visual sync.
• Engineered cursor prediction smoothing in 120 FPS canvas loop, achieving smooth rendering under 150ms synthetic packet latency.
Technologies: Next.js, TypeScript, WebSockets, Redis
Impact: Scaled to 5,000 monthly active users across 3 design schools.

CERTIFICATIONS
ASCI Certified Distributed Systems Architect | ASCI Academy | 2026 | https://asci.academy/certs/dist-sys-102
AWS Certified Solutions Architect – Associate | Amazon Web Services | 2025 | https://aws.amazon.com/verify/cert123
`

describe("ASCI Resume Analyzer Pipeline", () => {
  // ==========================================================================
  // 1. Text Normalization
  // ==========================================================================
  describe("1. Document Text Normalization", () => {
    it("cleans excessive carriage returns, Unicode bullets, and special quotes", () => {
      const dirtyText = "Arjun\r\nSundaram\r\n\r\n\r\n• Point 1\r\n– Point 2\r\n“Smart quotes”\t\tand tabs"
      const normalized = normalizeDocumentText(dirtyText)

      expect(normalized).not.toContain("\r")
      expect(normalized).not.toContain("•")
      expect(normalized).not.toContain("“")
      expect(normalized).toContain('"Smart quotes"')
      expect(normalized).toContain("- Point 1")
    })
  })

  // ==========================================================================
  // 2. Section Detection
  // ==========================================================================
  describe("2. Section Detection", () => {
    it("accurately detects core resume sections from normalized text", () => {
      const normalized = normalizeDocumentText(SAMPLE_FULL_RESUME)
      const sections = detectSections(normalized)

      const sectionTypes = sections.map((s) => s.type)
      expect(sectionTypes).toContain("header")
      expect(sectionTypes).toContain("summary")
      expect(sectionTypes).toContain("education")
      expect(sectionTypes).toContain("skills")
      expect(sectionTypes).toContain("experience")
      expect(sectionTypes).toContain("projects")
      expect(sectionTypes).toContain("certifications")
    })

    it("handles unconventional headers like 'Academic Background' and 'Work History'", () => {
      const unconventionalText = `
Jane Doe
jane@example.com

ACADEMIC BACKGROUND
Stanford University
B.S. in Computer Science 2024

WORK HISTORY
Stripe
Software Engineer 2024 - Present
`
      const sections = detectSections(unconventionalText)
      const types = sections.map((s) => s.type)
      expect(types).toContain("education")
      expect(types).toContain("experience")
    })
  })

  // ==========================================================================
  // 3. Information Extraction
  // ==========================================================================
  describe("3. Structured Information Extraction", () => {
    const normalized = normalizeDocumentText(SAMPLE_FULL_RESUME)
    const sections = detectSections(normalized)
    const profile = extractInformation(normalized, sections)

    it("extracts personal contact details and social links correctly", () => {
      expect(profile.personal.name).toBe("Arjun Sundaram")
      expect(profile.personal.email).toBe("arjun.sundaram@alumni.asci.edu")
      expect(profile.personal.phone).toContain("98401 23456")
      expect(profile.personal.location).toBe("Bengaluru, India")
      expect(profile.personal.linkedIn).toContain("linkedin.com/in/arjunsundaram-eng")
      expect(profile.personal.github).toContain("github.com/arjunsundaram")
      expect(profile.personal.portfolio).toContain("arjunsundaram.dev")
    })

    it("extracts education with institution, degree, year, and explicit GPA", () => {
      expect(profile.education.length).toBeGreaterThan(0)
      const edu = profile.education[0]
      expect(edu.institution).toContain("Indian Institute of Technology Madras")
      expect(edu.degree).toContain("Bachelor of Technology")
      expect(edu.field).toContain("Computer Science")
      expect(edu.graduationYear).toBe("2026")
      expect(edu.gpa).toContain("9.2 / 10.0")
    })

    it("extracts work experiences with roles, quantified achievements, and dates", () => {
      expect(profile.experience.length).toBe(2)
      const exp1 = profile.experience[0]
      expect(exp1.company).toContain("ASCI Cloud Infrastructure Fellow")
      expect(exp1.role).toContain("Distributed Systems Fellow")
      expect(exp1.dates).toContain("Aug 2025")
      expect(exp1.achievements.length).toBeGreaterThan(0)
      expect(exp1.technologies).toContain("Go")
    })

    it("extracts projects with names, links, descriptions, and impact metrics", () => {
      expect(profile.projects.length).toBe(2)
      const proj1 = profile.projects[0]
      expect(proj1.name).toContain("RaftKV")
      expect(proj1.links?.[0]).toContain("https://github.com/arjunsundaram/raft-kv")
      expect(proj1.technologies).toContain("Go")
      expect(proj1.impact).toBeDefined()
    })

    it("categorizes skills into all 8 distinct domains", () => {
      const skills = profile.skills
      expect(skills.languages).toContain("Go")
      expect(skills.languages).toContain("Rust")
      expect(skills.languages).toContain("TypeScript")

      expect(skills.frameworks).toContain("React")
      expect(skills.frameworks).toContain("Next.js")
      expect(skills.frameworks).toContain("FastAPI")

      expect(skills.databases).toContain("PostgreSQL")
      expect(skills.databases).toContain("Redis")
      expect(skills.databases).toContain("Apache Kafka")

      expect(skills.cloud).toContain("AWS")
      expect(skills.cloud).toContain("Google Cloud")

      expect(skills.devOps).toContain("Docker")
      expect(skills.devOps).toContain("Kubernetes")

      expect(skills.aiMl).toContain("PyTorch")
      expect(skills.aiMl).toContain("LangChain")

      expect(skills.tools).toContain("Postman")
      expect(skills.tools).toContain("Grafana")

      expect(skills.softSkills.length).toBeGreaterThan(0)
    })

    it("extracts certifications with title, issuer, date, and credential URL", () => {
      expect(profile.certifications.length).toBe(2)
      const cert1 = profile.certifications[0]
      expect(cert1.certification).toContain("ASCI Certified Distributed Systems Architect")
      expect(cert1.issuer).toContain("ASCI Academy")
      expect(cert1.date).toBe("2026")
      expect(cert1.credentialUrl).toContain("https://asci.academy/certs/dist-sys-102")
    })
  })

  // ==========================================================================
  // 4. Quality & ATS Analysis
  // ==========================================================================
  describe("4. Resume Quality & ATS Analysis", () => {
    const parsed = parseResumeText(SAMPLE_FULL_RESUME, "arjun-resume.txt")
    const quality = parsed.qualityReport

    it("evaluates completeness, structure, clarity, technical relevance, and measurable impact", () => {
      expect(quality.dimensions.completeness.score).toBeGreaterThan(80)
      expect(quality.dimensions.structure.score).toBeGreaterThan(80)
      expect(quality.dimensions.clarity.score).toBeGreaterThan(80)
      expect(quality.dimensions.technicalRelevance.score).toBeGreaterThan(80)
      expect(quality.dimensions.measurableImpact.score).toBeGreaterThan(80)
      expect(quality.dimensions.atsReadability.score).toBeGreaterThan(80)
      expect(quality.overallScore).toBeGreaterThan(80)
    })

    it("strictly adheres to ATS safety wording: uses 'Potential ATS issue' and NEVER claims 'guaranteed'", () => {
      const fullReportText = JSON.stringify(quality)

      // MUST NOT claim guaranteed
      expect(fullReportText.toLowerCase()).not.toContain("ats guaranteed")
      expect(fullReportText.toLowerCase()).not.toContain("guaranteed to pass")

      // Ensure findings are properly labeled as potential issues
      if (quality.potentialAtsIssues.length > 0) {
        expect(quality.potentialAtsIssues[0].category).toBe("Potential ATS issue")
      }
    })

    it("identifies vague statements and provides structured replacements", () => {
      const vagueResume = `
Jane Doe
jane@example.com

EXPERIENCE
Acme Corp | Software Engineer | 2023 - Present
• Worked on backend and helped with bug fixing.
• Handled tasks and assisted the team with coding.
• Was responsible for maintaining the application.
`
      const vagueParsed = parseResumeText(vagueResume, "vague.txt")
      const vagueIssues = vagueParsed.qualityReport.vagueStatements

      expect(vagueIssues.length).toBeGreaterThan(0)
      const firstVague = vagueIssues[0]
      expect(firstVague.foundPhrase.toLowerCase()).toMatch(/worked on|helped with|responsible for|handled/)
      expect(firstVague.recommendedReplacement.length).toBeGreaterThan(10)
    })

    it("detects missing signals for technical engineering domains", () => {
      const frontendResume = `
John Smith
john@example.com

SKILLS
React, HTML, CSS, JavaScript

PROJECTS
Frontend Portfolio
Built React components and styled pages.
`
      const feParsed = parseResumeText(frontendResume, "fe.txt")
      const signals = feParsed.qualityReport.missingSignals

      // Expect recommendation for TypeScript or State Management
      const missingTitles = signals.map((s) => s.title)
      expect(missingTitles.some((t) => t.includes("TypeScript") || t.includes("State"))).toBe(true)
    })

    it("clearly distinguishes between Resume Facts and ASCI Recommendations", () => {
      const factsVsRecs = quality.factsVsRecommendations
      expect(factsVsRecs.resumeFacts.length).toBeGreaterThan(0)
      expect(factsVsRecs.asciRecommendations.length).toBeGreaterThan(0)

      // Verify facts are objective data points
      const hasEducationFact = factsVsRecs.resumeFacts.some((f) => f.category === "Education")
      expect(hasEducationFact).toBe(true)

      // Verify recommendations are actionable improvements
      const hasActionableRec = factsVsRecs.asciRecommendations.some((r) => r.type.length > 0)
      expect(hasActionableRec).toBe(true)
    })
  })

  // ==========================================================================
  // 5. Validation Rules
  // ==========================================================================
  describe("5. Validation Engine", () => {
    it("passes validation for complete candidate profiles", () => {
      const parsed = parseResumeText(SAMPLE_FULL_RESUME, "arjun.txt")
      const validation = validateResumeData(parsed.extractedProfile)

      expect(validation.isValid).toBe(true)
      expect(validation.warnings.length).toBe(0)
    })

    it("flags warnings when essential sections like education or experience are missing", () => {
      const emptyResume = `
Someone
someone@example.com
`
      const parsed = parseResumeText(emptyResume, "empty.txt")
      const validation = validateResumeData(parsed.extractedProfile)

      expect(validation.isValid).toBe(false)
      expect(validation.errors).toContain("Missing Work Experience or Projects section.")
      expect(validation.warnings).toContain("No education history detected.")
    })
  })

  // ==========================================================================
  // 6. Intelligent Recommendation Engine
  // ==========================================================================
  describe("6. Intelligent Recommendation Engine", () => {
    it("generates targeted course recommendations based on detected skill gaps", () => {
      const parsed = parseResumeText(SAMPLE_FULL_RESUME, "arjun.txt")
      const recs = parsed.recommendations

      expect(recs).toBeDefined()
      expect(recs.targetCareerTrajectory).toBeTruthy()
      expect(recs.primarySkillGaps.length).toBeGreaterThan(0)

      // Courses recommendations
      expect(recs.courses.length).toBeGreaterThan(0)
      for (const course of recs.courses) {
        expect(course.title).toBeTruthy()
        expect(course.slug).toBeTruthy()
        expect(course.actionHref).toMatch(/^\/courses\//)
        expect(course.matchReason).toBeTruthy()
      }

      // Certifications recommendations
      expect(recs.certifications.length).toBeGreaterThan(0)
      for (const cert of recs.certifications) {
        expect(cert.title).toBeTruthy()
        expect(cert.actionHref).toBe("/certificates")
        expect(cert.matchScore).toBeGreaterThanOrEqual(70)
      }

      // Jobs and Internships recommendations
      expect(recs.jobs.length).toBeGreaterThan(0)
      for (const job of recs.jobs) {
        expect(job.title).toBeTruthy()
        expect(job.organization).toBeTruthy()
        expect(job.type).toBe("Job")
        expect(job.matchScore).toBeGreaterThanOrEqual(50)
      }

      expect(recs.internships.length).toBeGreaterThan(0)
      for (const intern of recs.internships) {
        expect(intern.title).toBeTruthy()
        expect(intern.organization).toBeTruthy()
        expect(intern.type).toBe("Internship")
        expect(intern.matchScore).toBeGreaterThanOrEqual(50)
      }
    })
  })

  // ==========================================================================
  // 7. PDF Parsing & Anti-Binary Resilience
  // ==========================================================================
  describe("7. PDF Parsing & Anti-Binary Resilience", () => {
    it("strips %PDF- headers and does not allow binary tokens to become candidate name", () => {
      const dirtyPdfSimulated = `%PDF-1.7
3 0 obj
<< /Filter /FlateDecode /Length 1234 >>
stream
endstream
endobj
Mokshagna Theja
Software Engineer
Bengaluru, India | +91 98401 23456 | mokshagna@example.com

EDUCATION
B.Tech in Computer Science | 2026

TECHNICAL SKILLS
Languages: Python, TypeScript, Go
Frameworks: React, Next.js

WORK EXPERIENCE
ASCI Fellow | 2025
• Built distributed systems using Go and Docker.

PROJECTS
Agent Orchestrator
• Built multi-agent tool execution framework.
`
      const parsed = parseResumeText(dirtyPdfSimulated, "mokshagna.txt")
      expect(parsed.extractedProfile.personal.name).not.toContain("%PDF")
      expect(parsed.extractedProfile.personal.name).toBe("Mokshagna Theja")
      expect(parsed.extractedProfile.personal.email).toBe("mokshagna@example.com")
      expect(parsed.extractedProfile.skills.languages).toContain("Python")
      expect(parsed.extractedProfile.skills.languages).toContain("TypeScript")
    })

    it("successfully parses real binary PDF buffer via analyzeResumeDocument", async () => {
      const fs = await import("fs")
      const samplePdfPath = ".agent/skills/theme-factory/theme-showcase.pdf"
      if (fs.existsSync(samplePdfPath)) {
        const buffer = fs.readFileSync(samplePdfPath)
        const { analyzeResumeDocument } = await import("@/lib/resume-analyzer")
        const result = await analyzeResumeDocument(buffer, "theme-showcase.pdf", "pdf")
        expect(result).toBeDefined()
        expect(result.extractedProfile.personal.name).not.toContain("%PDF")
        expect(result.extractedProfile.rawTextLength).toBeGreaterThan(100)
        expect(result.recommendations).toBeDefined()
        expect(result.recommendations.courses.length).toBeGreaterThan(0)
      }
    })
  })
})
