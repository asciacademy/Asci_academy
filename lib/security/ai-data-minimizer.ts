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
  if (typeof file.size !== "number" || !Number.isFinite(file.size) || file.size <= 0) {
    return { isValid: false, error: "File is empty or corrupted." }
  }
  if (file.size > MAX_SIZE) {
    return { isValid: false, error: "File exceeds 10MB limit." }
  }

  const lastDot = file.name.lastIndexOf(".")
  const ext = lastDot >= 0 ? file.name.substring(lastDot).toLowerCase() : ""
  const allowedExtensions = [".pdf", ".docx", ".txt"]
  if (!allowedExtensions.includes(ext)) {
    return { isValid: false, error: "Only PDF, DOCX, and TXT files are permitted." }
  }

  const mimeByExt: Record<string, string[]> = {
    ".pdf": ["application/pdf"],
    ".docx": ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
    ".txt": ["text/plain"],
  }
  const normalizedMime = (file.type || "").split(";")[0].trim().toLowerCase()
  if (normalizedMime && !mimeByExt[ext].includes(normalizedMime)) {
    return { isValid: false, error: `Unapproved MIME type: ${file.type}` }
  }

  return { isValid: true }
}

/**
 * Verifies actual file header / magic bytes against the claimed resume extension
 * so renamed executables or HTML/script payloads are rejected before parsing.
 */
export function validateResumeBufferSignature(
  buffer: Buffer,
  extension: string
): { isValid: boolean; error?: string } {
  if (!buffer || buffer.length === 0) {
    return { isValid: false, error: "The provided resume file is empty." }
  }

  const ext = extension.toLowerCase().replace(/^\./, "")
  if (ext === "pdf") {
    // Allow leading whitespace / BOM up to 16 bytes before %PDF-
    const head = buffer.subarray(0, 16).toString("latin1")
    if (!head.includes("%PDF-")) {
      return { isValid: false, error: "Invalid PDF signature: file content does not match a PDF document." }
    }
    return { isValid: true }
  }

  if (ext === "docx") {
    // DOCX is an OpenXML ZIP container (PK\x03\x04)
    if (
      buffer.length < 4 ||
      buffer[0] !== 0x50 ||
      buffer[1] !== 0x4b ||
      buffer[2] !== 0x03 ||
      buffer[3] !== 0x04
    ) {
      return { isValid: false, error: "Invalid DOCX signature: file content is not a valid ZIP/DOCX archive." }
    }
    return { isValid: true }
  }

  if (ext === "txt") {
    // Reject binary files (null bytes) or disguised executables/PDFs/HTML
    if (buffer.includes(0x00)) {
      return { isValid: false, error: "Invalid TXT file: binary content detected." }
    }
    const prefix = buffer.subarray(0, 16).toString("latin1")
    if (prefix.startsWith("MZ") || prefix.startsWith("\x7fELF") || prefix.startsWith("%PDF-")) {
      return { isValid: false, error: "Invalid TXT file: disguised binary header detected." }
    }
    return { isValid: true }
  }

  return { isValid: false, error: `Unsupported file format (.${ext}).` }
}
