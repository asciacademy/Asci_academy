import { describe, it, expect } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { EditorialLandingPage } from "@/components/editorial/editorial-landing-page"
import { EditorialNav } from "@/components/editorial/editorial-nav"
import { EditorialHero } from "@/components/editorial/editorial-hero"
import { EditorialDiscoveryStrip } from "@/components/editorial/editorial-discovery-strip"
import { EditorialLearnSection } from "@/components/editorial/editorial-learn-section"
import { EditorialBuildSection } from "@/components/editorial/editorial-build-section"
import { EditorialCompeteSection } from "@/components/editorial/editorial-compete-section"
import { EditorialCareerSection } from "@/components/editorial/editorial-career-section"
import { EditorialSkillGraphSection } from "@/components/editorial/editorial-skill-graph-section"
import { EditorialProfileSection } from "@/components/editorial/editorial-profile-section"
import { EditorialTransformationSection } from "@/components/editorial/editorial-transformation-section"
import { EditorialFinalCta } from "@/components/editorial/editorial-final-cta"
import { EditorialFooter } from "@/components/editorial/editorial-footer"

describe("ASCI Academy — Playful Editorial Career Ecosystem", () => {
  it("renders the master EditorialLandingPage with continuous story flow", () => {
    const html = renderToStaticMarkup(<EditorialLandingPage />)
    expect(html).toContain("ASCI")
    expect(html).toContain("BUILD")
    expect(html).toContain("YOUR")
    expect(html).toContain("FUTURE")
    expect(html).toContain("TRENDING NOW")
    expect(html).toContain("MASTER THE")
    expect(html).toContain("FOUNDATIONS")
    expect(html).toContain("DON&#x27;T JUST LEARN IT.")
    expect(html).toContain("BUILD IT.")
    expect(html).toContain("PUT YOUR SKILLS")
    expect(html).toContain("TO WORK.")
    expect(html).toContain("TURN SKILLS INTO")
    expect(html).toContain("OPPORTUNITIES.")
    expect(html).toContain("DYNAMIC SKILL")
    expect(html).toContain("GRAPH")
    expect(html).toContain("VERIFIED CAREER")
    expect(html).toContain("IDENTITY")
    expect(html).toContain("READY TO BUILD")
  })

  it("renders EditorialNav with official ASCI logo, 5 core pillars, search, notifications, and Join CTA", () => {
    const html = renderToStaticMarkup(<EditorialNav />)
    expect(html).toContain("asci-logo.png")
    expect(html).toContain("ACADEMY")
    expect(html).toContain("Learn")
    expect(html).toContain("Compete")
    expect(html).toContain("Build")
    expect(html).toContain("Career")
    expect(html).toContain("Community")
    expect(html).toContain("Sign In")
    expect(html).toContain("JOIN ASCI")
  })

  it("renders EditorialHero without faux issue headers, with oversized typography and domain category squircles", () => {
    const html = renderToStaticMarkup(<EditorialHero />)
    expect(html).not.toContain("ISSUE // 2026.04")
    expect(html).not.toContain("PRODUCTION EDUCATION PLATFORM")
    expect(html).not.toContain("ECOSYSTEM: LIVE")
    expect(html).not.toContain("SPRING 2026 COHORT")
    expect(html).toContain("BUILD")
    expect(html).toContain("YOUR")
    expect(html).toContain("FUTURE")
    expect(html).toContain("Learn")
    expect(html).toContain("Build")
    expect(html).toContain("Compete")
    expect(html).toContain("Get Hired")
    expect(html).toContain("[ EXPLORE COURSES → ]")
    expect(html).toContain("[ EXPLORE JOBS ]")
    expect(html).toContain("AI &amp; AGENTS")
    expect(html).toContain("SYSTEMS &amp; DSA")
    expect(html).toContain("CLOUD &amp; DEVOPS")
    expect(html).toContain("HACKATHONS &amp; JOBS")
  })

  it("renders EditorialDiscoveryStrip with trending topics and active signals", () => {
    const html = renderToStaticMarkup(<EditorialDiscoveryStrip />)
    expect(html).toContain("TRENDING NOW")
    expect(html).toContain("[ AI ]")
    expect(html).toContain("[ MACHINE LEARNING ]")
    expect(html).toContain("[ PYTHON ]")
    expect(html).toContain("[ DSA ]")
    expect(html).toContain("[ LLMs ]")
    expect(html).toContain("[ AI AGENTS ]")
    expect(html).toContain("[ SYSTEM DESIGN ]")
  })

  it("renders EditorialLearnSection with 01 / LEARN, course posters and 3D objects", () => {
    const html = renderToStaticMarkup(<EditorialLearnSection />)
    expect(html).toContain("01 / LEARN")
    expect(html).toContain("MASTER THE")
    expect(html).toContain("FOUNDATIONS.")
    expect(html).toContain("MACHINE LEARNING &amp; AGENTS")
    expect(html).toContain("DATA STRUCTURES &amp; ALGORITHMS")
    expect(html).toContain("PYTHON FOR ENGINEERS")
    expect(html).toContain("DISTRIBUTED SYSTEM DESIGN")
    expect(html).toContain("Become An AI Engineer")
    expect(html).toContain("🏆")
  })

  it("renders EditorialBuildSection with 02 / BUILD, capstones, and live code simulator", () => {
    const html = renderToStaticMarkup(<EditorialBuildSection />)
    expect(html).toContain("02 / BUILD")
    expect(html).toContain("DON&#x27;T JUST LEARN IT.")
    expect(html).toContain("BUILD IT.")
    expect(html).toContain("ENTERPRISE RAG KNOWLEDGE SYSTEM")
    expect(html).toContain("AUTONOMOUS SWE AGENT WITH MCP")
    expect(html).toContain("DISTRIBUTED RAFT CONSENSUS LOG")
    expect(html).toContain("ASCI_SIMULATOR // v2.6")
    expect(html).toContain("RUN TEST")
    expect(html).toContain("42/42 TEST SUITES PASSED")
  })

  it("renders EditorialCompeteSection with 03 / COMPETE and editorial opportunity cards", () => {
    const html = renderToStaticMarkup(<EditorialCompeteSection />)
    expect(html).toContain("03 / COMPETE")
    expect(html).toContain("PUT YOUR SKILLS")
    expect(html).toContain("TO WORK.")
    expect(html).toContain("MICROSOFT")
    expect(html).toContain("AI BUILD CHALLENGE 2026")
    expect(html).toContain("₹10,00,000 Prize Pool")
    expect(html).toContain("VIEW CHALLENGE")
  })

  it("renders EditorialCareerSection with 04 / CAREER and verified jobs", () => {
    const html = renderToStaticMarkup(<EditorialCareerSection />)
    expect(html).toContain("04 / CAREER")
    expect(html).toContain("TURN SKILLS INTO")
    expect(html).toContain("OPPORTUNITIES.")
    expect(html).toContain("ACME LABS")
    expect(html).toContain("AI Engineer Intern")
    expect(html).toContain("89% SKILL MATCH")
    expect(html).toContain("STRIPE")
    expect(html).toContain("Backend Infrastructure Engineer")
  })

  it("renders EditorialSkillGraphSection with visual DAG nodes", () => {
    const html = renderToStaticMarkup(<EditorialSkillGraphSection />)
    expect(html).toContain("DYNAMIC SKILL")
    expect(html).toContain("GRAPH")
    expect(html).toContain("PYTHON")
    expect(html).toContain("LLM FOUNDATIONS")
    expect(html).toContain("VECTOR DB")
    expect(html).toContain("RAG SYSTEMS")
    expect(html).toContain("MCP PROTOCOL")
    expect(html).toContain("AI AGENTS")
  })

  it("renders EditorialProfileSection with verified career identity", () => {
    const html = renderToStaticMarkup(<EditorialProfileSection />)
    expect(html).toContain("05 / IDENTITY")
    expect(html).toContain("VERIFIED CAREER")
    expect(html).toContain("IDENTITY")
    expect(html).toContain("THEJA")
    expect(html).toContain("AI / ML ENGINEER")
    expect(html).toContain("VERIFIED SKILLS")
    expect(html).toContain("SHIPPED PROJECTS")
  })

  it("renders EditorialFinalCta and EditorialFooter with official logo and brand colophon", () => {
    const ctaHtml = renderToStaticMarkup(<EditorialFinalCta />)
    expect(ctaHtml).toContain("READY TO BUILD")
    expect(ctaHtml).toContain("SOMETHING REAL?")
    expect(ctaHtml).toContain("START LEARNING TODAY")

    const footerHtml = renderToStaticMarkup(<EditorialFooter />)
    expect(footerHtml).toContain("asci-logo.png")
    expect(footerHtml).toContain("ASCI")
    expect(footerHtml).toContain("ACADEMY")
    expect(footerHtml).toContain("01 / LEARN")
    expect(footerHtml).toContain("02 / COMPETE")
    expect(footerHtml).toContain("03 / CAREER")
  })
})
