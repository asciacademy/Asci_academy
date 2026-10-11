/**
 * Recommendation Prioritization Engine
 * Decision-support algorithm: Rank = (Impact × Relevance × Confidence) / Effort
 * Emits actionable recommendations with problem, why it matters, evidence, and clear human-guided fixes.
 */

import type { ResumeDocument } from "@/types/resume"
import type { JobMatchReport } from "@/types/job"
import type { ATSCompatibilityReport } from "@/types/ats"
import type { PrioritizedRecommendation } from "@/types/recommendation"

export function generatePrioritizedRecommendations(
  doc: ResumeDocument,
  atsReport: ATSCompatibilityReport,
  jobMatch?: JobMatchReport
): {
  top3: PrioritizedRecommendation[]
  allRecommendations: PrioritizedRecommendation[]
} {
  const recommendations: PrioritizedRecommendation[] = []

  // 1. Check for unquantified project bullets
  const unquantifiedProjectBullets: { projId: string; projName: string; bulletId: string; text: string }[] = []
  const metricRegex = /\b(\d+[%xXkKMmBbpP]|\d+\.\d+[%xXkKMm]|\$\d+|\d+\+?\s*(users|requests|ms|qps|iops|tps|sec|days|engineers|services))\b/i

  for (const proj of doc.projects) {
    for (const b of proj.bullets) {
      if (!metricRegex.test(b.text)) {
        unquantifiedProjectBullets.push({
          projId: proj.id,
          projName: proj.name,
          bulletId: b.id,
          text: b.text,
        })
      }
    }
  }

  if (unquantifiedProjectBullets.length > 0) {
    const candidate = unquantifiedProjectBullets[0]
    recommendations.push({
      id: "rec-quantify-projects",
      rank: 1,
      title: "Add measurable impact to project bullets",
      priority: "HIGH IMPACT",
      impact: "High",
      effort: "Low",
      confidence: "Very High",
      scoreValue: (3 * 3 * 3) / 1, // 27
      category: "Quantified Impact",
      problem: `Project bullet in "${candidate.projName}" describes what was built but lacks measurable scale or outcome metrics.`,
      whyItMatters:
        "Top engineering recruiters scan for engineering scale (latency reductions, request throughput, test coverage, dataset size) to gauge real-world complexity.",
      evidence: `Current wording: "${candidate.text.slice(0, 75)}..." (No metrics detected).`,
      suggestedAction:
        "Provide real benchmark numbers: How many requests per second? What was the percentage latency drop or memory reduction?",
      expectedEffect: "Directly improves Quantified Impact score (+12 pts) and recruiter scan dwell time.",
      targetSection: "projects",
      targetItemId: candidate.projId,
      targetBulletId: candidate.bulletId,
      quickActionLabel: "Add Metric",
      suggestedBulletRewrite: {
        original: candidate.text,
        suggested: candidate.text, // Never fabricate numbers!
        rationale: "We cannot fabricate metrics for you. Provide your real benchmark scale or keep qualitative.",
        missingProofPrompt: "Enter your real measurement (e.g., 'reduced API response latency by 42%', 'sustained 10K+ req/sec', or 'tested across 1,000 simulated nodes'):",
      },
    })
  }

  // 2. Check for missing high-priority target role keywords
  if (jobMatch && jobMatch.missingKeywords.some((k) => k.category === "Required")) {
    const missingReq = jobMatch.missingKeywords.filter((k) => k.category === "Required")[0]
    recommendations.push({
      id: `rec-missing-req-${missingReq.name.toLowerCase()}`,
      rank: 2,
      title: `Demonstrate evidence for required skill: ${missingReq.name}`,
      priority: "HIGH IMPACT",
      impact: "High",
      effort: "Medium",
      confidence: "High",
      scoreValue: (3 * 3 * 2) / 2, // 9
      category: "Keyword Alignment",
      problem: `The target role (${jobMatch.targetJob.title} at ${jobMatch.targetJob.company}) explicitly requires ${missingReq.name}, which was not detected in your resume.`,
      whyItMatters:
        "Automated ATS parsers and engineering hiring managers evaluate required competencies first when shortlisting applicants.",
      evidence: `Keyword "${missingReq.name}" is absent from your skills, experience, and projects.`,
      suggestedAction: `Only add ${missingReq.name} if you have genuine academic or project experience with it. If you have used it, add it to your Technical Skills or reference it in an active project bullet.`,
      expectedEffect: "Increases Job Match score and ensures the resume clears automated recruiter qualification filters.",
      targetSection: "skills",
      quickActionLabel: "Review",
    })
  }

  // 3. Strengthen testing & reliability methodology
  const allBulletTexts = [
    ...doc.experience.flatMap((e) => e.bullets.map((b) => b.text.toLowerCase())),
    ...doc.projects.flatMap((p) => p.bullets.map((b) => b.text.toLowerCase())),
  ]
  const hasTestingMention = allBulletTexts.some((t) =>
    t.includes("test") || t.includes("benchmark") || t.includes("regression") || t.includes("jepsen") || t.includes("ci/cd")
  )

  if (!hasTestingMention) {
    recommendations.push({
      id: "rec-testing-methodology",
      rank: 3,
      title: "Incorporate testing and verification methodology",
      priority: "MEDIUM",
      impact: "Medium",
      effort: "Low",
      confidence: "High",
      scoreValue: (2 * 3 * 2) / 1, // 12
      category: "Testing & Reliability",
      problem: "No automated testing, chaos testing, or benchmarking methodologies are highlighted in your bullet points.",
      whyItMatters:
        "Tier 1 engineering companies (Google, Stripe, Meta) prioritize engineers who write rigorous tests and prevent production outages.",
      evidence: "Absence of test frameworks (unit tests, integration suites, fuzz testing, CI/CD pipelines).",
      suggestedAction: "Mention how you verified your system (e.g., 'Validated with automated regression suites maintaining 85%+ branch coverage').",
      expectedEffect: "Raises Technical Depth score (+8 pts) and demonstrates production engineering discipline.",
      targetSection: "experience",
      quickActionLabel: "Review",
    })
  }

  // 4. ATS Technology tag serialization risk
  const techTagRisk = atsReport.formattingRisks.find((r) => r.id === "risk-tech-tags" && r.detected)
  if (techTagRisk) {
    recommendations.push({
      id: "rec-ats-tech-tags",
      rank: 4,
      title: "Optimize project technology tags for parser compatibility",
      priority: "MEDIUM",
      impact: "Medium",
      effort: "Low",
      confidence: "High",
      scoreValue: (2 * 2 * 2) / 1, // 8
      category: "ATS Formatting Risk",
      problem: "Certain project entries list long technology strings without explicit separators.",
      whyItMatters:
        "Older resume parsers can misinterpret comma-delimited strings as prose sentences rather than indexing individual skills.",
      evidence: "Project technology lists contain 5+ tools in a single line.",
      suggestedAction: "Format project technology stacks consistently under standard comma or bullet delimiters.",
      expectedEffect: "Eliminates potential ATS parsing warning and guarantees clean tool indexing.",
      targetSection: "projects",
      quickActionLabel: "Fix Now",
    })
  }

  // 5. Professional Summary Conciseness
  if (doc.summary.length > 280) {
    recommendations.push({
      id: "rec-summary-conciseness",
      rank: 5,
      title: "Condense Professional Summary to 2 impactful lines",
      priority: "POLISH",
      impact: "Medium",
      effort: "Low",
      confidence: "High",
      scoreValue: (2 * 2 * 2) / 1, // 8
      category: "Summary Clarity",
      problem: `Professional Summary is currently ${doc.summary.length} characters (~4-5 lines).`,
      whyItMatters:
        "Recruiters spend 6–8 seconds on initial scans. Lengthy summaries push high-impact work experience down the page.",
      evidence: `Summary length exceeds the recommended 2-3 line executive threshold.`,
      suggestedAction: "Distill summary to your core identity, primary tech stack (Go/Rust/Distributed Systems), and single most impressive scale metric.",
      expectedEffect: "Improves visual hierarchy and ensures experience section begins above the fold.",
      targetSection: "summary",
      quickActionLabel: "Review",
    })
  }

  // Sort recommendations by scoreValue descending
  const sorted = [...recommendations].sort((a, b) => b.scoreValue - a.scoreValue)

  // Re-index ranks
  sorted.forEach((item, idx) => {
    item.rank = idx + 1
  })

  return {
    top3: sorted.slice(0, 3),
    allRecommendations: sorted,
  }
}
