/**
 * ASCI Document Parser
 * Parses PDF, DOCX, and TXT resume files into normalized text lines.
 */

export interface DocumentParseResult {
  text: string
  normalizedLines: string[]
  pageCount?: number
  charCount: number
}

/**
 * Normalizes extracted text:
 * - Unifies line endings
 * - Replaces non-standard bullets with standard hyphen or bullet
 * - Removes non-printable control characters
 * - Preserves structural whitespace & paragraph breaks
 */
export function normalizeResumeText(rawText: string): string {
  if (!rawText) return ""

  return rawText
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    // Remove raw PDF binary signature and object metadata if any leaked through
    .replace(/^%PDF-[0-9.]+/gm, "")
    .replace(/^\d+\s+\d+\s+obj\b/gm, "")
    .replace(/^endobj\b/gm, "")
    .replace(/^stream\b[\s\S]*?endstream/gm, "")
    .replace(/^xref\b[\s\S]*?trailer/gm, "")
    .replace(/^startxref\b[\s\S]*$/gm, "")
    // Replace smart quotes and dashes
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    // Replace unusual bullet characters
    .replace(/[\u2022\u2023\u25E6\u2043\u2219\u25CF\u25CB\u25A0\u25A1\u25AA\u25AB]/g, "-")
    // Replace non-breaking spaces and unusual whitespace
    .replace(/[\u00A0\u1680\u180E\u2000-\u200B\u202F\u205F\u3000\uFEFF]/g, " ")
    // Remove control characters (except newline, tab)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    // Collapse multi-spaces on the same line
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    // Exclude PDF binary markers from lines
    .filter((line) => {
      const trimmed = line.trim()
      if (!trimmed) return false
      if (trimmed.startsWith("%%") || trimmed.startsWith("<<") || trimmed.startsWith(">>")) return false
      if (/^\/Filter|\/FlateDecode|\/Type\s*\/|\/Length\s+\d+/i.test(trimmed)) return false
      if (/^(obj|endobj|stream|endstream|xref|trailer|startxref)$/i.test(trimmed)) return false
      return true
    })
    .join("\n")
    // Keep max 2 consecutive blank lines
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

/**
 * Extracts visible readable text strings from a PDF buffer if standard parsing library fails.
 * Filters out raw binary streams and PDF object operators.
 */
function extractSafePdfTextStream(buffer: Buffer): string {
  const raw = buffer.toString("latin1")
  const extractedLines: string[] = []

  // Extract text within PDF text operators: (text) Tj or [(text)] TJ
  const tjRegex = /\(([^)]+)\)\s*(?:Tj|'|")/g
  let match: RegExpExecArray | null
  const matches: string[] = []

  while ((match = tjRegex.exec(raw)) !== null) {
    const textPart = match[1]
      .replace(/\\([()\\])/g, "$1")
      .replace(/\\n/g, "\n")
      .replace(/\\r/g, "")
      .trim()
    if (textPart.length > 0 && !/^[\x00-\x1F]+$/.test(textPart)) {
      matches.push(textPart)
    }
  }

  if (matches.length > 5) {
    return matches.join(" ")
  }

  // Secondary stream search: pull chunks of printable ASCII words
  const printableChunks = raw
    .replace(/[^\x20-\x7E\n\r\t]/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => {
      if (l.length < 3) return false
      if (l.startsWith("%PDF") || l.startsWith("<<") || l.startsWith(">>") || l.startsWith("xref")) return false
      if (/^(obj|endobj|stream|endstream|trailer|startxref|\/Font|\/Filter|\/Length|\/Pages|\/Catalog|\/Type)$/i.test(l)) return false
      // Must contain at least one letter
      return /[a-zA-Z]/.test(l)
    })

  return printableChunks.join("\n")
}

/**
 * Alias for normalizeResumeText
 */
export const normalizeDocumentText = normalizeResumeText

/**
 * Parses file buffer based on MIME or extension
 */
export async function parseDocument(
  buffer: Buffer,
  fileType: "pdf" | "docx" | "txt" | string
): Promise<DocumentParseResult> {
  const normalizedType = fileType.toLowerCase().replace(".", "")

  let rawText = ""
  let pageCount = 1

  if (normalizedType === "pdf") {
    try {
      // Dynamic import to keep Next.js edge/browser bundling safe
      const pdfParseModule: any = await import("pdf-parse")

      // Support pdf-parse v2 (exports PDFParse class)
      if (pdfParseModule?.PDFParse) {
        const parser = new pdfParseModule.PDFParse({ data: buffer })
        const pdfData = await parser.getText()
        rawText = pdfData?.text || ""
        pageCount = pdfData?.total || 1
        try {
          await parser.destroy()
        } catch {
          // Ignore destroy errors
        }
      } else if (pdfParseModule?.default?.PDFParse) {
        const parser = new pdfParseModule.default.PDFParse({ data: buffer })
        const pdfData = await parser.getText()
        rawText = pdfData?.text || ""
        pageCount = pdfData?.total || 1
        try {
          await parser.destroy()
        } catch {
          // Ignore destroy errors
        }
      } else if (typeof pdfParseModule === "function") {
        // Fallback for pdf-parse v1 (callable function)
        const pdfData = await pdfParseModule(buffer)
        rawText = pdfData?.text || ""
        pageCount = pdfData?.numpages || 1
      } else if (typeof pdfParseModule?.default === "function") {
        const pdfData = await pdfParseModule.default(buffer)
        rawText = pdfData?.text || ""
        pageCount = pdfData?.numpages || 1
      }
    } catch (err: any) {
      console.warn("[DocumentParser] pdf-parse primary error, attempting stream extraction:", err?.message || err)
      rawText = extractSafePdfTextStream(buffer)
    }

    // If pdf-parse returned empty or corrupted string starting with %PDF
    if (!rawText || rawText.trim().length < 15 || rawText.startsWith("%PDF-")) {
      const fallbackText = extractSafePdfTextStream(buffer)
      if (fallbackText && fallbackText.trim().length >= 15) {
        rawText = fallbackText
      } else {
        throw new Error(
          "Unable to extract text from this PDF. The document may be image-based, scanned, or password protected. Please upload a text-searchable PDF, DOCX, or TXT file."
        )
      }
    }
  } else if (normalizedType === "docx") {
    try {
      const mammothModule = await import("mammoth")
      const mammoth = (mammothModule as any).default || mammothModule
      const result = await mammoth.extractRawText({ buffer })
      rawText = result.value || ""
    } catch (err: any) {
      console.warn("[DocumentParser] mammoth docx warning:", err)
      rawText = buffer.toString("utf-8")
    }
  } else {
    // TXT or plain text format
    rawText = buffer.toString("utf-8")
  }

  const cleanedText = normalizeResumeText(rawText)
  const lines = cleanedText.split("\n").filter((l) => l.trim().length > 0)

  return {
    text: cleanedText,
    normalizedLines: lines,
    pageCount,
    charCount: cleanedText.length,
  }
}
