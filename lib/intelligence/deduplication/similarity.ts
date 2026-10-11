const STOP_WORDS = new Set([
  "and",
  "the",
  "of",
  "in",
  "for",
  "at",
  "by",
  "with",
  "on",
  "a",
  "an",
  "to",
  "is",
  "are",
  "from",
  "or",
])

/**
 * Normalize a web URL for reliable duplicate comparison.
 * Strips tracking query parameters, hashes, www prefix, and trailing slashes.
 */
export function normalizeUrlForComparison(rawUrl?: string | null): string | null {
  if (!rawUrl || typeof rawUrl !== "string") return null
  try {
    const parsed = new URL(rawUrl.trim())

    // Strip common tracking parameters
    const paramsToDelete: string[] = []
    parsed.searchParams.forEach((_, key) => {
      const lower = key.toLowerCase()
      if (
        lower.startsWith("utm_") ||
        lower === "ref" ||
        lower === "source" ||
        lower === "fbclid" ||
        lower === "gclid" ||
        lower === "trk" ||
        lower === "sessionid"
      ) {
        paramsToDelete.push(key)
      }
    })
    paramsToDelete.forEach((key) => parsed.searchParams.delete(key))

    let hostname = parsed.hostname.toLowerCase()
    if (hostname.startsWith("www.")) {
      hostname = hostname.substring(4)
    }

    let pathname = parsed.pathname.toLowerCase()
    if (pathname.endsWith("/") && pathname.length > 1) {
      pathname = pathname.slice(0, -1)
    }

    const search = parsed.searchParams.toString()
    return `${hostname}${pathname}${search ? `?${search}` : ""}`
  } catch {
    // If not a full URL, strip whitespace and lower-case
    return rawUrl.trim().toLowerCase().replace(/^https?:\/\/(?:www\.)?/, "").replace(/\/$/, "")
  }
}

/**
 * Clean text into normalized tokens without punctuation and stop words.
 */
export function cleanAndTokenize(text?: string | null): string[] {
  if (!text || typeof text !== "string") return []

  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
}

/**
 * Jaccard token set similarity (0.0 to 1.0).
 */
export function jaccardSimilarity(tokensA: string[], tokensB: string[]): number {
  if (tokensA.length === 0 && tokensB.length === 0) return 1.0
  if (tokensA.length === 0 || tokensB.length === 0) return 0.0

  const setA = new Set(tokensA)
  const setB = new Set(tokensB)

  let intersection = 0
  for (const item of setA) {
    if (setB.has(item)) intersection++
  }

  const union = new Set([...tokensA, ...tokensB]).size
  return union === 0 ? 0 : intersection / union
}

/**
 * Levenshtein distance between two strings.
 */
export function levenshteinDistance(a: string, b: string): number {
  const m = a.length
  const n = b.length
  if (m === 0) return n
  if (n === 0) return m

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))

  for (let i = 0; i <= m; i++) dp[i][0] = i
  for (let j = 0; j <= n; j++) dp[0][j] = j

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1, // deletion
        dp[i][j - 1] + 1, // insertion
        dp[i - 1][j - 1] + cost // substitution
      )
    }
  }

  return dp[m][n]
}

/**
 * Normalized Levenshtein similarity (0.0 to 1.0).
 */
export function levenshteinSimilarity(a: string, b: string): number {
  const maxLen = Math.max(a.length, b.length)
  if (maxLen === 0) return 1.0
  const dist = levenshteinDistance(a, b)
  return 1 - dist / maxLen
}

/**
 * Character N-Gram Dice coefficient similarity (0.0 to 1.0).
 */
export function ngramSimilarity(a: string, b: string, n = 3): number {
  const cleanA = a.toLowerCase().replace(/[^\w]/g, "")
  const cleanB = b.toLowerCase().replace(/[^\w]/g, "")

  if (cleanA === cleanB) return 1.0
  if (cleanA.length < n || cleanB.length < n) {
    return levenshteinSimilarity(cleanA, cleanB)
  }

  const ngramsA = new Map<string, number>()
  for (let i = 0; i <= cleanA.length - n; i++) {
    const gram = cleanA.substring(i, i + n)
    ngramsA.set(gram, (ngramsA.get(gram) || 0) + 1)
  }

  let intersection = 0
  for (let i = 0; i <= cleanB.length - n; i++) {
    const gram = cleanB.substring(i, i + n)
    const count = ngramsA.get(gram) || 0
    if (count > 0) {
      intersection++
      ngramsA.set(gram, count - 1)
    }
  }

  const totalGrams = cleanA.length - n + 1 + (cleanB.length - n + 1)
  return totalGrams === 0 ? 0 : (2 * intersection) / totalGrams
}

/**
 * Comprehensive Title Similarity:
 * Combines token overlap (Jaccard), character n-grams, and edit distance.
 * Gracefully handles variations like:
 * "AI Hackathon 2026" vs "AI Innovation Hackathon" vs "AI Hack 2026".
 */
