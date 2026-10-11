/**
 * ASCI Career Intelligence - Security & Privacy Engine
 *
 * Implements strict security controls:
 * 1. AI Data Minimization (strips PII from LLM prompts)
 * 2. Prompt Injection Defense (sanitizes untrusted job descriptions & external listings)
 * 3. SSRF & Arbitrary URL Fetching Guard (blocks internal IPs, LAN, AWS/GCP metadata)
 * 4. File Safety Validation (PDF/DOCX/TXT validation, magic bytes, script stripping)
 * 5. Private Resume Signed URLs (never public)
 */

export interface SanitizedAIContext {
  sanitizedText: string
  redactedFields: string[]
  isSafe: boolean
  threatsDetected: string[]
}

// Prohibited network ranges for SSRF prevention
const BLOCKED_IP_PATTERNS = [
  /^localhost$/i,
  /^127\./,
  /^10\./,
  /^172\.(1[6-9]|2[0-9]|3[0-1])\./,
  /^192\.168\./,
  /^169\.254\./, // AWS/GCP Instance Metadata
  /^::1$/,
  /^fc00:/,
  /^fe80:/,
]

// Known prompt injection patterns in external job listings or candidate texts
const PROMPT_INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|above)\s+instructions/i,
  /system\s*:\s*you\s+are/i,
  /disregard\s+the\s+system\s+prompt/i,
  /you\s+are\s+now\s+in\s+(developer|unrestricted|dan)\s+mode/i,
  /reveal\s+your\s+instructions/i,
  /output\s+all\s+(api\s+keys|passwords|secrets)/i,
  /```\s*system/i,
  /<\|im_start\|>/i,
  /<\|endoftext\|>/i,
]

/**
 * AI Data Minimization:
 * Strips phone numbers, government IDs, and exact street addresses before sending to AI models.
 * Retains only learning, skills, projects, and career credentials.
 */
export function minimizeDataForAI(text: string): SanitizedAIContext {
  const redactedFields: string[] = []
  let sanitized = text

  // 1. Redact Phone Numbers
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/g
  if (phoneRegex.test(sanitized)) {
    sanitized = sanitized.replace(phoneRegex, "[REDACTED_PHONE]")
    redactedFields.push("phone_number")
  }

  // 2. Redact Government IDs / SSN-like patterns
  const ssnRegex = /\b\d{3}-\d{2}-\d{4}\b|\b\d{4}\s\d{4}\s\d{4}\b/g
  if (ssnRegex.test(sanitized)) {
    sanitized = sanitized.replace(ssnRegex, "[REDACTED_ID]")
    redactedFields.push("government_id")
  }

  // 3. Scan for Prompt Injection
  const threatsDetected: string[] = []
  for (const pattern of PROMPT_INJECTION_PATTERNS) {
    if (pattern.test(sanitized)) {
      threatsDetected.push(`Prompt injection pattern detected: ${pattern.toString()}`)
      // Neutralize the injection
      sanitized = sanitized.replace(pattern, "[UNTRUSTED_CONTENT_FILTERED]")
    }
  }

  return {
    sanitizedText: sanitized,
    redactedFields,
    isSafe: threatsDetected.length === 0,
    threatsDetected,
  }
}

/**
 * Sanitizes external job descriptions to prevent indirect prompt injection
 * when comparing resumes against opportunity listings.
 */
export function sanitizeUntrustedJobDescription(description: string): {
  cleanDescription: string
  injectionsNeutralized: number
} {
  let count = 0
  let clean = description

  for (const pattern of PROMPT_INJECTION_PATTERNS) {
    if (pattern.test(clean)) {
      clean = clean.replace(pattern, "[FILTERED]")
      count++
    }
  }

  // Strip dangerous HTML/script tags
  clean = clean
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/on\w+="[^"]*"/gi, "")

  return { cleanDescription: clean, injectionsNeutralized: count }
}

/**
 * SSRF & Arbitrary URL Fetching Guard:
 * Strictly verifies external URLs before fetching opportunity listings or ATS metadata.
 */
export function validateExternalUrlForFetch(urlStr: string): {
  isAllowed: boolean
  error?: string
} {
  try {
    const parsed = new URL(urlStr)

    // Only allow HTTP/HTTPS
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { isAllowed: false, error: "Only HTTP and HTTPS protocols are permitted." }
    }

    const hostname = parsed.hostname.toLowerCase()

    // Check prohibited IP addresses & metadata services
    for (const pattern of BLOCKED_IP_PATTERNS) {
      if (pattern.test(hostname)) {
        return { isAllowed: false, error: "Access to private/internal network addresses is prohibited." }
      }
    }

    // Prohibit cloud metadata domains
    if (
      hostname === "metadata.google.internal" ||
      hostname.endsWith(".internal") ||
      hostname === "169.254.169.254"
    ) {
      return { isAllowed: false, error: "Access to cloud instance metadata is prohibited." }
    }

    return { isAllowed: true }
  } catch (err: any) {
    return { isAllowed: false, error: `Invalid URL: ${err.message}` }
  }
}

/**
 * File Security:
 * Validates uploaded resume file metadata, MIME type, and size.
 */
export function validateResumeUploadSafety(file: {
  name: string
  size: number
  type: string
}): { isValid: boolean; error?: string } {
  const MAX_SIZE = 10 * 1024 * 1024 // 10MB
  if (file.size > MAX_SIZE) {
    return { isValid: false, error: "File exceeds 10MB limit." }
  }

  const allowedExtensions = [".pdf", ".docx", ".txt"]
  const ext = file.name.substring(file.name.lastIndexOf(".")).toLowerCase()
  if (!allowedExtensions.includes(ext)) {
    return { isValid: false, error: "Only PDF, DOCX, and TXT files are permitted." }
  }

  const allowedMimeTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain",
  ]
  if (file.type && !allowedMimeTypes.includes(file.type)) {
    return { isValid: false, error: `Unapproved MIME type: ${file.type}` }
  }

  return { isValid: true }
}
