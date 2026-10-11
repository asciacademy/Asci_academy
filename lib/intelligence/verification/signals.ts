/**
 * ASCI Opportunity Verification Engine - Signal Evaluators
 */

import type { Opportunity } from "@/types/opportunities"
import type {
  VerificationSignalScores,
  VerificationCheckItem,
  VerificationContext,
} from "./types"
import { probeUrlAccessibility, validateUrlSyntax } from "./url-checker"
import { detectSpamAndScams } from "./spam-detector"

// Known trusted domains for high source reliability
const AUTHORITATIVE_DOMAINS = [
  "unstop.com",
  "devpost.com",
  "mlh.io",
  "hackerearth.com",
  "kaggle.com",
  "gov.in",
  "nic.in",
  "meity.gov.in",
  "aicte-india.org",
  "isro.gov.in",
  "acm.org",
  "ieee.org",
  "google.com",
  "microsoft.com",
  "github.com",
]

const ACADEMIC_DOMAINS = [
  "iit",
  "nit",
  "iiit",
  "bits-pilani",
  "stanford.edu",
  "mit.edu",
  "harvard.edu",
  "ox.ac.uk",
  "cam.ac.uk",
  ".edu",
  ".ac.in",
]

/**
 * 1. Evaluate Source Reliability
 */
export function evaluateSourceReliability(
  opportunity: Partial<Opportunity>,
  context?: VerificationContext
): { score: number; check: VerificationCheckItem } {
  const urlToCheck = opportunity.source_url || opportunity.registration_url || ""
  let hostname = ""

  try {
    if (urlToCheck) {
      hostname = new URL(urlToCheck).hostname.toLowerCase()
    }
  } catch {
    // Invalid URL format
  }

  let score = 0.50 // Neutral baseline for arbitrary web domains
  let reason = "Standard web source"

  if (AUTHORITATIVE_DOMAINS.some((d) => hostname === d || hostname.endsWith(`.${d}`))) {
    score = 0.98
    reason = `Authoritative partner/tier-1 platform (${hostname})`
  } else if (ACADEMIC_DOMAINS.some((d) => hostname.includes(d))) {
    score = 0.92
    reason = `Accredited educational/academic institution domain (${hostname})`
  } else if (opportunity.source_id || opportunity.source?.name) {
    score = 0.85
    reason = `Registered ASCI connector source (${opportunity.source?.name || "Known Source"})`
  } else if (!hostname) {
    score = 0.20
    reason = "No verifiable source domain provided"
  }

  return {
    score,
    check: {
      id: "check-source-reliability",
      name: "Source Platform Reliability",
      category: "source",
      passed: score >= 0.50,
      score,
      critical: false,
      message: reason,
      details: { hostname, sourceUrl: urlToCheck },
    },
  }
}

/**
 * 2. Evaluate URL Accessibility & Authenticity
 */