export function calculateTitleSimilarity(titleA: string, titleB: string): number {
  const cleanA = (titleA || "").trim()
  const cleanB = (titleB || "").trim()

  if (!cleanA || !cleanB) return 0.0
  if (cleanA.toLowerCase() === cleanB.toLowerCase()) return 1.0

  const tokensA = cleanAndTokenize(cleanA)
  const tokensB = cleanAndTokenize(cleanB)

  const jaccard = jaccardSimilarity(tokensA, tokensB)
  const ngram = ngramSimilarity(cleanA, cleanB, 3)
  const lev = levenshteinSimilarity(cleanA.toLowerCase(), cleanB.toLowerCase())

  // Token containment (e.g. subset overlap)
  const setA = new Set(tokensA)
  const setB = new Set(tokensB)
  let common = 0
  for (const t of setA) {
    if (setB.has(t)) common++
  }
  const minLen = Math.min(tokensA.length, tokensB.length)
  const containment = minLen > 0 ? common / minLen : 0

  // Weighted score: 35% token Jaccard + 25% containment + 25% ngram + 15% edit similarity
  const composite = jaccard * 0.35 + containment * 0.25 + ngram * 0.25 + lev * 0.15
  return Math.round(composite * 1000) / 1000
}

/**
 * Compare dates (start date, end date, or deadline) with tolerance.
 */
export function calculateDateSimilarity(
  dateA?: string | null,
  dateB?: string | null
): number {
  if (!dateA && !dateB) return 0.5 // neutral
  if (!dateA || !dateB) return 0.5 // neutral when only one has date

  const timeA = new Date(dateA).getTime()
  const timeB = new Date(dateB).getTime()

  if (isNaN(timeA) || isNaN(timeB)) return 0.5

  const diffMs = Math.abs(timeA - timeB)
  const diffDays = diffMs / (1000 * 60 * 60 * 24)

  if (diffDays <= 0.5) return 1.0 // Same day
  if (diffDays <= 3) return 0.85 // Weekend timezone offset
  if (diffDays <= 14) return 0.65 // Within 2 weeks
  if (diffDays <= 31) return 0.45 // Same month

  // If different years, strong mismatch
  const yearA = new Date(dateA).getFullYear()
  const yearB = new Date(dateB).getFullYear()
  if (yearA !== yearB) return 0.0

  return 0.2
}

/**
 * Compare organization / company names.
 */
export function calculateOrganizerSimilarity(
  orgA?: string | null,
  orgB?: string | null
): number {
  if (!orgA && !orgB) return 0.5 // neutral
  if (!orgA || !orgB) return 0.5 // neutral

  const cleanA = orgA.trim().toLowerCase()
  const cleanB = orgB.trim().toLowerCase()

  if (cleanA === cleanB) return 1.0

  // Known organization aliases & acronyms
  const KNOWN_ORGANIZER_ALIASES: Array<[RegExp, RegExp]> = [
    [/meity/i, /(?:ministry of electronics|it ministry)/i],
    [/isro/i, /indian space research/i],
    [/drdo/i, /defence research/i],
    [/aicte/i, /all india council for technical education/i],
    [/deepmind/i, /google deepmind/i],
    [/microsoft/i, /microsoft research/i],
    [/meta/i, /meta platforms|facebook/i],
  ]

  for (const [patternA, patternB] of KNOWN_ORGANIZER_ALIASES) {
    if (
      (patternA.test(cleanA) && patternB.test(cleanB)) ||
      (patternB.test(cleanA) && patternA.test(cleanB))
    ) {
      return 0.95
    }
  }

  // Substring containment (e.g. "Google DeepMind" vs "DeepMind")
  if (cleanA.includes(cleanB) || cleanB.includes(cleanA)) return 0.9

  const tokensA = cleanAndTokenize(cleanA)
  const tokensB = cleanAndTokenize(cleanB)

  const jaccard = jaccardSimilarity(tokensA, tokensB)
  if (jaccard > 0.5) return 0.85
  if (jaccard > 0.2) return 0.65

  return 0.1 // Distinct organizers
}

/**
 * Compare location and mode.
 */
export function calculateLocationSimilarity(
  modeA?: string | null,
  modeB?: string | null,
  cityA?: string | null,
  cityB?: string | null
): number {
  const isOnlineA = modeA === "online" || !cityA
  const isOnlineB = modeB === "online" || !cityB

  if (isOnlineA && isOnlineB) return 1.0 // Both online/remote

  if (cityA && cityB) {
    const cleanCityA = cityA.trim().toLowerCase()
    const cleanCityB = cityB.trim().toLowerCase()
    if (cleanCityA === cleanCityB) return 1.0
    return 0.1 // Distinct physical cities
  }

  return 0.5 // Neutral
}

/**
 * Compare prize pools.
 */
export function calculatePrizeSimilarity(
  prizeA?: number | null,
  prizeB?: number | null,
  curA: string = "INR",
  curB: string = "INR"
): number {
  if (prizeA === null || prizeA === undefined || prizeB === null || prizeB === undefined) {
    return 0.5 // neutral
  }

  if (prizeA === 0 && prizeB === 0) return 1.0
  if (curA.toUpperCase() !== curB.toUpperCase()) return 0.3

  const ratio = Math.min(prizeA, prizeB) / Math.max(prizeA, prizeB)
  if (ratio >= 0.95) return 1.0
  if (ratio >= 0.8) return 0.85
  if (ratio >= 0.5) return 0.6

  return 0.2
}
