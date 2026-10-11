/**
 * Target Role Benchmark Types
 * Transparent comparisons against verified candidate cohorts.
 * Note: Benchmarks are clearly labeled as curated or JD-derived, never fabricated recruiter data.
 */

export type BenchmarkSource =
  | "platform_curated_cohort"
  | "job_description_derived"
  | "verified_alumni_profile"
  | "user_custom_benchmark"

export interface BenchmarkDimension {
  id: string
  name: string
  candidateScore: number // 0-100
  typicalStrongScore: number // 0-100
  topBenchmarkScore: number // 0-100
  description: string
  observation: string
  recommendation: string
}

export interface TargetRoleBenchmark {
  id: string
  roleTitle: string
  company: string
  source: BenchmarkSource
  sourceLabel: string
  sourceDisclaimer: string
  cohortSampleSize: number
  candidateOverallScore: number
  typicalStrongScore: number
  topBenchmarkScore: number
  dimensions: BenchmarkDimension[]
  topPercentileTraits: string[]
  recommendedActions: string[]
}
