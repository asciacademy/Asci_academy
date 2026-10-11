/**
 * ATS Diagnostics and Resume Quality Types
 * Concrete parsing checkpoints and formatting risk models.
 */

export interface ATSParsingCheck {
  id: string
  label: string
  detected: boolean
  confidence: "High" | "Medium" | "Low"
  details: string
  detectedSample?: string
}

export interface ATSFormattingRisk {
  id: string
  name: string
  detected: boolean
  severity: "critical" | "warning" | "advisory"
  description: string
  parserImpact: string
  fixRecommendation: string
  autoFixAvailable: boolean
}

export interface ATSCompatibilityReport {
  overallRating: "Excellent" | "Strong" | "Adequate" | "Needs Attention"
  score: number // 0-100
  summary: string
  parsingChecks: ATSParsingCheck[]
  formattingRisks: ATSFormattingRisk[]
  detectedSections: string[]
  detectedDateFormats: string[]
  machineReadableTextRatio: number // e.g. 0.99
  potentialIssuesCount: number
  issuesCount: number
}

export interface QualityDimensionScore {
  key: string
  label: string
  score: number // 0-100
  level: "Excellent" | "Strong" | "Adequate" | "Needs Attention"
  definition: string
  strengths: string[]
  weaknesses: string[]
  recommendedActions: string[]
}

export interface MultiDimensionalQualityReport {
  overallScore: number // e.g. 91
  overallRating: "Excellent" | "Strong" | "Competitive" | "Draft"
  summaryRationale: string
  atsCompatibility: QualityDimensionScore
  contentStrength: QualityDimensionScore
  technicalDepth: QualityDimensionScore
  quantifiedImpact: QualityDimensionScore
  keywordAlignment: QualityDimensionScore
  readability: QualityDimensionScore
  experienceRelevance: QualityDimensionScore
  formattingReliability: QualityDimensionScore
}
