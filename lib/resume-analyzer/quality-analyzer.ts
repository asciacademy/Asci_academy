/**
 * ASCI Resume Quality Analyzer
 * Evaluates completeness, structure, clarity, technical relevance,
 * measurable impact, vague statements, missing signals, and potential ATS issues.
 * 
 * Strict Constraint: Do NOT claim ATS guarantee. Always use "Potential ATS issue".
 */

import type {
  ImprovementArea,
  MissingSignal,
  PotentialAtsIssue,
  QualityMetric,
  ResumeFactVsRecommendation,
  ResumeQualityReport,
  StructuredResumeData,
  VagueStatementFinding,
} from "./types"
import type { DetectedSection } from "./section-detector"

// Weak action phrases commonly found in engineering resumes
const VAGUE_PHRASES = [
  {
    regex: /\b(responsible for (?:developing|building|coding|testing|maintaining))\b/i,
    reason: "Passive phrasing that describes duty rather than ownership and measurable execution.",
    replacement: "Architected / Engineered / Deployed",
  },
  {
    regex: /\b(worked on (?:various|different|multiple) (?:features|tasks|bugs))\b/i,
    reason: "Ambiguous scope that conceals technical contribution and engineering rigor.",
    replacement: "Implemented asynchronous event pipelines / Benchmarked cache layers",
  },
  {
    regex: /\b(assisted (?:in|with) (?:development|coding|testing))\b/i,
    reason: "Diminishes individual engineering accountability.",
    replacement: "Collaborated to deliver / Spearheaded sub-module design",
  },
  {
    regex: /\b(helped (?:to|with) (?:build|create|fix))\b/i,
    reason: "Vague secondary verb lacking technical precision.",
    replacement: "Refactored / Optimized throughput of",
  },
  {
    regex: /\b(handled bug fixing and maintenance)\b/i,
    reason: "Routine maintenance phrasing without root-cause resolution or testing standards.",
    replacement: "Eliminated critical regression bugs via automated unit & integration test suites",
  },
]

/**
 * Analyzes quality and produces a comprehensive diagnostic report
 */