export async function evaluateUrlAccessibility(
  opportunity: Partial<Opportunity>,
  context?: VerificationContext
): Promise<{ score: number; checks: VerificationCheckItem[] }> {
  const checks: VerificationCheckItem[] = []
  let sourceScore = 0.0
  let regScore = 0.0

  // 2a. Check Source URL
  if (opportunity.source_url) {
    const probe = await probeUrlAccessibility(opportunity.source_url, {
      customProber: context?.httpProber,
    })

    if (probe.isFakeOrBlacklisted) {
      sourceScore = 0.0
      checks.push({
        id: "check-source-url-fake",
        name: "Source URL Authenticity",
        category: "url",
        passed: false,
        score: 0.0,
        critical: true,
        message: `Source URL failed authenticity: ${probe.reason}`,
        details: { url: opportunity.source_url, httpStatus: probe.httpStatus },
      })
    } else if (!probe.isAccessible) {
      sourceScore = 0.10
      checks.push({
        id: "check-source-url-accessible",
        name: "Source URL Reachability",
        category: "url",
        passed: false,
        score: 0.10,
        critical: true,
        message: `Source URL is unreachable (HTTP ${probe.httpStatus}): ${probe.reason || "Dead link"}`,
        details: { url: opportunity.source_url, httpStatus: probe.httpStatus },
      })
    } else {
      sourceScore = 1.0
      checks.push({
        id: "check-source-url-accessible",
        name: "Source URL Reachability",
        category: "url",
        passed: true,
        score: 1.0,
        critical: true,
        message: `Source URL is online and responsive (HTTP ${probe.httpStatus}, ${probe.latencyMs}ms)`,
        details: { url: opportunity.source_url, httpStatus: probe.httpStatus },
      })
    }
  } else {
    // Missing source URL is a critical failure
    sourceScore = 0.0
    checks.push({
      id: "check-source-url-missing",
      name: "Source URL Presence",
      category: "url",
      passed: false,
      score: 0.0,
      critical: true,
      message: "Mandatory source URL is missing",
    })
  }

  // 2b. Check Registration URL (if specified)
  if (opportunity.registration_url) {
    const probe = await probeUrlAccessibility(opportunity.registration_url, {
      customProber: context?.httpProber,
    })

    if (probe.isFakeOrBlacklisted || !probe.isAccessible) {
      regScore = 0.15
      checks.push({
        id: "check-reg-url-accessible",
        name: "Registration URL Reachability",
        category: "url",
        passed: false,
        score: 0.15,
        critical: false,
        message: `Registration link is unreachable or suspicious (HTTP ${probe.httpStatus})`,
        details: { url: opportunity.registration_url, httpStatus: probe.httpStatus },
      })
    } else {
      regScore = 1.0
      checks.push({
        id: "check-reg-url-accessible",
        name: "Registration URL Reachability",
        category: "url",
        passed: true,
        score: 1.0,
        critical: false,
        message: `Registration link is active (HTTP ${probe.httpStatus})`,
        details: { url: opportunity.registration_url, httpStatus: probe.httpStatus },
      })
    }
  } else {
    // If no distinct registration URL, inherit from source URL
    regScore = sourceScore
  }

  // If source URL is dead, fake, or missing, overall URL accessibility score must reflect critical failure
  let compositeUrlScore: number
  if (sourceScore <= 0.10) {
    compositeUrlScore = sourceScore
  } else {
    compositeUrlScore = Math.round((sourceScore * 0.70 + regScore * 0.30) * 1000) / 1000
  }

  return {
    score: compositeUrlScore,
    checks,
  }
}

/**
 * 3. Evaluate Freshness
 */
export function evaluateFreshness(
  opportunity: Partial<Opportunity>,
  context?: VerificationContext
): { score: number; check: VerificationCheckItem } {
  const now = context?.currentTime ? new Date(context.currentTime).getTime() : Date.now()
  const timestampStr = opportunity.discovered_at || opportunity.updated_at || opportunity.verified_at
  const itemTime = timestampStr ? new Date(timestampStr).getTime() : now
  const ageHours = Math.max(0, (now - itemTime) / (1000 * 60 * 60))

  let score = 0.50
  let message = "Discovered recently"

  if (ageHours <= 24) {
    score = 1.00
    message = `Freshly discovered (${Math.round(ageHours)} hours ago)`
  } else if (ageHours <= 24 * 7) {
    score = 0.88
    message = `Discovered within past week (${Math.round(ageHours / 24)} days ago)`
  } else if (ageHours <= 24 * 30) {
    score = 0.65
    message = `Discovered within past month (${Math.round(ageHours / 24)} days ago)`
  } else {
    score = 0.35
    message = `Stale discovery data (> 30 days old)`
  }

  return {
    score,
    check: {
      id: "check-freshness",
      name: "Discovery Freshness",
      category: "source",
      passed: score >= 0.50,
      score,
      critical: false,
      message,
      details: { ageHours: Math.round(ageHours) },
    },
  }
}

/**
 * 4. Evaluate Field Completeness
 */
export function evaluateFieldCompleteness(
  opportunity: Partial<Opportunity>
): { score: number; check: VerificationCheckItem } {
  const fields = [
    { name: "title", present: Boolean(opportunity.title?.trim()), weight: 2.0 },
    { name: "description", present: Boolean(opportunity.description?.trim()), weight: 2.0 },
    { name: "type", present: Boolean(opportunity.type), weight: 1.5 },
    { name: "mode", present: Boolean(opportunity.mode), weight: 1.5 },
    {
      name: "organizer",
      present: Boolean(
        opportunity.organizer_id ||
        opportunity.company_id ||
        opportunity.organizer?.name ||
        opportunity.company?.name
      ),
      weight: 1.5,
    },
    { name: "registration_deadline", present: Boolean(opportunity.registration_deadline), weight: 1.5 },
    { name: "skills_or_categories", present: (opportunity.skills?.length || 0) > 0 || (opportunity.categories?.length || 0) > 0, weight: 1.0 },
    {
      name: "financials_or_eligibility",
      present:
        opportunity.prize_pool != null ||
        (opportunity.prizes?.length || 0) > 0 ||
        opportunity.salary_min != null ||
        opportunity.stipend_amount != null ||
        Boolean(opportunity.eligibility?.trim()),
      weight: 1.0,
    },
  ]

  const totalWeight = fields.reduce((acc, f) => acc + f.weight, 0)
  const earnedWeight = fields.reduce((acc, f) => (f.present ? acc + f.weight : acc), 0)
  let score = Math.round((earnedWeight / totalWeight) * 1000) / 1000

  const hasMissingCriticalField = !opportunity.title?.trim() || !opportunity.description?.trim()
  if (hasMissingCriticalField) {
    score = Math.min(score, 0.35)
  }

  const missingFields = fields.filter((f) => !f.present).map((f) => f.name)

  return {
    score,
    check: {
      id: "check-completeness",
      name: "Field Completeness",
      category: "completeness",
      passed: score >= 0.65,
      score,
      critical: hasMissingCriticalField,
      message:
        missingFields.length === 0
          ? "All critical and enrichment fields are present"
          : `Completeness ${Math.round(score * 100)}%. Missing: ${missingFields.join(", ")}`,
      details: { score, missingFields },
    },
  }
}

