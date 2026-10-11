import type {
  Opportunity,
  OpportunityType,
  OpportunityMode,
  OpportunityPrize,
  OpportunityApplicationStage,
  OpportunityJudgingCriterion,
  SalaryPeriod,
  StipendPeriod,
} from "@/types/opportunities"

// ==============================================================================
// 1. EVIDENCE & CONFIDENCE WRAPPER
// ==============================================================================

export type FieldConfidenceLevel = "high" | "medium" | "low"

export interface ExtractedField<T> {
  value: T | null
  evidence: string | null // Verbatim quote from source text
  confidence: FieldConfidenceLevel
}

// ==============================================================================
// 2. RAW AI EXTRACTION CONTRACT (Direct from Gemini)
// ==============================================================================

export interface RawAiExtractionResult {
  title: ExtractedField<string>
  type: ExtractedField<string>
  organizer: ExtractedField<string>
  description: ExtractedField<string>
  short_description: ExtractedField<string>
  
  // Timing
  start_date: ExtractedField<string> // ISO or raw date
  end_date: ExtractedField<string>
  registration_deadline: ExtractedField<string>
  
  // Eligibility & Target
  eligibility: ExtractedField<string>
  education_requirements: ExtractedField<string[]>
  experience_requirements: ExtractedField<string>
  
  // Location & Mode
  location: ExtractedField<string>
  country: ExtractedField<string>
  city: ExtractedField<string>
  mode: ExtractedField<string> // online, hybrid, in-person
  
  // Team Structure
  team_size_min: ExtractedField<number>
  team_size_max: ExtractedField<number>
  
  // Rewards & Compensation
  prize_pool: ExtractedField<number>
  prize_pool_currency: ExtractedField<string>
  prizes: ExtractedField<Array<{
    rank: number
    title: string
    amount: number
    currency: string
    perks?: string[]
  }>>
  
  salary_min: ExtractedField<number>
  salary_max: ExtractedField<number>
  salary_currency: ExtractedField<string>
  salary_period: ExtractedField<string>
  
  stipend_amount: ExtractedField<number>
  stipend_currency: ExtractedField<string>
  stipend_period: ExtractedField<string>
  
  // Skills & Categorization
  skills: ExtractedField<string[]>
  technologies: ExtractedField<string[]>
  categories: ExtractedField<string[]>
  
  // Process & Guidelines
  application_process: ExtractedField<Array<{
    step: number
    title: string
    description?: string
    duration?: string
  }>>
  judging_criteria: ExtractedField<Array<{
    name: string
    weight?: number
    description: string
  }>>
  rules: ExtractedField<string>
  problem_statement: ExtractedField<string>
  contact_info: ExtractedField<string>
  
  // Overall Metadata
  overallConfidence: FieldConfidenceLevel
  overallConfidenceScore: number // 0.00 to 1.00
  unsupportedFields: string[] // List of fields established as null (not in source)
  extractionNotes?: string
}

// ==============================================================================
// 3. NORMALIZED OUTPUT CONTRACT
// ==============================================================================

export interface NormalizedOpportunityData {
  title: string
  slug: string
  type: OpportunityType
  mode: OpportunityMode
  organizerName: string | null
  description: string | null
  shortDescription: string | null
  
  sourceUrl: string | null
  registrationUrl: string | null
  logoUrl: string | null
  bannerUrl: string | null
  
  location: string | null
  country: string
  city: string | null
  
  startDate: string | null
  endDate: string | null
  registrationDeadline: string | null
  expiresAt: string | null
  
  eligibility: string | null
  educationRequirements: string[]
  experienceRequirements: string | null
  
  skills: string[]
  technologies: string[]
  categories: string[]
  
  teamSizeMin: number
  teamSizeMax: number
  
  prizePool: number | null
  prizePoolCurrency: string
  prizes: OpportunityPrize[]
  
  salaryMin: number | null
  salaryMax: number | null
  salaryCurrency: string
  salaryPeriod: SalaryPeriod
  
  stipendAmount: number | null
  stipendCurrency: string
  stipendPeriod: StipendPeriod
  
  applicationProcess: OpportunityApplicationStage[]
  rules: string | null
  judgingCriteria: OpportunityJudgingCriterion[]
  problemStatement: string | null
  contactInfo: string | null
}

export interface NormalizationEvidenceItem {
  value: unknown
  evidence: string | null
  confidence: FieldConfidenceLevel
}

export interface NormalizationValidationResult {
  valid: boolean
  errors: string[]
  warnings: string[]
}

export interface NormalizedOpportunityResult {
  data: NormalizedOpportunityData
  evidenceMap: Record<string, NormalizationEvidenceItem>
  contentHash: string
  rawContent: string // Untouched original source text
  overallConfidence: FieldConfidenceLevel
  verificationConfidence: number // 0.00 to 1.00
  validation: NormalizationValidationResult
  isCached: boolean
  extractedAt: string
}
