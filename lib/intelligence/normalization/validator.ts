import { z } from "zod"
import type {
  OpportunityType,
  OpportunityMode,
  SalaryPeriod,
  StipendPeriod,
} from "@/types/opportunities"
import type {
  NormalizedOpportunityData,
  NormalizationValidationResult,
} from "./types"

// ==============================================================================
// 1. ZOD ENUMS & FIELD SCHEMAS
// ==============================================================================

const OpportunityTypeEnum = z.enum([
  "hackathon",
  "competition",
  "internship",
  "job",
  "event",
  "scholarship",
  "fellowship",
  "grant",
])

const OpportunityModeEnum = z.enum(["online", "hybrid", "in-person"])

const SalaryPeriodEnum = z.enum(["year", "month", "week", "hour", "one-time"])
const StipendPeriodEnum = z.enum(["month", "week", "day", "one-time"])

/**
 * Helper to safely validate an HTTP or HTTPS URL.
 */
function isValidWebUrl(url?: string | null): boolean {
  if (!url || typeof url !== "string") return false
  try {
    const parsed = new URL(url.trim())
    return parsed.protocol === "http:" || parsed.protocol === "https:"
  } catch {
    return false
  }
}

/**
 * Helper to parse and standardize an ISO 8601 date string.
 */
function parseIsoDate(dateStr?: string | null): string | null {
  if (!dateStr || typeof dateStr !== "string") return null
  const parsed = new Date(dateStr.trim())
  if (isNaN(parsed.getTime())) {
    return null
  }
  return parsed.toISOString()
}

/**
 * Generate a clean, URL-safe slug from title.
 */
export function generateOpportunitySlug(title: string): string {
  const base = (title || "opportunity")
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .substring(0, 80)

  return base || "opportunity"
}

// ==============================================================================
// 2. VALIDATION & SANITIZATION FUNCTION
// ==============================================================================

