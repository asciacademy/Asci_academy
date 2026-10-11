/**
 * ASCI Resume Analyzer Engine
 * End-to-end Pipeline:
 * Resume -> Document Parser -> Text Extraction -> Section Detection -> Information Extraction -> Validation -> Quality Analysis -> Career Profile Sync
 */

import { parseDocument, normalizeResumeText } from "./document-parser"
import { detectSections } from "./section-detector"
import { extractStructuredResume } from "./information-extractor"
import { analyzeResumeQuality } from "./quality-analyzer"
import { generateResumeRecommendations } from "./recommendation-engine"
import type { ResumeAnalysisResult } from "./types"

export * from "./types"
export * from "./document-parser"
export * from "./section-detector"
export * from "./information-extractor"
export * from "./quality-analyzer"
export * from "./recommendation-engine"

/**
 * Runs the complete production resume analysis pipeline
 */
export async function analyzeResumeDocument(
  fileBuffer: Buffer,
  filename: string,
  fileType: "pdf" | "docx" | "txt" | string
): Promise<ResumeAnalysisResult> {
  // 1. Document Parsing & Text Extraction
  const parseResult = await parseDocument(fileBuffer, fileType)

  // 2. Section Detection
  const detectedSections = detectSections(parseResult.normalizedLines)

  // 3. Information Extraction
  const extractedProfile = extractStructuredResume(detectedSections, parseResult.text)

  // 4. Quality & Gap Analysis
  const qualityReport = analyzeResumeQuality(extractedProfile, detectedSections, parseResult.text)

  // 5. Intelligent Recommendations (Courses, Certifications, Jobs, Internships)
  const recommendations = generateResumeRecommendations(extractedProfile, qualityReport)

  const cleanFileType = fileType.toLowerCase().replace(".", "") as "pdf" | "docx" | "txt"

  return {
    filename,
    fileType: ["pdf", "docx", "txt"].includes(cleanFileType) ? cleanFileType : "pdf",
    fileSizeBytes: fileBuffer.length,
    extractedProfile,
    qualityReport,
    recommendations,
    analyzedAt: new Date().toISOString(),
  }
}

/**
 * Synchronous text parser for instant text analysis and testing
 */
export function parseResumeText(
  rawText: string,
  filename: string = "resume.txt"
): ResumeAnalysisResult {
  const normalized = parseDocumentTextDirect(rawText)
  const detectedSections = detectSections(normalized.lines)
  const extractedProfile = extractStructuredResume(detectedSections, normalized.text)
  const qualityReport = analyzeResumeQuality(extractedProfile, detectedSections, normalized.text)
  const recommendations = generateResumeRecommendations(extractedProfile, qualityReport)

  return {
    filename,
    fileType: "txt",
    fileSizeBytes: Buffer.byteLength(rawText, "utf8"),
    extractedProfile,
    qualityReport,
    recommendations,
    analyzedAt: new Date().toISOString(),
  }
}

function parseDocumentTextDirect(rawText: string): { text: string; lines: string[] } {
  const cleaned = normalizeResumeText(rawText)
  const lines = cleaned
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)

  return { text: cleaned, lines }
}

/**
 * Validates extracted candidate profile against core section requirements
 */
export function validateResumeData(profile: import("./types").StructuredResumeData): {
  isValid: boolean
  errors: string[]
  warnings: string[]
} {
  const errors: string[] = []
  const warnings: string[] = []

  if (profile.experience.length === 0 && profile.projects.length === 0) {
    errors.push("Missing Work Experience or Projects section.")
  }

  if (!profile.personal.name || profile.personal.name === "Software Candidate") {
    warnings.push("Candidate name could not be reliably extracted.")
  }

  if (!profile.personal.email) {
    warnings.push("No email address found.")
  }

  if (profile.education.length === 0) {
    warnings.push("No education history detected.")
  }

  const totalSkills =
    profile.skills.languages.length +
    profile.skills.frameworks.length +
    profile.skills.databases.length +
    profile.skills.cloud.length +
    profile.skills.devops.length +
    profile.skills.ai_ml.length +
    profile.skills.tools.length +
    profile.skills.soft_skills.length

  if (totalSkills === 0) {
    warnings.push("No technical skills detected.")
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  }
}

