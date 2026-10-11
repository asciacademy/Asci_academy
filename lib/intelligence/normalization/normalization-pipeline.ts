import { calculateContentHash, ContentHasherAndCache } from "./content-hasher"
import { extractOpportunityWithAi } from "./gemini-extractor"
import {
  normalizeSkills,
  normalizeTechnologies,
  normalizeCategories,
  normalizeOpportunityType,
  normalizeMode,
  normalizeLocation,
  normalizeCurrency,
} from "./taxonomy"
import { validateNormalizedOpportunity } from "./validator"
import { sanitizeUntrustedHtml } from "../security/html-sanitizer"
import { costTracker } from "../monitoring/cost-tracker"
import type {
  NormalizedOpportunityResult,
  NormalizedOpportunityData,
  RawAiExtractionResult,
  NormalizationEvidenceItem,
  FieldConfidenceLevel,
} from "./types"
import type { RawOpportunity } from "@/types/opportunities"

export interface NormalizationPipelineOptions {
  forceReprocess?: boolean
  sourceUrl?: string | null
  typeHint?: string | null
  metadata?: Record<string, unknown>
  supabase?: any
}

/**
 * Opportunity Normalization Pipeline.
 *
 * Implements the complete transformation:
 * RAW SOURCE CONTENT
 *       ↓
 * 1. Content Hashing (SHA-256) & Deduplication (Cost Control)
 *       ↓
 * 2. Gemini Extraction (Strict Nulls & Verbatim Evidence Retention)
 *       ↓
 * 3. Taxonomy Normalization (Skills, Tech, Categories, Mode, Types, Locations)
 *       ↓
 * 4. Comprehensive Validation (Dates, URLs, Enums, Numbers, Required)
 *       ↓
 * Normalized Opportunity (Deterministic, Verified, DB-ready)
 */