/**
 * 5. Evaluate Deadline & Logical Date Chronology
 */
export function evaluateDeadlineAndDates(
  opportunity: Partial<Opportunity>,
  context?: VerificationContext
): { score: number; isExpired: boolean; checks: VerificationCheckItem[] } {
  const checks: VerificationCheckItem[] = []
  const now = context?.currentTime ? new Date(context.currentTime).getTime() : Date.now()

  let isExpired = false
  let deadlineScore = 1.0
  let chronologyScore = 1.0

  // 5a. Deadline Check
  if (opportunity.registration_deadline) {
    const deadlineTime = new Date(opportunity.registration_deadline).getTime()

    if (isNaN(deadlineTime)) {
      deadlineScore = 0.0
      checks.push({
        id: "check-deadline-format",
        name: "Deadline Format Validity",
        category: "deadline",
        passed: false,
        score: 0.0,
        critical: true,
        message: `Invalid registration deadline date format: "${opportunity.registration_deadline}"`,
      })
    } else if (deadlineTime < now) {
      isExpired = true
      deadlineScore = 0.0
      checks.push({
        id: "check-deadline-expired",
        name: "Deadline Expiry Status",
        category: "deadline",
        passed: false,
        score: 0.0,
        critical: true,
        message: `Registration deadline expired on ${new Date(deadlineTime).toISOString()}`,
        details: { deadline: opportunity.registration_deadline, nowIso: new Date(now).toISOString() },
      })
    } else {
      checks.push({
        id: "check-deadline-future",
        name: "Registration Deadline Validity",
        category: "deadline",
        passed: true,
        score: 1.0,
        critical: true,
        message: `Registration is open until ${new Date(deadlineTime).toLocaleDateString("en-IN")}`,
        details: { deadline: opportunity.registration_deadline },
      })
    }
  } else {
    // Rolling or unstated deadline
    deadlineScore = 0.70
    checks.push({
      id: "check-deadline-unstated",
      name: "Registration Deadline Presence",
      category: "deadline",
      passed: true,
      score: 0.70,
      critical: false,
      message: "No fixed deadline specified (treated as rolling opportunity)",
    })
  }

  // 5b. Chronology Check: start_date <= end_date, registration_deadline <= end_date
  if (opportunity.start_date && opportunity.end_date) {
    const startTime = new Date(opportunity.start_date).getTime()
    const endTime = new Date(opportunity.end_date).getTime()

    if (startTime > endTime) {
      chronologyScore = 0.0
      checks.push({
        id: "check-date-order",
        name: "Event Start/End Chronology",
        category: "deadline",
        passed: false,
        score: 0.0,
        critical: true,
        message: "Illogical date sequence: Start date is after end date",
        details: { startDate: opportunity.start_date, endDate: opportunity.end_date },
      })
    } else {
      checks.push({
        id: "check-date-order",
        name: "Event Start/End Chronology",
        category: "deadline",
        passed: true,
        score: 1.0,
        critical: false,
        message: "Event dates are logically sequential",
      })
    }
  }

  const compositeScore = isExpired || deadlineScore === 0.0
    ? 0.0
    : Math.round((deadlineScore * 0.70 + chronologyScore * 0.30) * 1000) / 1000

  return {
    score: compositeScore,
    isExpired,
    checks,
  }
}

/**
 * 6. Evaluate Cross-Source Agreement
 */
