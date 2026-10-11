import { describe, it, expect } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import {
  WorkspaceHeader,
  SectionNavigator,
  DocumentPaperPreview,
  IntelligencePanel,
  JobMatchView,
  RecommendationsView,
  RoleBenchmarkView,
  VersionManagementView,
  TemplateLibraryView,
  ResumeWorkspaceView,
} from "@/components/resume-intelligence"

describe("Resume Intelligence Components Rendering", () => {
  it("renders WorkspaceHeader with Linear-grade navigation and target role badge", () => {
    const html = renderToStaticMarkup(<WorkspaceHeader />)
    expect(html).toContain("ASCI INTEL")
    expect(html).toContain("Workspace")
    expect(html).toContain("Job Match")
    expect(html).toContain("Recommendations")
    expect(html).toContain("Benchmark")
    expect(html).toContain("Export PDF")
  })

  it("renders SectionNavigator with reorderable resume structure blocks", () => {
    const html = renderToStaticMarkup(<SectionNavigator />)
    expect(html).toContain("RESUME STRUCTURE")
    expect(html).toContain("Work Experience")
    expect(html).toContain("Engineering Projects")
    expect(html).toContain("Technical Skills")
    expect(html).toContain("Education")
  })

  it("renders DocumentPaperPreview as an authentic A4/Letter white typeset document", () => {
    const html = renderToStaticMarkup(<DocumentPaperPreview />)
    expect(html).toContain("printable-resume-paper")
    expect(html).toContain("A4 / Letter Typeset Preview")
    expect(html).toContain("Mokshagna Theja Challa")
    expect(html).toContain("Work Experience")
    expect(html).toContain("Key Engineering Projects")
    expect(html).toContain("Education")
    expect(html).toContain("Technical Skills")
  })

  it("renders IntelligencePanel answering all 4 core product questions immediately", () => {
    const html = renderToStaticMarkup(<IntelligencePanel />)
    expect(html).toContain("INTELLIGENCE PANEL")
    expect(html).toContain("01 · Resume Quality")
    expect(html).toContain("02 · ATS Compatibility")
    expect(html).toContain("03 · Target Job Match")
    expect(html).toContain("04 · Top Improvements")
  })

  it("renders JobMatchView with categorized keyword taxonomy and anti-stuffing guidance", () => {
    const html = renderToStaticMarkup(<JobMatchView />)
    expect(html).toContain("Target Job Alignment &amp; Keyword Verification")
    expect(html).toContain("Matched")
    expect(html).toContain("Missing")
    expect(html).toContain("Weak Evidence")
    expect(html).toContain("Select Verified Engineering Profile")
  })

  it("renders RecommendationsView with decision-support formula", () => {
    const html = renderToStaticMarkup(<RecommendationsView />)
    expect(html).toContain("Recommendation Center")
    expect(html).toContain("Highest Leverage Focus")
    expect(html).toContain("Impact × Relevance × Confidence ÷ Effort")
  })

  it("renders RoleBenchmarkView with transparent source disclosure", () => {
    const html = renderToStaticMarkup(<RoleBenchmarkView />)
    expect(html).toContain("Target Role Benchmark Comparison")
    expect(html).toContain("Source Transparency")
    expect(html).toContain("Not private corporate data")
    expect(html).toContain("Typical Strong Interviewee")
    expect(html).toContain("Top 10th Percentile Benchmark")
  })

  it("renders VersionManagementView with version list and comparative score deltas", () => {
    const html = renderToStaticMarkup(<VersionManagementView />)
    expect(html).toContain("Resume Version History &amp; Comparative Diffs")
    expect(html).toContain("Side-by-Side Version Comparison")
    expect(html).toContain("ATS Compatibility")
    expect(html).toContain("Target Job Match")
  })

  it("renders TemplateLibraryView with 100% ATS-Safe presets", () => {
    const html = renderToStaticMarkup(<TemplateLibraryView />)
    expect(html).toContain("Professional ATS-Safe Template Library")
    expect(html).toContain("Modern Engineering")
    expect(html).toContain("Harvard Classic")
    expect(html).toContain("Stanford Tech")
  })

  it("renders the complete ResumeWorkspaceView master container", () => {
    const html = renderToStaticMarkup(<ResumeWorkspaceView />)
    expect(html).toContain("ASCI INTEL")
    expect(html).toContain("printable-resume-paper")
    expect(html).toContain("INTELLIGENCE PANEL")
  })
})