export class OpportunityNormalizationPipeline {
  /**
   * Process raw text/HTML content into a normalized opportunity.
   */
  public static async processRawContent(
    rawContent: string,
    options: NormalizationPipelineOptions = {}
  ): Promise<NormalizedOpportunityResult> {
    const sourceUrl = options.sourceUrl || null
    const typeHint = options.typeHint || null

    // 0. Security: Sanitize untrusted HTML markup into clean text
    const cleanContent =
      rawContent && /<[a-z][\s\S]*>/i.test(rawContent)
        ? sanitizeUntrustedHtml(rawContent)
        : rawContent || ""

    // 1. Compute SHA-256 content hash for change detection & AI cost control
    const contentHash = calculateContentHash(rawContent, sourceUrl)

    // 2. Check cache: Skip AI extraction if content has not changed
    let rawExtraction: RawAiExtractionResult | null = null
    let isCached = false

    if (!options.forceReprocess) {
      rawExtraction = await ContentHasherAndCache.getCachedExtraction(contentHash, {
        supabase: options.supabase,
      })
      if (rawExtraction) {
        isCached = true
        costTracker.recordCacheHit()
      }
    }

    // 3. Run Gemini Extraction if not cached (passing sanitized cleanContent)
    if (!rawExtraction) {
      rawExtraction = await extractOpportunityWithAi(cleanContent || rawContent, {
        sourceUrl,
        typeHint,
        metadata: options.metadata,
      })

      // Store in content cache for future duplicate skips
      ContentHasherAndCache.setCachedExtraction(contentHash, rawExtraction)
    }

    // 4. Build Evidence & Provenance Map
    const evidenceMap: Record<string, NormalizationEvidenceItem> = {}
    const fieldsToRecord: Array<keyof RawAiExtractionResult> = [
      "title",
      "type",
      "organizer",
      "description",
      "short_description",
      "start_date",
      "end_date",
      "registration_deadline",
      "eligibility",
      "education_requirements",
      "experience_requirements",
      "location",
      "country",
      "city",
      "mode",
      "team_size_min",
      "team_size_max",
      "prize_pool",
      "prize_pool_currency",
      "prizes",
      "salary_min",
      "salary_max",
      "stipend_amount",
      "skills",
      "technologies",
      "categories",
      "application_process",
      "judging_criteria",
      "rules",
      "problem_statement",
      "contact_info",
    ]

    for (const key of fieldsToRecord) {
      const fieldObj = (rawExtraction as any)[key]
      if (fieldObj && typeof fieldObj === "object") {
        evidenceMap[key] = {
          value: fieldObj.value ?? null,
          evidence: fieldObj.evidence ?? null,
          confidence: fieldObj.confidence || "medium",
        }
      }
    }

    // 5. Taxonomy Normalization
    const normalizedType = normalizeOpportunityType(rawExtraction.type.value || typeHint)
    const normalizedMode = normalizeMode(
      rawExtraction.mode.value,
      rawExtraction.location.value
    )
    const { city, country, formattedLocation } = normalizeLocation(
      rawExtraction.location.value,
      normalizedMode
    )

    const normalizedSkills = normalizeSkills(rawExtraction.skills.value || [])
    const normalizedTechnologies = normalizeTechnologies(
      rawExtraction.technologies.value || []
    )
    const normalizedCategories = normalizeCategories(
      rawExtraction.categories.value || [normalizedType]
    )
    const normalizedPrizeCurrency = normalizeCurrency(
      rawExtraction.prize_pool_currency.value
    )

    // Build unvalidated intermediate payload
    const unvalidatedData: Partial<NormalizedOpportunityData> = {
      title: rawExtraction.title.value || undefined,
      type: normalizedType,
      mode: normalizedMode,
      organizerName: rawExtraction.organizer.value || null,
      description: rawExtraction.description.value || null,
      shortDescription: rawExtraction.short_description.value || null,
      sourceUrl,
      registrationUrl: (options.metadata?.registrationUrl as string) || sourceUrl,
      logoUrl: (options.metadata?.logoUrl as string) || null,
      bannerUrl: (options.metadata?.bannerUrl as string) || null,
      location: formattedLocation,
      country,
      city,
      startDate: rawExtraction.start_date.value || null,
      endDate: rawExtraction.end_date.value || null,
      registrationDeadline: rawExtraction.registration_deadline.value || null,
      eligibility: rawExtraction.eligibility.value || null,
      educationRequirements: rawExtraction.education_requirements.value || [],
      experienceRequirements: rawExtraction.experience_requirements.value || null,
      skills: normalizedSkills,
      technologies: normalizedTechnologies,
      categories: normalizedCategories,
      teamSizeMin: rawExtraction.team_size_min.value || 1,
      teamSizeMax: rawExtraction.team_size_max.value || rawExtraction.team_size_min.value || 1,
      prizePool: rawExtraction.prize_pool.value || null,
      prizePoolCurrency: normalizedPrizeCurrency,
      prizes: (rawExtraction.prizes.value as any) || [],
      salaryMin: rawExtraction.salary_min.value || null,
      salaryMax: rawExtraction.salary_max.value || null,
      salaryCurrency: normalizeCurrency(rawExtraction.salary_currency.value),
      salaryPeriod: (rawExtraction.salary_period.value as any) || "year",
      stipendAmount: rawExtraction.stipend_amount.value || null,
      stipendCurrency: normalizeCurrency(rawExtraction.stipend_currency.value),
      stipendPeriod: (rawExtraction.stipend_period.value as any) || "month",
      applicationProcess: (rawExtraction.application_process.value as any) || [],
      rules: rawExtraction.rules.value || null,
      judgingCriteria: (rawExtraction.judging_criteria.value as any) || [],
      problemStatement: rawExtraction.problem_statement.value || null,
      contactInfo: rawExtraction.contact_info.value || null,
    }

    // 6. Strict Validation (Dates, URLs, Enums, Numbers, Required)
    const validation = validateNormalizedOpportunity(unvalidatedData)

    // Calculate composite verification confidence
    let baseConfidence = rawExtraction.overallConfidenceScore ?? 0.75
    if (!validation.valid) {
      baseConfidence *= 0.5 // Penalty for schema or field errors
    }
    if (validation.warnings.length > 0) {
      baseConfidence *= Math.max(0.7, 1 - validation.warnings.length * 0.05)
    }

    const verificationConfidence = Math.round(baseConfidence * 1000) / 1000

    return {
      data: validation.sanitized,
      evidenceMap,
      contentHash,
      rawContent, // Original source text preserved without destruction
      overallConfidence: rawExtraction.overallConfidence || "medium",
      verificationConfidence,
      validation: {
        valid: validation.valid,
        errors: validation.errors,
        warnings: validation.warnings,
      },
      isCached,
      extractedAt: new Date().toISOString(),
    }
  }

  /**
   * Helper to normalize a RawOpportunity object directly.
   */
  public static async processRawOpportunity(
    rawItem: RawOpportunity,
    options: NormalizationPipelineOptions = {}
  ): Promise<NormalizedOpportunityResult> {
    const content = rawItem.rawContent || rawItem.description || rawItem.title
    return OpportunityNormalizationPipeline.processRawContent(content, {
      ...options,
      sourceUrl: rawItem.sourceUrl || rawItem.url,
      typeHint: rawItem.typeHint || null,
      metadata: {
        ...rawItem.metadata,
        organizer: rawItem.organization,
        registrationUrl: rawItem.url,
        logoUrl: rawItem.image,
      },
    })
  }
}

/**
 * Convenient standalone normalization function.
 */
export async function normalizeOpportunityContent(
  rawContent: string,
  options: NormalizationPipelineOptions = {}
): Promise<NormalizedOpportunityResult> {
  return OpportunityNormalizationPipeline.processRawContent(rawContent, options)
}

/**
 * Convenient standalone normalizer for RawOpportunity objects.
 */
export async function normalizeRawOpportunity(
  rawItem: RawOpportunity,
  options: NormalizationPipelineOptions = {}
): Promise<NormalizedOpportunityResult> {
  return OpportunityNormalizationPipeline.processRawOpportunity(rawItem, options)
}
