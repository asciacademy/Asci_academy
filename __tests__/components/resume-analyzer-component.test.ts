import { describe, it, expect } from "vitest"
import ResumeAnalyzerPage, { metadata } from "@/app/career/resume-analyzer/page"
import { ResumeAnalyzerView } from "@/components/career/resume-analyzer-view"

describe("ASCI Resume Analyzer View & Page Route", () => {
  it("exports a valid React Page component and production metadata", () => {
    expect(ResumeAnalyzerPage).toBeDefined()
    expect(typeof ResumeAnalyzerPage).toBe("function")
    expect(metadata.title).toContain("ASCI Resume Analyzer")
    expect(metadata.description).toContain("resume extraction")
  })

  it("exports the ResumeAnalyzerView client component", () => {
    expect(ResumeAnalyzerView).toBeDefined()
    expect(typeof ResumeAnalyzerView).toBe("function")
  })
})
