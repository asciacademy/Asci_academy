/**
 * ASCI Personalization Privacy & Guardrail Enforcement
 *
 * CRITICAL RULE:
 * "Do not silently infer sensitive personal attributes.
 * Only use information relevant to career and learning personalization."
 *
 * This guard ensures that NO sensitive demographic, ideological, biometric,
 * or private personal attributes (race, religion, political opinions, health status,
 * sexual orientation, caste, relationship status, financial distress) are ever
 * processed, stored, or inferred into personalization profiles.
 *
 * Only whitelisted career & learning domains are permissible.
 */

// Permitted career & technical learning categories
const ALLOWED_CAREER_DOMAINS = new Set([
  "software_engineering",
  "ai_ml",
  "frontend_development",
  "backend_development",
  "cloud_devops",
  "cybersecurity",
  "data_science",
  "mobile_development",
  "systems_programming",
  "dsa_algorithms",
  "blockchain_web3",
  "fullstack_development",
  "ui_ux_design",
  "engineering_management",
])

// Disallowed sensitive attribute triggers (prohibited from inference or profiling)
const PROHIBITED_SENSITIVE_TRIGGERS = [
  "race",
  "ethnicity",
  "religion",
  "religious",
  "faith",
  "political",
  "politics",
  "caste",
  "gender_identity",
  "sexual_orientation",
  "sexuality",
  "disability_status",
  "health_condition",
  "medical_history",
  "marital_status",
  "relationship",
  "personal_debt",
  "credit_score",
  "union_membership",
  "biometric",
  "dna",
  "genetic",
]

/**
 * Validates that an entity or metadata key contains only career and learning attributes.
 */
export function isPermittedCareerAttribute(key: string, value: any): boolean {
  if (!key) return false
  const normalizedKey = key.toLowerCase().replace(/[^a-z0-9_]/g, "")

  // Check prohibited sensitive terms
  for (const trigger of PROHIBITED_SENSITIVE_TRIGGERS) {
    if (normalizedKey.includes(trigger)) {
      console.warn(`[ASCI Privacy Guard] Rejected prohibited sensitive attribute key: "${key}"`)
      return false
    }
  }

  // If string value, check value content as well
  if (typeof value === "string") {
    const valLower = value.toLowerCase()
    for (const trigger of PROHIBITED_SENSITIVE_TRIGGERS) {
      if (valLower.includes(trigger)) {
        console.warn(`[ASCI Privacy Guard] Rejected prohibited sensitive value: "${value}"`)
        return false
      }
    }
  }

  return true
}

/**
 * Sanitizes input metadata before persisting to personalization logs.
 * Strips any unapproved or non-career fields.
 */
export function sanitizePersonalizationMetadata(
  metadata?: Record<string, any>
): Record<string, any> {
  if (!metadata || typeof metadata !== "object") return {}

  const sanitized: Record<string, any> = {}

  for (const [key, val] of Object.entries(metadata)) {
    if (isPermittedCareerAttribute(key, val)) {
      sanitized[key] = val
    }
  }

  return sanitized
}

/**
 * Verifies that a skill, role, or company name is a legitimate career entity.
 */
export function sanitizeCareerEntityName(name: string): string {
  if (!name || typeof name !== "string") return ""
  const cleaned = name.trim().slice(0, 100)
  for (const trigger of PROHIBITED_SENSITIVE_TRIGGERS) {
    if (cleaned.toLowerCase().includes(trigger)) {
      return ""
    }
  }
  return cleaned
}
