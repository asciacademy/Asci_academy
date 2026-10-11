/**
 * ASCI Opportunity Verification Engine - Heuristic Spam, Scam & Phishing Detector
 */

export interface SpamDetectionResult {
  isSpam: boolean
  spamConfidence: number       // 0.00 (completely clean) to 1.00 (definite spam)
  safetyScore: number          // 1.00 (clean) to 0.00 (toxic/spam)
  flaggedPatterns: string[]
  reasons: string[]
}

// Regex patterns indicating scam / phishing / cryptocurrency fraud / upfront payment schemes
const HIGH_RISK_SCAM_PATTERNS = [
  /\b(send\s+\d+(\.\d+)?\s*(eth|btc|sol|usdt|crypto))\b/i,
  /\b(guaranteed\s+(crypto|roi|wealth|daily\s+profit))\b/i,
  /\b(join\s+telegram\s+channel\s*@[\w\d_]+)\b/i,
  /\b(pay\s*(registration|processing|interview)\s*fee\s*to\s*(gpay|phonepe|upi|personal\s*account))\b/i,
  /\b(work\s*from\s*home\s*earn\s*\d{4,}\s*per\s*day\s*no\s*experience)\b/i,
  /\b(free\s*bitcoin\s*giveaway)\b/i,
  /\b(double\s*your\s*money\s*in\s*\d+\s*(days|hours))\b/i,
  /\b(whatsapp\s*admin\s*for\s*direct\s*selection)\b/i,
  /\b(wire\s*transfer\s*security\s*deposit)\b/i,
  /\b(pyramid\s*scheme|multi-level\s*marketing|ponzi)\b/i,
]

// Low quality / placeholder / gibberish patterns
const PLACEHOLDER_PATTERNS = [
  /\b(asdf{2,}|qwert{2,}|zxcv{2,})\b/i,
  /\b(test\s+test\s+test\s+test)\b/i,
  /\b(lorem\s+ipsum\s+dolor\s+sit\s+amet)\b/i,
  /\b(foo\s+bar\s+baz\s+qux)\b/i,
  /\b(dummy\s+text\s+dummy\s+description)\b/i,
]

/**
 * Inspects title, description, short description, and rules for malicious or spam content.
 */
export function detectSpamAndScams(input: {
  title?: string | null
  description?: string | null
  shortDescription?: string | null
  rules?: string | null
  sourceUrl?: string | null
}): SpamDetectionResult {
  const combinedText = [
    input.title || "",
    input.shortDescription || "",
    input.description || "",
    input.rules || "",
  ].join(" ").toLowerCase()

  const flaggedPatterns: string[] = []
  const reasons: string[] = []

  // Check 1: High-risk financial scam / crypto patterns
  let highRiskMatches = 0
  for (const pattern of HIGH_RISK_SCAM_PATTERNS) {
    if (pattern.test(combinedText)) {
      highRiskMatches++
      flaggedPatterns.push(pattern.source)
      reasons.push(`Contains high-risk scam phrase: "${pattern.source}"`)
    }
  }

  // Check 2: Low quality placeholder / gibberish patterns
  let placeholderMatches = 0
  for (const pattern of PLACEHOLDER_PATTERNS) {
    if (pattern.test(combinedText)) {
      placeholderMatches++
      flaggedPatterns.push(pattern.source)
      reasons.push(`Contains developer placeholder or gibberish text: "${pattern.source}"`)
    }
  }

  // Check 3: Suspicious Telegram/WhatsApp only contact without corporate or academic domain
  if (
    /t\.me\/|wa\.me\//i.test(combinedText) &&
    !/@(iit|nit|iiit|gov\.in|nic\.in|edu|ac\.in|unstop|devpost|google|microsoft|amazon)/i.test(
      combinedText + " " + (input.sourceUrl || "")
    ) &&
    /direct\s*hire|fee|payment/i.test(combinedText)
  ) {
    highRiskMatches++
    reasons.push("Unverified messaging-only redirect with payment or direct hiring claims")
  }

  // Check 4: Title consists only of symbols or extreme brevity
  const trimmedTitle = (input.title || "").trim()
  if (trimmedTitle.length > 0 && trimmedTitle.length < 4) {
    reasons.push("Title is suspiciously short (< 4 characters)")
    placeholderMatches++
  }

  // Calculate scores
  let spamConfidence = 0.0

  if (highRiskMatches >= 2) {
    spamConfidence = 0.98
  } else if (highRiskMatches === 1) {
    spamConfidence = 0.85
  } else if (placeholderMatches >= 2) {
    spamConfidence = 0.75
  } else if (placeholderMatches === 1) {
    spamConfidence = 0.40
  }

  const isSpam = spamConfidence >= 0.70
  const safetyScore = Math.max(0.0, Math.min(1.0, 1.0 - spamConfidence))

  return {
    isSpam,
    spamConfidence,
    safetyScore,
    flaggedPatterns,
    reasons,
  }
}
