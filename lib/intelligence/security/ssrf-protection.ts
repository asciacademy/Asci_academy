/**
 * SSRF Protection & URL Validation Utility.
 *
 * Prevents Server-Side Request Forgery (SSRF) when crawling or fetching
 * opportunity sources, application URLs, or webhooks.
 *
 * Strictly blocks:
 * - Non-HTTP/HTTPS schemes (file://, ftp://, gopher://, data://, blob://)
 * - Loopback addresses (127.0.0.1, localhost, ::1, 0.0.0.0)
 * - RFC 1918 Private IPv4 subnets (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16)
 * - Cloud provider metadata endpoints (169.254.169.254, metadata.google.internal, 169.254.0.0/16)
 * - IPv6 Unique Local and Link-Local addresses (fc00::/7, fe80::/10)
 * - Reserved internal domain suffixes (.local, .internal, .lan, .corp, .test)
 */

export interface UrlValidationResult {
  valid: boolean
  sanitizedUrl?: string
  reason?: string
}

// Regex patterns for private and reserved IPv4 ranges
const PRIVATE_IPV4_PATTERNS = [
  /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/, // 127.0.0.0/8 (Loopback)
  /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/, // 10.0.0.0/8 (Private)
  /^172\.(1[6-9]|2[0-9]|3[0-1])\.\d{1,3}\.\d{1,3}$/, // 172.16.0.0/12 (Private)
  /^192\.168\.\d{1,3}\.\d{1,3}$/, // 192.168.0.0/16 (Private)
  /^169\.254\.\d{1,3}\.\d{1,3}$/, // 169.254.0.0/16 (Link-Local & Cloud Metadata)
  /^0\.0\.0\.0$/, // Current network
  /^255\.255\.255\.255$/, // Broadcast
]

// Blocked hostnames known to resolve locally or to cloud instance metadata
const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "127.0.0.1",
  "::1",
  "0.0.0.0",
  "metadata.google.internal",
  "metadata",
  "instance-data",
  "169.254.169.254",
])

// Blocked domain suffixes
const BLOCKED_SUFFIXES = [
  ".local",
  ".internal",
  ".lan",
  ".corp",
  ".home",
  ".test",
  ".example",
  ".invalid",
  ".localhost",
]

/**
 * Validates a target URL against SSRF vulnerabilities before any network fetch occurs.
 */
export function validateUrlSafeForFetch(
  rawUrl: string,
  options: {
    allowedProtocols?: string[]
    allowHttp?: boolean
  } = {}
): UrlValidationResult {
  if (!rawUrl || typeof rawUrl !== "string") {
    return { valid: false, reason: "URL must be a non-empty string" }
  }

  const trimmed = rawUrl.trim()
  if (trimmed.length > 2048) {
    return { valid: false, reason: "URL exceeds maximum length of 2048 characters" }
  }

  let parsed: URL
  try {
    parsed = new URL(trimmed)
  } catch {
    return { valid: false, reason: "Malformed URL syntax" }
  }

  // 1. Enforce safe protocols
  const protocol = parsed.protocol.toLowerCase()
  const allowedProtocols = options.allowedProtocols ?? (options.allowHttp ? ["https:", "http:"] : ["https:", "http:"])
  if (!allowedProtocols.includes(protocol)) {
    return { valid: false, reason: `Protocol '${protocol}' is forbidden (allowed: ${allowedProtocols.join(", ")})` }
  }

  // 2. Enforce valid hostname
  const hostname = parsed.hostname.toLowerCase()
  if (!hostname || hostname.length === 0) {
    return { valid: false, reason: "URL missing valid hostname" }
  }

  // 3. Check blocked hostnames
  if (BLOCKED_HOSTNAMES.has(hostname)) {
    return { valid: false, reason: `Hostname '${hostname}' is a reserved internal or loopback address` }
  }

  // 4. Check blocked suffixes
  for (const suffix of BLOCKED_SUFFIXES) {
    if (hostname.endsWith(suffix)) {
      return { valid: false, reason: `Hostname '${hostname}' uses forbidden internal suffix '${suffix}'` }
    }
  }

  // 5. Check IPv4 ranges
  for (const pattern of PRIVATE_IPV4_PATTERNS) {
    if (pattern.test(hostname)) {
      return { valid: false, reason: `IP address '${hostname}' belongs to a private, loopback, or metadata subnet` }
    }
  }

  // 6. Check IPv6 notation (enclosed in brackets in URLs, e.g. [::1])
  const cleanIpv6 = hostname.replace(/^\[|\]$/g, "")
  if (
    cleanIpv6 === "::1" ||
    cleanIpv6 === "::" ||
    cleanIpv6.startsWith("fc") ||
    cleanIpv6.startsWith("fd") ||
    cleanIpv6.startsWith("fe80")
  ) {
    return { valid: false, reason: `IPv6 address '${hostname}' is private or loopback` }
  }

  // 7. Check for embedded credentials (e.g. https://user:pass@host)
  if (parsed.username || parsed.password) {
    return { valid: false, reason: "URLs with embedded authentication credentials are not permitted" }
  }

  // 8. Enforce standard ports (80, 443, or empty default)
  if (parsed.port && parsed.port !== "80" && parsed.port !== "443") {
    // Block common internal service ports
    const portNum = parseInt(parsed.port, 10)
    if (
      (portNum >= 1 && portNum <= 1024 && portNum !== 80 && portNum !== 443) ||
      portNum === 3000 ||
      portNum === 5000 ||
      portNum === 5432 ||
      portNum === 6379 ||
      portNum === 8000 ||
      portNum === 8080 ||
      portNum === 8443 ||
      portNum === 9000 ||
      portNum === 9200
    ) {
      return { valid: false, reason: `Port ${portNum} is restricted for SSRF mitigation` }
    }
  }

  return {
    valid: true,
    sanitizedUrl: parsed.toString(),
  }
}

/**
 * Safe fetch wrapper that validates target URL against SSRF and enforces a bounded timeout.
 */
export async function safeFetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs: number = 10000
): Promise<Response> {
  const validation = validateUrlSafeForFetch(url)
  if (!validation.valid || !validation.sanitizedUrl) {
    throw new Error(`[SSRF Defense] Blocked outbound request to '${url}': ${validation.reason}`)
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(validation.sanitizedUrl, {
      ...init,
      signal: controller.signal,
    })
    return response
  } catch (err: any) {
    if (err.name === "AbortError") {
      throw new Error(`Request timed out after ${timeoutMs}ms for ${validation.sanitizedUrl}`)
    }
    throw err
  } finally {
    clearTimeout(timeoutId)
  }
}
