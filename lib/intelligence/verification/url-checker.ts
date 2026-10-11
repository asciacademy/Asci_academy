/**
 * ASCI Opportunity Verification Engine - URL Accessibility & Authenticity Prober
 */

export interface UrlCheckResult {
  url: string
  isValidFormat: boolean
  isAccessible: boolean
  httpStatus: number
  latencyMs: number
  isFakeOrBlacklisted: boolean
  reason?: string
}

// Known invalid, mock, localhost, or obvious fake domains used in scraping/testing
const BLACKLISTED_OR_TEST_DOMAINS = [
  "invalid",
  "test",
  "example.com",
  "example.org",
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "fake-url-not-exist.xyz",
  "fake-url.com",
  "broken-link.invalid",
]

/**
 * Validates syntax, protocol, and hostname of an opportunity URL.
 */
export function validateUrlSyntax(urlString?: string | null): {
  isValid: boolean
  parsedUrl: URL | null
  isFakeOrBlacklisted: boolean
  reason?: string
} {
  if (!urlString || typeof urlString !== "string" || !urlString.trim()) {
    return {
      isValid: false,
      parsedUrl: null,
      isFakeOrBlacklisted: false,
      reason: "URL is empty or undefined",
    }
  }

  const trimmed = urlString.trim()

  try {
    const parsed = new URL(trimmed)

    // Only allow http: and https: protocols
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return {
        isValid: false,
        parsedUrl: null,
        isFakeOrBlacklisted: true,
        reason: `Unsupported URL protocol: "${parsed.protocol}" (only http/https permitted)`,
      }
    }

    const hostname = parsed.hostname.toLowerCase()

    // Check for fake, local, or placeholder domains
    const isBlacklisted = BLACKLISTED_OR_TEST_DOMAINS.some(
      (b) => hostname === b || hostname.endsWith(`.${b}`) || hostname.includes("fake-url")
    )

    if (isBlacklisted) {
      return {
        isValid: false,
        parsedUrl: parsed,
        isFakeOrBlacklisted: true,
        reason: `URL domain "${hostname}" is flagged as a test, fake, or local address`,
      }
    }

    // Must have a valid dot in the hostname (e.g. "google.com")
    if (!hostname.includes(".") || hostname.startsWith(".") || hostname.endsWith(".")) {
      return {
        isValid: false,
        parsedUrl: parsed,
        isFakeOrBlacklisted: true,
        reason: `Invalid hostname structure: "${hostname}"`,
      }
    }

    return {
      isValid: true,
      parsedUrl: parsed,
      isFakeOrBlacklisted: false,
    }
  } catch (err) {
    return {
      isValid: false,
      parsedUrl: null,
      isFakeOrBlacklisted: true,
      reason: `Malformed URL structure: ${(err as Error).message}`,
    }
  }
}

/**
 * Probes URL reachability via HTTP HEAD or GET.
 * Accepts an optional custom `httpProber` for mock testing or specialized proxy environments.
 */
export async function probeUrlAccessibility(
  urlString: string,
  options?: {
    customProber?: (url: string) => Promise<{ ok: boolean; status: number; latencyMs?: number }>
    timeoutMs?: number
  }
): Promise<UrlCheckResult> {
  const syntax = validateUrlSyntax(urlString)

  if (!syntax.isValid) {
    return {
      url: urlString,
      isValidFormat: false,
      isAccessible: false,
      httpStatus: 0,
      latencyMs: 0,
      isFakeOrBlacklisted: syntax.isFakeOrBlacklisted,
      reason: syntax.reason || "Invalid URL format",
    }
  }

  // 1. If custom prober supplied, use it (ideal for unit/integration testing)
  if (options?.customProber) {
    try {
      const probe = await options.customProber(urlString)
      return {
        url: urlString,
        isValidFormat: true,
        isAccessible: probe.ok && probe.status >= 200 && probe.status < 400,
        httpStatus: probe.status,
        latencyMs: probe.latencyMs || 25,
        isFakeOrBlacklisted: false,
        reason: probe.ok ? undefined : `Prober returned HTTP status ${probe.status}`,
      }
    } catch (err) {
      return {
        url: urlString,
        isValidFormat: true,
        isAccessible: false,
        httpStatus: 500,
        latencyMs: 0,
        isFakeOrBlacklisted: false,
        reason: (err as Error).message,
      }
    }
  }

  // 2. Default real HTTP probe with HEAD followed by GET fallback
  const start = performance.now()
  const timeout = options?.timeoutMs || 5000

  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout)

    let response: Response
    try {
      response = await fetch(urlString, {
        method: "HEAD",
        signal: controller.signal,
        headers: {
          "User-Agent": "ASCI-Opportunity-Verification-Engine/1.0 (+https://asci.academy)",
        },
      })
    } catch {
      // Some servers block HEAD; fallback to lightweight GET with range 0-0
      response = await fetch(urlString, {
        method: "GET",
        signal: controller.signal,
        headers: {
          "User-Agent": "ASCI-Opportunity-Verification-Engine/1.0 (+https://asci.academy)",
          Range: "bytes=0-100",
        },
      })
    } finally {
      clearTimeout(timer)
    }

    const latencyMs = Math.round(performance.now() - start)
    const isAccessible = response.status >= 200 && response.status < 400

    return {
      url: urlString,
      isValidFormat: true,
      isAccessible,
      httpStatus: response.status,
      latencyMs,
      isFakeOrBlacklisted: false,
      reason: isAccessible ? undefined : `Server returned non-success status code ${response.status}`,
    }
  } catch (err) {
    const latencyMs = Math.round(performance.now() - start)
    const isAbort = (err as Error).name === "AbortError"

    return {
      url: urlString,
      isValidFormat: true,
      isAccessible: false,
      httpStatus: isAbort ? 408 : 0,
      latencyMs,
      isFakeOrBlacklisted: false,
      reason: isAbort ? `HTTP probe timed out after ${timeout}ms` : (err as Error).message,
    }
  }
}
