import { describe, it, expect } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { NeoBrutalistLandingPage } from "@/components/landing/neo-brutalist/landing-page"
import { BrutalistNavbar } from "@/components/landing/neo-brutalist/navigation"
import { BrutalistHeroSection } from "@/components/landing/neo-brutalist/hero-section"
import { BrutalistProofStrip } from "@/components/landing/neo-brutalist/proof-strip-section"
import { BrutalistLearningTracksSection } from "@/components/landing/neo-brutalist/learning-tracks-section"
import { BrutalistHowItWorksSection } from "@/components/landing/neo-brutalist/how-it-works-section"
import { BrutalistEcosystemSection } from "@/components/landing/neo-brutalist/ecosystem-section"
import { BrutalistFinalCtaSection } from "@/components/landing/neo-brutalist/final-cta-section"
import { BrutalistFooter } from "@/components/landing/neo-brutalist/footer"

describe("ASCI Academy — Neo-Brutalist Redesigned Landing Page", () => {
  it("renders the master NeoBrutalistLandingPage with WCAG skip link", () => {
    const html = renderToStaticMarkup(<NeoBrutalistLandingPage />)
    expect(html).toContain('href="#main-content"')
    expect(html).toContain("Skip to main content")
  })

  it("renders the BrutalistNavbar with exact 4 primary links, system status, and CTA", () => {
    const html = renderToStaticMarkup(<BrutalistNavbar />)
    expect(html).toContain("ASCI")
    expect(html).toContain("ACADEMY")
    expect(html).toContain("LEARN")
    expect(html).toContain("PRACTICE")
    expect(html).toContain("BUILD")
    expect(html).toContain("CAREER")
    expect(html).toContain("LOG IN")
    expect(html).toContain("GET STARTED")
  })

  it("renders BrutalistHeroSection with massive typography and runtime panel, without Axel image", () => {
    const html = renderToStaticMarkup(<BrutalistHeroSection />)
    expect(html).toContain("LEARN.")
    expect(html).toContain("BUILD.")
    expect(html).toContain("BECOME.")
    expect(html).toContain("EXPLORE COURSES")
    expect(html).toContain("START LEARNING")
    expect(html).toContain("ASCI_RUNTIME")
    expect(html).not.toContain("axel-hero")
    expect(html).toContain("474+ CURATED PROBLEMS")
  })

  it("renders BrutalistProofStrip with positioning statement and 4 phases", () => {
    const html = renderToStaticMarkup(<BrutalistProofStrip />)
    expect(html).toContain("NOT ANOTHER VIDEO LIBRARY.")
    expect(html).toContain("LEARN → PRACTICE → BUILD → PROVE")
    expect(html).toContain("CODE &gt; PASSIVE WATCHING")
  })

  it("renders BrutalistLearningTracksSection with editorial tracks", () => {
    const html = renderToStaticMarkup(<BrutalistLearningTracksSection />)
    expect(html).toContain("WHAT DO YOU WANT TO BUILD?")
    expect(html).toContain("PROGRAMMING &amp; BACKEND")
    expect(html).toContain("DATA STRUCTURES &amp; ALGORITHMS")
    expect(html).toContain("AI ENGINEERING &amp; AGENTS")
    expect(html).toContain("DISTRIBUTED SYSTEM DESIGN")
    expect(html).toContain("MODERN FULL-STACK ENGINEERING")
  })

  it("renders BrutalistHowItWorksSection with 3 verified deterministic stages", () => {
    const html = renderToStaticMarkup(<BrutalistHowItWorksSection />)
    expect(html).toContain("FROM ZERO TO BUILDER.")
    expect(html).toContain("01")
    expect(html).toContain("02")
    expect(html).toContain("03")
    expect(html).toContain("RUNTIME_SPEC")
  })

  it("renders BrutalistEcosystemSection with real platform destinations", () => {
    const html = renderToStaticMarkup(<BrutalistEcosystemSection />)
    expect(html).toContain("MORE THAN COURSES.")
    expect(html).toContain("BUILD SYSTEMS")
    expect(html).toContain("INTERACTIVE DSA ARENA")
    expect(html).toContain("ENGINEERING CONTESTS")
    expect(html).toContain("ATS INTELLIGENCE &amp; CERTS")
  })

  it("renders BrutalistFinalCtaSection with high-contrast poster ending", () => {
    const html = renderToStaticMarkup(<BrutalistFinalCtaSection />)
    expect(html).toContain("READY TO BUILD?")
    expect(html).toContain("START WITH ONE SKILL.")
    expect(html).toContain("EXPLORE ASCI")
    expect(html).toContain("VIEW LEARNING PATHS")
  })

  it("renders BrutalistFooter with colophon metadata and navigation links", () => {
    const html = renderToStaticMarkup(<BrutalistFooter />)
    expect(html).toContain("ASCI")
    expect(html).toContain("ACADEMY OF SOFTWARE CRAFT &amp; INTELLIGENCE")
    expect(html).toContain("BUILT FOR BUILDERS")
    expect(html).toContain("SYS_READY // V2.5.0")
  })
})