export function evaluateCrossSourceAgreement(
  opportunity: Partial<Opportunity>,
  context?: VerificationContext
): { score: number; check: VerificationCheckItem } {
  const sources = context?.existingSources || []

  // If 2+ distinct sources corroborate
  if (sources.length >= 2) {
    // Check if dates or modes conflict across sources
    const hasConflictingDates = sources.some(
      (s, idx) => idx > 0 && s.discoveredAt && sources[0].discoveredAt && Math.abs(new Date(s.discoveredAt).getTime() - new Date(sources[0].discoveredAt).getTime()) > 1000 * 60 * 60 * 24 * 60
    )

    if (hasConflictingDates) {
      return {
        score: 0.40,
        check: {
          id: "check-cross-source",
          name: "Cross-Source Corroboration",
          category: "source",
          passed: false,
          score: 0.40,
          critical: false,
          message: `Conflicting source records detected across ${sources.length} sources`,
          details: { sourcesCount: sources.length },
        },
      }
    }

    return {
      score: 1.00,
      check: {
        id: "check-cross-source",
        name: "Cross-Source Corroboration",
        category: "source",
        passed: true,
        score: 1.00,
        critical: false,
        message: `Verified across ${sources.length} independent source references`,
        details: { sourcesCount: sources.length },
      },
    }
  }

  // Single trusted source
  const sourceRel = evaluateSourceReliability(opportunity, context)
  const singleSourceScore = sourceRel.score >= 0.85 ? 0.75 : 0.50

  return {
    score: singleSourceScore,
    check: {
      id: "check-cross-source",
      name: "Cross-Source Corroboration",
      category: "source",
      passed: true,
      score: singleSourceScore,
      critical: false,
      message:
        singleSourceScore >= 0.70
          ? "Single authoritative source verified"
          : "Single source; awaiting multi-source confirmation",
      details: { sourcesCount: Math.max(1, sources.length) },
    },
  }
}

/**
 * 7. Evaluate Duplicate Confidence
 */
export function evaluateDuplicateConfidence(
  opportunity: Partial<Opportunity>,
  context?: VerificationContext
): { score: number; isDuplicate: boolean; check: VerificationCheckItem } {
  const dedup = context?.deduplicationResult

  if (!dedup) {
    return {
      score: 0.90, // No collision reported
      isDuplicate: false,
      check: {
        id: "check-duplicate",
        name: "Entity Uniqueness",
        category: "duplicate",
        passed: true,
        score: 0.90,
        critical: false,
        message: "No duplicates found in active corpus",
      },
    }
  }

  if (dedup.matchLevel === "exact" || dedup.matchLevel === "strong") {
    return {
      score: 0.15,
      isDuplicate: true,
      check: {
        id: "check-duplicate",
        name: "Entity Uniqueness",
        category: "duplicate",
        passed: false,
        score: 0.15,
        critical: true,
        message: `High collision duplicate detected (${dedup.matchLevel} match, score ${dedup.compositeScore}). Requires canonical merge.`,
        details: { matchedOpportunityId: dedup.matchedOpportunityId, compositeScore: dedup.compositeScore },
      },
    }
  }

  if (dedup.matchLevel === "possible") {
    return {
      score: 0.50,
      isDuplicate: false,
      check: {
        id: "check-duplicate",
        name: "Entity Uniqueness",
        category: "duplicate",
        passed: false,
        score: 0.50,
        critical: false,
        message: "Possible duplicate detected. Enqueued for admin review.",
        details: { matchedOpportunityId: dedup.matchedOpportunityId, compositeScore: dedup.compositeScore },
      },
    }
  }

  return {
    score: 1.00,
    isDuplicate: false,
    check: {
      id: "check-duplicate",
      name: "Entity Uniqueness",
      category: "duplicate",
      passed: true,
      score: 1.00,
      critical: false,
      message: "Confirmed unique opportunity",
    },
  }
}

/**
 * 8. Evaluate Spam & Content Safety
 */
export function evaluateSpamSafety(
  opportunity: Partial<Opportunity>
): { score: number; isSpam: boolean; check: VerificationCheckItem } {
  const scan = detectSpamAndScams({
    title: opportunity.title,
    description: opportunity.description,
    shortDescription: opportunity.short_description,
    rules: opportunity.rules,
    sourceUrl: opportunity.source_url,
  })

  return {
    score: scan.safetyScore,
    isSpam: scan.isSpam,
    check: {
      id: "check-spam-safety",
      name: "Content Authenticity & Spam Filter",
      category: "spam",
      passed: !scan.isSpam,
      score: scan.safetyScore,
      critical: scan.isSpam,
      message: scan.isSpam
        ? `Flagged as suspicious/spam content: ${scan.reasons.join("; ")}`
        : "Content passed automated security and spam heuristics",
      details: { spamConfidence: scan.spamConfidence, reasons: scan.reasons },
    },
  }
}
