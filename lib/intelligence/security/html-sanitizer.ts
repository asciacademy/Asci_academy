/**
 * HTML Sanitization Module for Untrusted External Webpage Content.
 *
 * Treats all crawled external webpage content as completely untrusted input.
 * Strips script tags, iframes, dangerous attributes, and javascript URLs
 * before storing or feeding to the normalization and indexing engine.
 */

// Dangerous HTML tag names to completely remove (including their inner content)
const REMOVE_TAGS_WITH_CONTENT = [
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "applet",
  "noframes",
  "noscript",
  "canvas",
]

// Dangerous standalone tags to remove
const STRIP_DANGEROUS_TAGS = [
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "option",
  "meta",
  "link",
  "base",
]

/**
 * Sanitizes raw HTML from crawled web pages into safe, clean text or markup.
 */
export function sanitizeUntrustedHtml(
  rawHtml: string,
  options: {
    maxCharacters?: number
    preserveParagraphs?: boolean
  } = {}
): string {
  if (!rawHtml || typeof rawHtml !== "string") {
    return ""
  }

  let text = rawHtml

  // 1. Remove dangerous tags and everything inside them (e.g. <script>...</script>)
  for (const tag of REMOVE_TAGS_WITH_CONTENT) {
    const regex = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi")
    text = text.replace(regex, "")
    // Also remove self-closing or unclosed variants
    const selfClosing = new RegExp(`<${tag}\\b[^>]*\\/?>`, "gi")
    text = text.replace(selfClosing, "")
  }

  // 2. Remove other standalone dangerous tags
  for (const tag of STRIP_DANGEROUS_TAGS) {
    const regex = new RegExp(`<\\/?${tag}\\b[^>]*>`, "gi")
    text = text.replace(regex, "")
  }

  // 3. Strip inline event handlers (e.g. onload="...", onclick="...", etc.)
  text = text.replace(/\s+on[a-zA-Z]+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, "")

  // 4. Strip dangerous URI schemes (javascript:, vbscript:, data:text/html)
  text = text.replace(/(?:href|src)\s*=\s*(?:['"]javascript:[^'"]*['"]|['"]vbscript:[^'"]*['"]|['"]data:text\/html[^'"]*['"])/gi, "")

  // 5. Replace block elements with line breaks if preserving paragraphs
  if (options.preserveParagraphs !== false) {
    text = text.replace(/<(?:p|div|section|article|h[1-6]|li|br|tr)\b[^>]*>/gi, "\n")
  }

  // 6. Strip all remaining HTML tags
  text = text.replace(/<[^>]+>/g, " ")

  // 7. Decode common HTML entities
  text = text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, "/")

  // 8. Collapse whitespace while preserving reasonable line structure
  text = text
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean)
    .join("\n")

  // 9. Enforce max character limit
  const maxChars = options.maxCharacters ?? 30000
  if (text.length > maxChars) {
    text = text.slice(0, maxChars) + "\n...[truncated]"
  }

  return text.trim()
}