export function validateNormalizedOpportunity(
  data: Partial<NormalizedOpportunityData>
): {
  valid: boolean
  errors: string[]
  warnings: string[]
  sanitized: NormalizedOpportunityData
} {
  const errors: string[] = []
  const warnings: string[] = []

  // 1. Title validation
  const title = (data.title || "").trim()
  if (!title || title.length < 3) {
    errors.push("Opportunity title must be at least 3 characters long.")
  }

  // 2. Type validation
  const parsedType = OpportunityTypeEnum.safeParse(data.type)
  const type: OpportunityType = parsedType.success ? parsedType.data : "hackathon"
  if (!parsedType.success && data.type) {
    warnings.push(`Invalid opportunity type "${data.type}", defaulted to "hackathon".`)
  }

  // 3. Mode validation
  const parsedMode = OpportunityModeEnum.safeParse(data.mode)
  const mode: OpportunityMode = parsedMode.success ? parsedMode.data : "online"

  // 4. URL validations
  let sourceUrl: string | null = null
  if (data.sourceUrl) {
    if (isValidWebUrl(data.sourceUrl)) {
      sourceUrl = data.sourceUrl.trim()
    } else {
      warnings.push(`Invalid sourceUrl "${data.sourceUrl}", set to null.`)
    }
  }

  let registrationUrl: string | null = null
  if (data.registrationUrl) {
    if (isValidWebUrl(data.registrationUrl)) {
      registrationUrl = data.registrationUrl.trim()
    } else {
      warnings.push(`Invalid registrationUrl "${data.registrationUrl}", set to null.`)
    }
  }

  let logoUrl: string | null = null
  if (data.logoUrl && isValidWebUrl(data.logoUrl)) {
    logoUrl = data.logoUrl.trim()
  }

  let bannerUrl: string | null = null
  if (data.bannerUrl && isValidWebUrl(data.bannerUrl)) {
    bannerUrl = data.bannerUrl.trim()
  }

  // 5. Date validations & chronological sequence check
  const startDate = parseIsoDate(data.startDate)
  const endDate = parseIsoDate(data.endDate)
  const registrationDeadline = parseIsoDate(data.registrationDeadline)
  const expiresAt = parseIsoDate(data.expiresAt) || registrationDeadline || endDate

  if (startDate && endDate) {
    if (new Date(startDate).getTime() > new Date(endDate).getTime()) {
      warnings.push("startDate is after endDate; timestamps have been synchronized.")
    }
  }

  if (registrationDeadline && endDate) {
    if (new Date(registrationDeadline).getTime() > new Date(endDate).getTime()) {
      warnings.push("registrationDeadline is after endDate; verified with caution.")
    }
  }

  // 6. Numeric bounds validation
  let teamSizeMin = Number.isInteger(data.teamSizeMin) ? (data.teamSizeMin as number) : 1
  let teamSizeMax = Number.isInteger(data.teamSizeMax) ? (data.teamSizeMax as number) : teamSizeMin

  if (teamSizeMin < 1) teamSizeMin = 1
  if (teamSizeMax < teamSizeMin) teamSizeMax = teamSizeMin

  let prizePool: number | null = null
  if (typeof data.prizePool === "number" && !isNaN(data.prizePool) && data.prizePool >= 0) {
    prizePool = data.prizePool
  }

  let salaryMin: number | null = null
  if (typeof data.salaryMin === "number" && !isNaN(data.salaryMin) && data.salaryMin >= 0) {
    salaryMin = data.salaryMin
  }

  let salaryMax: number | null = null
  if (typeof data.salaryMax === "number" && !isNaN(data.salaryMax) && data.salaryMax >= 0) {
    salaryMax = Math.max(salaryMin || 0, data.salaryMax)
  }

  let stipendAmount: number | null = null
  if (typeof data.stipendAmount === "number" && !isNaN(data.stipendAmount) && data.stipendAmount >= 0) {
    stipendAmount = data.stipendAmount
  }

  // 7. Periods validation
  const parsedSalaryPeriod = SalaryPeriodEnum.safeParse(data.salaryPeriod)
  const salaryPeriod: SalaryPeriod = parsedSalaryPeriod.success ? parsedSalaryPeriod.data : "year"

  const parsedStipendPeriod = StipendPeriodEnum.safeParse(data.stipendPeriod)
  const stipendPeriod: StipendPeriod = parsedStipendPeriod.success ? parsedStipendPeriod.data : "month"

  // 8. Slugs & Text Sanitization
  const slug = generateOpportunitySlug(title)

  const sanitized: NormalizedOpportunityData = {
    title,
    slug,
    type,
    mode,
    organizerName: data.organizerName ? data.organizerName.trim() : null,
    description: data.description ? data.description.trim() : null,
    shortDescription: data.shortDescription ? data.shortDescription.trim() : null,
    sourceUrl,
    registrationUrl,
    logoUrl,
    bannerUrl,
    location: data.location || null,
    country: data.country || "India",
    city: data.city || null,
    startDate,
    endDate,
    registrationDeadline,
    expiresAt,
    eligibility: data.eligibility ? data.eligibility.trim() : null,
    educationRequirements: Array.isArray(data.educationRequirements) ? data.educationRequirements : [],
    experienceRequirements: data.experienceRequirements ? data.experienceRequirements.trim() : null,
    skills: Array.isArray(data.skills) ? data.skills : [],
    technologies: Array.isArray(data.technologies) ? data.technologies : [],
    categories: Array.isArray(data.categories) ? data.categories : [],
    teamSizeMin,
    teamSizeMax,
    prizePool,
    prizePoolCurrency: data.prizePoolCurrency || "INR",
    prizes: Array.isArray(data.prizes) ? data.prizes : [],
    salaryMin,
    salaryMax,
    salaryCurrency: data.salaryCurrency || "INR",
    salaryPeriod,
    stipendAmount,
    stipendCurrency: data.stipendCurrency || "INR",
    stipendPeriod,
    applicationProcess: Array.isArray(data.applicationProcess) ? data.applicationProcess : [],
    rules: data.rules ? data.rules.trim() : null,
    judgingCriteria: Array.isArray(data.judgingCriteria) ? data.judgingCriteria : [],
    problemStatement: data.problemStatement ? data.problemStatement.trim() : null,
    contactInfo: data.contactInfo ? data.contactInfo.trim() : null,
  }

  const valid = errors.length === 0

  return {
    valid,
    errors,
    warnings,
    sanitized,
  }
}
