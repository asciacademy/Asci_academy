/**
 * ASCI Section Detector
 * Identifies major structural resume sections from normalized text lines.
 */

export type SectionType =
  | "header"
  | "summary"
  | "education"
  | "experience"
  | "projects"
  | "skills"
  | "certifications"
  | "achievements"
  | "unknown"

export interface DetectedSection {
  type: SectionType
  heading: string
  lines: string[]
  startLine: number
  endLine: number
}

// Canonical section regex mappings
const SECTION_HEADING_PATTERNS: { type: SectionType; regex: RegExp }[] = [
  {
    type: "education",
    regex: /^(education|academic background|academics|qualifications|academic credentials|educational background)$/i,
  },
  {
    type: "experience",
    regex: /^(work experience|experience|professional experience|employment history|work history|industry experience|internships)$/i,
  },
  {
    type: "projects",
    regex: /^(projects|technical projects|key projects|academic projects|personal projects|open source|portfolio projects)$/i,
  },
  {
    type: "skills",
    regex: /^(skills|technical skills|core competencies|skills & tools|technologies|technical proficiencies|programming skills|tools & technologies)$/i,
  },
  {
    type: "certifications",
    regex: /^(certifications|licenses & certifications|credentials|courses & certificates|accreditations|verified credentials)$/i,
  },
  {
    type: "achievements",
    regex: /^(achievements|honors & awards|awards|competitions|hackathons & awards|extracurricular)$/i,
  },
  {
    type: "summary",
    regex: /^(summary|professional summary|executive summary|about me|career objective|profile|objective)$/i,
  },
]

/**
 * Checks if a line is likely a section heading
 */
export function isSectionHeading(line: string): { isHeading: boolean; type?: SectionType; headingText?: string } {
  const clean = line.replace(/^[#\-_*=•\d.\s]+/, "").replace(/[:\-_*=•\s]+$/, "").trim()
  if (!clean || clean.length > 50) return { isHeading: false }

  // Check against canonical patterns
  for (const item of SECTION_HEADING_PATTERNS) {
    if (item.regex.test(clean)) {
      return { isHeading: true, type: item.type, headingText: clean }
    }
  }

  // Check for ALL CAPS short phrases that match section keywords
  const isAllCaps = clean === clean.toUpperCase() && clean.length >= 4 && /^[A-Z\s&/]+$/.test(clean)
  if (isAllCaps) {
    for (const item of SECTION_HEADING_PATTERNS) {
      if (clean.toLowerCase().includes(item.type)) {
        return { isHeading: true, type: item.type, headingText: clean }
      }
    }
  }

  return { isHeading: false }
}

/**
 * Segments document lines into distinct sections
 */
export function detectSections(linesOrText: string[] | string): DetectedSection[] {
  const lines = Array.isArray(linesOrText)
    ? linesOrText
    : linesOrText.split("\n").map((l) => l.trim())

  const sections: DetectedSection[] = []

  let currentType: SectionType = "header"
  let currentHeading = "Contact & Header"
  let currentLines: string[] = []
  let currentStart = 0

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const headingCheck = isSectionHeading(line)

    if (headingCheck.isHeading && headingCheck.type) {
      // Save existing section if non-empty
      if (currentLines.length > 0) {
        sections.push({
          type: currentType,
          heading: currentHeading,
          lines: currentLines,
          startLine: currentStart,
          endLine: i - 1,
        })
      }

      currentType = headingCheck.type
      currentHeading = headingCheck.headingText || line
      currentLines = []
      currentStart = i
    } else {
      currentLines.push(line)
    }
  }

  // Push final section
  if (currentLines.length > 0) {
    sections.push({
      type: currentType,
      heading: currentHeading,
      lines: currentLines,
      startLine: currentStart,
      endLine: lines.length - 1,
    })
  }

  return sections
}
