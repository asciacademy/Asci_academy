/**
 * Keyword & Job Match Intelligence Engine
 * Honest, evidence-based keyword analysis that avoids keyword stuffing.
 */

import type { ResumeDocument } from "@/types/resume"
import type { JobTarget, JobMatchReport, CategorizedKeyword } from "@/types/job"

/**
 * Normalizes text for lenient keyword matching
 */
function clean(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9+#]/g, "")
}

function words(str: string): string[] {
  return str
    .toLowerCase()
    .split(/[^a-z0-9+#]+/)
    .filter((w) => w.length > 1)
}

/**
 * Searches resume text and categorizes evidence depth
 */
function findKeywordEvidence(
  keyword: string,
  doc: ResumeDocument
): { status: "Matched" | "Weak Evidence" | "Missing"; context?: string } {
  const normKw = clean(keyword)
  const kwWords = words(keyword)

  const textContainsKw = (text: string): boolean => {
    const normText = clean(text)
    if (normText.includes(normKw)) return true
    if (kwWords.length > 1 && kwWords.every((w) => normText.includes(w))) return true
    return false
  }

  // 1. Check in work experience (company, role, technologies, bullets)
  for (const exp of doc.experience) {
    const expText = `${exp.company} ${exp.role} ${exp.technologies.join(" ")}`
    if (textContainsKw(expText)) {
      return {
        status: "Matched",
        context: `Evidenced in work experience at ${exp.company} (${exp.role})`,
      }
    }
    for (const b of exp.bullets) {
      if (textContainsKw(b.text)) {
        return {
          status: "Matched",
          context: `Demonstrated in work bullet at ${exp.company}: "${b.text.slice(0, 65)}..."`,
        }
      }
    }
  }

  // 2. Check in engineering projects (name, context, technologies, bullets)
  for (const proj of doc.projects) {
    const projText = `${proj.name} ${proj.context} ${proj.technologies.join(" ")} ${proj.impactMetric || ""}`
    if (textContainsKw(projText)) {
      return {
        status: "Matched",
        context: `Implemented in engineering project "${proj.name}"`,
      }
    }
    for (const b of proj.bullets) {
      if (textContainsKw(b.text)) {
        return {
          status: "Matched",
          context: `Demonstrated in project "${proj.name}" bullet: "${b.text.slice(0, 65)}..."`,
        }
      }
    }
  }

  // 3. Check in certifications & education coursework
  for (const cert of doc.certifications) {
    if (textContainsKw(`${cert.name} ${cert.issuer}`)) {
      return {
        status: "Matched",
        context: `Validated by credential "${cert.name}" from ${cert.issuer}`,
      }
    }
  }

  for (const edu of doc.education) {
    const eduText = `${edu.degree} ${edu.field} ${edu.coursework.join(" ")} ${edu.honours.join(" ")}`
    if (textContainsKw(eduText)) {
      return {
        status: "Matched",
        context: `Covered in university curriculum at ${edu.institution} (${edu.field})`,
      }
    }
  }

  // 4. Check in technical skills list
  for (const cat of doc.skills) {
    for (const s of cat.skills) {
      if (textContainsKw(s) || clean(s) === normKw) {
        // If it also appears in summary or repo, promote to Matched
        if (textContainsKw(doc.summary) || textContainsKw(doc.contact.github || "")) {
          return {
            status: "Matched",
            context: `Listed in ${cat.categoryName} and affirmed in engineering summary.`,
          }
        }
        return {
          status: "Matched",
          context: `Explicitly listed under ${cat.categoryName} skill taxonomy.`,
        }
      }
    }
  }

  // 5. Check in summary
  if (textContainsKw(doc.summary)) {
    return {
      status: "Weak Evidence",
      context: "Referenced in Professional Summary, but missing dedicated project implementation proof.",
    }
  }

  // 6. Check open source or leadership
  for (const os of doc.openSource) {
    if (textContainsKw(`${os.repo} ${os.contributions}`)) {
      return {
        status: "Matched",
        context: `Demonstrated in open-source repository ${os.repo}`,
      }
    }
  }

  // 7. Missing
  return {
    status: "Missing",
  }
}

export function analyzeJobMatch(doc: ResumeDocument, job: JobTarget): JobMatchReport {
  const matchedKeywords: CategorizedKeyword[] = []
  const missingKeywords: CategorizedKeyword[] = []
  const weakEvidenceKeywords: CategorizedKeyword[] = []

  let matchedRequiredPoints = 0
  let matchedPreferredPoints = 0
  let matchedConceptsPoints = 0

  // 1. Process Required Skills
  for (const kw of job.requiredSkills) {
    const evidence = findKeywordEvidence(kw, doc)
    const item: CategorizedKeyword = {
      id: `req-${clean(kw)}`,
      name: kw,
      category: "Required",
      evidence: evidence.status,
      contextFound: evidence.context,
      importance: "High",
      recommendation:
        evidence.status === "Matched"
          ? `Strongly supported in your engineering credentials.`
          : evidence.status === "Weak Evidence"
          ? `You list ${kw} in skills, but top recruiters look for measurable project implementations.`
          : `Only add ${kw} if you have genuinely worked with it. Avoid keyword stuffing without proof.`,
      actionableStep:
        evidence.status === "Missing"
          ? `Add genuine project proof or academic coursework covering ${kw}.`
          : undefined,
    }

    if (evidence.status === "Matched") {
      matchedRequiredPoints += 1
      matchedKeywords.push(item)
    } else if (evidence.status === "Weak Evidence") {
      matchedRequiredPoints += 0.5
      weakEvidenceKeywords.push(item)
    } else {
      missingKeywords.push(item)
    }
  }

  // 2. Process Preferred Skills
  for (const kw of job.preferredSkills) {
    const evidence = findKeywordEvidence(kw, doc)
    const item: CategorizedKeyword = {
      id: `pref-${clean(kw)}`,
      name: kw,
      category: "Preferred",
      evidence: evidence.status,
      contextFound: evidence.context,
      importance: "Medium",
      recommendation:
        evidence.status === "Matched"
          ? `Valuable competitive differentiator for ${job.company}.`
          : evidence.status === "Weak Evidence"
          ? `Present as a keyword; consider pairing with a metric or toolchain detail.`
          : `Only add ${kw} if you have hands-on familiarity. Recommended competitive advantage without keyword stuffing.`,
    }

    if (evidence.status === "Matched") {
      matchedPreferredPoints += 1
      matchedKeywords.push(item)
    } else if (evidence.status === "Weak Evidence") {
      matchedPreferredPoints += 0.5
      weakEvidenceKeywords.push(item)
    } else {
      missingKeywords.push(item)
    }
  }

  // 3. Process Technical Concepts
  for (const kw of job.technicalConcepts) {
    const evidence = findKeywordEvidence(kw, doc)
    const item: CategorizedKeyword = {
      id: `concept-${clean(kw)}`,
      name: kw,
      category: "Technical Concept",
      evidence: evidence.status,
      contextFound: evidence.context,
      importance: "High",
      recommendation:
        evidence.status === "Matched"
          ? `Demonstrates senior architectural rigor.`
          : `Core conceptual signal for ${job.title} at ${job.company}.`,
    }

    if (evidence.status === "Matched") {
      matchedConceptsPoints += 1
      matchedKeywords.push(item)
    } else if (evidence.status === "Weak Evidence") {
      matchedConceptsPoints += 0.5
      weakEvidenceKeywords.push(item)
    } else {
      missingKeywords.push(item)
    }
  }

  // 4. Process Domain Terms
  for (const kw of job.domainTerms) {
    const evidence = findKeywordEvidence(kw, doc)
    const item: CategorizedKeyword = {
      id: `domain-${clean(kw)}`,
      name: kw,
      category: "Domain",
      evidence: evidence.status,
      contextFound: evidence.context,
      importance: "Medium",
      recommendation:
        evidence.status === "Matched"
          ? `Contextual terminology aligned with ${job.company} engineering teams.`
          : `Contextual domain signal. Use naturally in bullet descriptions.`,
    }

    if (evidence.status === "Matched") {
      matchedKeywords.push(item)
    } else if (evidence.status === "Weak Evidence") {
      weakEvidenceKeywords.push(item)
    } else {
      missingKeywords.push(item)
    }
  }

  // Calculate percentages
  const reqPct =
    job.requiredSkills.length > 0
      ? Math.round((matchedRequiredPoints / job.requiredSkills.length) * 100)
      : 100
  const prefPct =
    job.preferredSkills.length > 0
      ? Math.round((matchedPreferredPoints / job.preferredSkills.length) * 100)
      : 100
  const concPct =
    job.technicalConcepts.length > 0
      ? Math.round((matchedConceptsPoints / job.technicalConcepts.length) * 100)
      : 100

  // Composite match score: 55% required skills, 25% technical concepts, 20% preferred
  const overallScore = Math.min(
    98,
    Math.max(45, Math.round(reqPct * 0.55 + concPct * 0.25 + prefPct * 0.20))
  )

  const assessment: "Strong Match" | "Moderate Match" | "Gaps Detected" =
    overallScore >= 80
      ? "Strong Match"
      : overallScore >= 65
      ? "Moderate Match"
      : "Gaps Detected"

  const keyRecommendations: string[] = []
  if (missingKeywords.some((k) => k.category === "Required")) {
    const missingReq = missingKeywords
      .filter((k) => k.category === "Required")
      .map((k) => k.name)
      .slice(0, 3)
      .join(", ")
    keyRecommendations.push(
      `Target role requires ${missingReq}. If you have built projects with these, add verifiable evidence.`
    )
  }
  if (weakEvidenceKeywords.length > 0) {
    const weakNames = weakEvidenceKeywords.slice(0, 2).map((k) => k.name).join(" and ")
    keyRecommendations.push(
      `Provide implementation context for ${weakNames} rather than only listing them in your skills section.`
    )
  }

  return {
    targetJob: job,
    matchScore: overallScore,
    overallAssessment: assessment,
    matchedKeywords,
    missingKeywords,
    weakEvidenceKeywords,
    requiredSkillsMatchPercent: reqPct,
    preferredSkillsMatchPercent: prefPct,
    technicalConceptsMatchPercent: concPct,
    keyRecommendations,
  }
}
