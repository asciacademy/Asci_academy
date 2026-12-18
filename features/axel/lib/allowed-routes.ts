/**
 * Explicit allowlist of internal application routes Axel is allowed to navigate to.
 * Blocks external URLs, javascript: URIs, protocol-relative URLs, path traversal, and unknown paths.
 */
const EXACT_ALLOWED_ROUTES = new Set<string>([
  "/",
  "/about",
  "/achievements",
  "/axel",
  "/build",
  "/career",
  "/career/applications",
  "/career/assistant",
  "/career/auto-apply",
  "/career/goal-engine",
  "/career/preferences",
  "/career/resume-analyzer",
  "/career/resume-optimizer",
  "/career/workspace",
  "/certificates",
  "/challenges",
  "/community",
  "/compete",
  "/competitions",
  "/contact",
  "/courses",
  "/dashboard",
  "/dashboard/applications",
  "/dashboard/axel",
  "/dashboard/career",
  "/dashboard/certificates",
  "/dashboard/community",
  "/dashboard/compete",
  "/dashboard/courses",
  "/dashboard/learning",
  "/dashboard/live-classes",
  "/dashboard/mentors",
  "/dashboard/notifications",
  "/dashboard/opportunities",
  "/dashboard/paths",
  "/dashboard/practice",
  "/dashboard/practice/arena",
  "/dashboard/profile",
  "/dashboard/projects",
  "/dashboard/purchases",
  "/dashboard/recommended",
  "/dashboard/saved",
  "/discover",
  "/dsa",
  "/dsa/a2z-sheet",
  "/explore",
  "/internships",
  "/jobs",
  "/learn",
  "/learning",
  "/live-classes",
  "/opportunities",
  "/paths",
  "/practice",
  "/pricing",
  "/profile",
  "/programs",
  "/projects",
  "/resume",
  "/resume/optimizer",
  "/sandbox/call-stack",
  "/saved",
  "/search",
  "/settings",
  "/tutorials",
])

const PATTERN_ALLOWED_ROUTES: RegExp[] = [
  /^\/courses\/[a-z0-9-]+(?:\/learn(?:\/[a-z0-9-]+\/[a-z0-9-]+)?)?$/i,
  /^\/learn\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/i,
  /^\/programs\/[a-z0-9-]+(?:\/course)?$/i,
  /^\/paths\/[a-z0-9-]+$/i,
  /^\/tutorials\/[a-z0-9-]+(?:\/[a-z0-9-]+)?$/i,
  /^\/practice\/[a-z0-9-]+$/i,
  /^\/dsa\/problems?\/[a-z0-9-]+$/i,
  /^\/projects\/[a-z0-9-]+$/i,
  /^\/opportunities\/[a-z0-9-]+$/i,
  /^\/competitions\/[a-z0-9-]+$/i,
  /^\/internships\/[a-z0-9-]+$/i,
  /^\/jobs\/[a-z0-9-]+$/i,
  /^\/certificates\/[a-z0-9_-]+$/i,
  /^\/verify\/[a-z0-9_-]+$/i,
  /^\/u\/[a-z0-9_.-]+$/i,
]

export function isAllowedAxelRoute(target: unknown): target is string {
  if (typeof target !== "string") return false
  const trimmed = target.trim()
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return false
  if (trimmed.includes("\\") || trimmed.includes("..") || /[\u0000-\u001f]/.test(trimmed)) return false

  // Strip safe fragment/query before checking pathname
  const pathOnly = trimmed.split(/[?#]/)[0]
  if (EXACT_ALLOWED_ROUTES.has(pathOnly)) return true
  return PATTERN_ALLOWED_ROUTES.some((pattern) => pattern.test(pathOnly))
}

export function sanitizeAxelTarget(target: unknown): string | undefined {
  return isAllowedAxelRoute(target) ? target.trim() : undefined
}