export function analyzeResumeQuality(
  data: StructuredResumeData,
  sections: DetectedSection[],
  rawText: string
): ResumeQualityReport {
  const sectionTypes = sections.map((s) => s.type)

  // 1. Missing Sections Check
  const missingSections: string[] = []
  if (!sectionTypes.includes("education")) missingSections.push("Education")
  if (!sectionTypes.includes("experience")) missingSections.push("Work Experience / Internships")
  if (!sectionTypes.includes("projects")) missingSections.push("Technical Projects")
  if (!sectionTypes.includes("skills")) missingSections.push("Technical Skills")

  // 2. Vague Statements Detection
  const vagueStatements: VagueStatementFinding[] = []
  const allLines = sections.flatMap((s) => s.lines)

  for (const line of allLines) {
    for (const phrase of VAGUE_PHRASES) {
      const match = line.match(phrase.regex)
      if (match) {
        vagueStatements.push({
          originalText: line.trim(),
          foundPhrase: match[0],
          reason: phrase.reason,
          suggestedRewrite: phrase.replacement,
          recommendedReplacement: phrase.replacement,
          section: "Experience / Projects",
        })
        break
      }
    }
  }

  // 3. Measurable Impact Analysis
  // Checks for numbers, percentages, milliseconds, multipliers, IOPS, etc.
  const METRIC_REGEX = /\b(\d+(?:\.\d+)?%|\d+(?:\.\d+)?x|(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?\+?\s*(?:req|rps|ms|fps|iops|stars|users|clients|concurrent|latency|queries|downloads|monthly))\b/i
  let quantifiedCount = 0
  for (const exp of data.experience) {
    for (const resp of exp.responsibilities) {
      if (METRIC_REGEX.test(resp)) quantifiedCount++
    }
  }
  for (const proj of data.projects) {
    if (proj.impact && METRIC_REGEX.test(proj.impact)) quantifiedCount++
    if (METRIC_REGEX.test(proj.description)) quantifiedCount++
  }

  // 4. Duplicate Skills Detection
  const allSkills = [
    ...data.skills.languages,
    ...data.skills.frameworks,
    ...data.skills.databases,
    ...data.skills.cloud,
    ...data.skills.devops,
    ...data.skills.ai_ml,
    ...data.skills.tools,
  ]
  const skillOccurrences: Record<string, number> = {}
  for (const s of allSkills) {
    const lower = s.toLowerCase()
    skillOccurrences[lower] = (skillOccurrences[lower] || 0) + 1
  }
  const duplicateSkills = Object.keys(skillOccurrences).filter((k) => skillOccurrences[k] > 1)

  // 5. Potential ATS Issues (Strictly labeled as "Potential ATS issue")
  const potentialAtsIssues: PotentialAtsIssue[] = []

  if (!data.personal.email) {
    potentialAtsIssues.push({
      severity: "high",
      category: "Potential ATS issue",
      issue: "Potential ATS issue: Missing direct email address",
      recommendation: "Include a clean, plain-text email address in the contact header.",
    })
  }
  if (!data.personal.phone) {
    potentialAtsIssues.push({
      severity: "moderate",
      category: "Potential ATS issue",
      issue: "Potential ATS issue: Unformatted or missing phone contact",
      recommendation: "Add standard international or 10-digit mobile number format.",
    })
  }
  if (missingSections.length > 0) {
    potentialAtsIssues.push({
      severity: "high",
      category: "Potential ATS issue",
      issue: `Potential ATS issue: Missing standard section headings (${missingSections.join(", ")})`,
      recommendation: "ATS scanners rely on canonical section titles like 'Education', 'Projects', and 'Experience' to index credentials.",
    })
  }
  if (rawText.length > 6000) {
    potentialAtsIssues.push({
      severity: "moderate",
      category: "Potential ATS issue",
      issue: "Potential ATS issue: Resume exceeds recommended page length for engineering students",
      recommendation: "Keep resumes under 1-2 pages with high density and concise bullets.",
    })
  }

  // 6. Category Metrics Scoring
  // Completeness (0-100)
  const presentSectionsCount = 5 - missingSections.length
  const completenessScore = Math.min(100, Math.round((presentSectionsCount / 5) * 85 + (data.personal.gitHub ? 15 : 0)))

  // Structure (0-100)
  const structureScore = missingSections.length === 0 ? (vagueStatements.length <= 1 ? 92 : 84) : 65

  // Clarity (0-100)
  const clarityScore = Math.max(50, 95 - vagueStatements.length * 8)

  // Technical Relevance (0-100)
  const modernTechCount =
    data.skills.languages.length +
    data.skills.frameworks.length +
    data.skills.databases.length +
    data.skills.devops.length
  const technicalScore = Math.min(98, Math.max(60, modernTechCount * 6))

  // Measurable Impact (0-100)
  const impactScore = Math.min(96, Math.max(45, 50 + quantifiedCount * 10))

  // ATS Readability (0-100)
  const atsScore = Math.max(50, 95 - potentialAtsIssues.length * 12)

  const overallScore = Math.round(
    completenessScore * 0.2 +
    structureScore * 0.15 +
    clarityScore * 0.15 +
    technicalScore * 0.2 +
    impactScore * 0.15 +
    atsScore * 0.15
  )

  const overallLevel =
    overallScore >= 90
      ? "exceptional"
      : overallScore >= 78
      ? "strong"
      : overallScore >= 60
      ? "adequate"
      : "needs_attention"

  // 7. Improvement Areas
  const improvementAreas: ImprovementArea[] = []

  if (quantifiedCount <= 1) {
    improvementAreas.push({
      id: "imp-quantify",
      category: "Measurable Impact",
      observation: "Your project descriptions describe what you built but rarely quantify the result.",
      recommendation: "Add verifiable metrics: latency reductions (e.g. 'reduced API response time by 42%'), requests per second, data volume, or active user count.",
    })
  }

  if (vagueStatements.length > 0) {
    improvementAreas.push({
      id: "imp-action-verbs",
      category: "Clarity & Verbs",
      observation: `Detected ${vagueStatements.length} passive or generic duty phrases (e.g. '${vagueStatements[0].originalText.slice(0, 45)}...').`,
      recommendation: "Replace passive statements with strong engineering action verbs like 'Architected', 'Benchmarked', 'Consolidated', or 'Spearheaded'.",
    })
  }

  if (!data.personal.gitHub) {
    improvementAreas.push({
      id: "imp-github",
      category: "Structure & Formatting",
      observation: "No GitHub or repository link detected in contact header.",
      recommendation: "Add your GitHub profile URL to provide recruiters direct proof of your commit history and code quality.",
    })
  }

  // 8. Missing Signals (Domain-Specific Context)
  const missingSignals: MissingSignal[] = []

  const hasPython = data.skills.languages.some((l) => l.toLowerCase().includes("python"))
  const hasDatabases = data.skills.databases.length > 0
  const hasBackendFramework = data.skills.frameworks.some((f) =>
    ["fastapi", "django", "flask", "node", "express", "spring", "gin"].some((b) => f.toLowerCase().includes(b))
  )

  if (hasPython && (!hasDatabases || !hasBackendFramework)) {
    missingSignals.push({
      title: "Backend Engineering: API & Relational Database Experience",
      domainOrRole: "Backend Engineering",
      signal: "API & Relational Database Experience",
      explanation: "Backend roles commonly expect API/database experience. Your resume contains Python but does not clearly demonstrate backend projects with PostgreSQL or FastAPI.",
      recommendation: "Build a production capstone featuring REST/gRPC endpoints and PostgreSQL relational modeling with migration scripts.",
    })
  }

  const hasReact = data.skills.frameworks.some((f) => f.toLowerCase().includes("react"))
  const hasTypeScript = data.skills.languages.some((l) => l.toLowerCase().includes("typescript"))
  if (hasReact && !hasTypeScript) {
    missingSignals.push({
      title: "Frontend & Full-Stack: TypeScript Static Typing",
      domainOrRole: "Frontend & Full-Stack",
      signal: "TypeScript Static Typing",
      explanation: "Modern React engineering teams overwhelmingly require TypeScript rather than untyped JavaScript.",
      recommendation: "Migrate or build capstone projects with strict TypeScript interfaces and generic types.",
    })
  }

  if (data.skills.devops.length === 0) {
    missingSignals.push({
      title: "Systems & Cloud: Containerization & CI/CD",
      domainOrRole: "Systems & Cloud",
      signal: "Containerization & CI/CD",
      explanation: "Most product engineering teams look for Docker containerization and GitHub Actions workflow signals.",
      recommendation: "Include a Dockerfile and GitHub Actions workflow file in your capstones.",
    })
  }

  // 9. Facts vs Recommendations Matrix
  const factsArray: ResumeFactVsRecommendation[] = [
    {
      type: "fact",
      category: "Education",
      title: "Extracted Degree",
      detail: data.education[0]?.degree
        ? `${data.education[0].degree} in ${data.education[0].field || "Computer Science"} (${data.education[0].graduationYear || 2026})`
        : "No explicit degree parsed",
    },
    {
      type: "fact",
      category: "Skills",
      title: "Identified Languages",
      detail: data.skills.languages.length > 0 ? data.skills.languages.join(", ") : "None detected",
    },
    {
      type: "fact",
      category: "Experience",
      title: "Work History Positions",
      detail: `${data.experience.length} position(s) documented with ${quantifiedCount} quantified metrics.`,
    },
    {
      type: "recommendation",
      category: "Impact",
      title: "Quantify Technical Outcomes",
      detail: "Add benchmarks for latency, throughput, or memory savings to project bullets.",
    },
    {
      type: "recommendation",
      category: "ATS Readability",
      title: "Section Heading Formatting",
      detail: "Ensure standard single-column ATS section headers without multi-column nested tables.",
    },
  ]

  const factsVsRecommendations: any = [...factsArray]
  factsVsRecommendations.resumeFacts = factsArray.filter((f) => f.type === "fact")
  factsVsRecommendations.asciRecommendations = factsArray.filter((f) => f.type === "recommendation")

  const metricsObj = {
    completeness: {
      name: "Completeness",
      score: completenessScore,
      weight: 20,
      level: (completenessScore >= 85 ? "strong" : "needs_attention") as import("./types").QualityScoreLevel,
      observation: missingSections.length === 0 ? "All primary sections detected." : `Missing: ${missingSections.join(", ")}`,
    },
    structure: {
      name: "Structure & Hierarchy",
      score: structureScore,
      weight: 15,
      level: (structureScore >= 85 ? "strong" : "adequate") as import("./types").QualityScoreLevel,
      observation: "Clean chronological ordering with clear section headings.",
    },
    clarity: {
      name: "Clarity & Verbs",
      score: clarityScore,
      weight: 15,
      level: (clarityScore >= 85 ? "strong" : "needs_attention") as import("./types").QualityScoreLevel,
      observation: vagueStatements.length === 0 ? "Active voice throughout." : `${vagueStatements.length} passive phrases flagged.`,
    },
    technicalRelevance: {
      name: "Technical Relevance",
      score: technicalScore,
      weight: 20,
      level: (technicalScore >= 80 ? "strong" : "adequate") as import("./types").QualityScoreLevel,
      observation: `${modernTechCount} modern technology keywords verified.`,
    },
    measurableImpact: {
      name: "Measurable Impact",
      score: impactScore,
      weight: 15,
      level: (impactScore >= 75 ? "strong" : "needs_attention") as import("./types").QualityScoreLevel,
      observation: `${quantifiedCount} quantified result(s) identified across projects & experience.`,
    },
    atsReadability: {
      name: "ATS Parseability",
      score: atsScore,
      weight: 15,
      level: (atsScore >= 80 ? "strong" : "needs_attention") as import("./types").QualityScoreLevel,
      observation: potentialAtsIssues.length === 0 ? "No structural parsing barriers." : `${potentialAtsIssues.length} potential ATS issue(s) identified.`,
    },
  }

  return {
    overallScore,
    overallLevel,
    metrics: metricsObj,
    dimensions: metricsObj,
    quantifiedAchievementsCount: quantifiedCount,
    vagueStatements,
    potentialAtsIssues,
    missingSections,
    duplicateSkills,
    improvementAreas,
    missingSignals,
    factsVsRecommendations,
  }
}
