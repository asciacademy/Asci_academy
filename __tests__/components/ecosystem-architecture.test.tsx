import { describe, it, expect } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { EcosystemHomePage } from "@/components/ecosystem/ecosystem-home-page"
import { EcosystemNav } from "@/components/ecosystem/ecosystem-nav"
import { EcosystemHero } from "@/components/ecosystem/ecosystem-hero"
import { TrendingTicker } from "@/components/ecosystem/trending-ticker"
import { LearningPathPipeline } from "@/components/ecosystem/learning-path-pipeline"
import { OpportunityFeedView } from "@/components/ecosystem/opportunity-feed-view"
import { DenseOpportunityCard } from "@/components/ecosystem/dense-opportunity-card"
import { SkillGraph } from "@/components/ecosystem/skill-graph"
import { EcosystemDashboardView } from "@/components/ecosystem/ecosystem-dashboard-view"
import { CareerProfileIdentity } from "@/components/ecosystem/career-profile-identity"
import { EcosystemTransformation } from "@/components/ecosystem/ecosystem-transformation"

describe("ASCI Academy — Unstop Career Ecosystem Architecture", () => {
  it("renders the master EcosystemHomePage with all 13 sections", () => {
    const html = renderToStaticMarkup(<EcosystemHomePage />)
    expect(html).toContain("ASCI")
    expect(html).toContain("BUILD THE SKILLS")
    expect(html).toContain("THAT BUILD")
    expect(html).toContain("YOUR CAREER.")
    expect(html).toContain("TRENDING RIGHT NOW")
    expect(html).toContain("What do you want to become?")
    expect(html).toContain("Where Learning Directly Meets Opportunities")
    expect(html).toContain("Your Dynamic Skill Dependency Graph")
    expect(html).toContain("THE 5-QUESTION CAREER TELEMETRY DASHBOARD")
    expect(html).toContain("The ASCI Career Identity Profile")
    expect(html).toContain("From LMS to Career Engine")
  })

  it("renders EcosystemNav with the 4 pillars (Learn, Compete, Build, Careers), Community, Search and Auth CTAs", () => {
    const html = renderToStaticMarkup(<EcosystemNav />)
    expect(html).toContain("Learn")
    expect(html).toContain("Compete")
    expect(html).toContain("Build")
    expect(html).toContain("Careers")
    expect(html).toContain("Community")
    expect(html).toContain("Sign In")
    expect(html).toContain("Explore Jobs")
    expect(html).toContain("CAREER ECOSYSTEM")
  })

  it("renders EcosystemHero with headline, formula, dual CTAs, and 3D Axel presence", () => {
    const html = renderToStaticMarkup(<EcosystemHero />)
    expect(html).toContain("BUILD THE SKILLS")
    expect(html).toContain("THAT BUILD")
    expect(html).toContain("YOUR CAREER.")
    expect(html).toContain("Learn")
    expect(html).toContain("Build")
    expect(html).toContain("Compete")
    expect(html).toContain("Get Hired")
    expect(html).toContain("[ Explore Courses ]")
    expect(html).toContain("[ Explore Jobs ]")
    expect(html).toContain("axel-hero-companion.png")
    expect(html).toContain("AXEL_ENGINE // SENTRY 01")
  })

  it("renders TrendingTicker with live topics [ML], [Python], [AI Agents], [DSA], [System Design]", () => {
    const html = renderToStaticMarkup(<TrendingTicker />)
    expect(html).toContain("TRENDING RIGHT NOW")
    expect(html).toContain("[ML]")
    expect(html).toContain("[Python]")
    expect(html).toContain("[AI Agents]")
    expect(html).toContain("[DSA]")
    expect(html).toContain("[System Design]")
  })

  it("renders LearningPathPipeline with role-first discovery and 9-step pipeline", () => {
    const html = renderToStaticMarkup(<LearningPathPipeline />)
    expect(html).toContain("What do you want to become?")
    expect(html).toContain("[ AI ENGINEER ]")
    expect(html).toContain("[ ML ENGINEER ]")
    expect(html).toContain("[ SOFTWARE ENGINEER ]")
    expect(html).toContain("[ DATA ENGINEER ]")
    expect(html).toContain("[ BACKEND ENGINEER ]")
    expect(html).toContain("Python for Engineers")
    expect(html).toContain("Autonomous AI Agents &amp; MCP")
    expect(html).toContain("🏆 Verified ASCI")
  })

  it("renders OpportunityFeedView and DenseOpportunityCard with dense data layout", () => {
    const html = renderToStaticMarkup(<OpportunityFeedView />)
    expect(html).toContain("ALL OPPORTUNITIES")
    expect(html).toContain("Hackathons")
    expect(html).toContain("Internships")
    expect(html).toContain("Jobs")
    expect(html).toContain("Competitions")
    expect(html).toContain("MICROSOFT")
    expect(html).toContain("AI Challenge 2026")
    expect(html).toContain("VIEW OPPORTUNITY")
    expect(html).toContain("12 DAYS LEFT")
  })

  it("renders SkillGraph with DAG visual nodes and dependencies", () => {
    const html = renderToStaticMarkup(<SkillGraph />)
    expect(html).toContain("SIGNATURE ASCI CAPABILITY GRAPH")
    expect(html).toContain("PYTHON")
    expect(html).toContain("VECTOR DB")
    expect(html).toContain("LLM FOUNDATIONS")
    expect(html).toContain("RAG SYSTEMS")
    expect(html).toContain("MCP PROTOCOL")
    expect(html).toContain("AI AGENTS")
    expect(html).toContain("Mastered")
    expect(html).toContain("In Progress")
  })

  it("renders EcosystemDashboardView answering all 5 questions immediately", () => {
    const html = renderToStaticMarkup(<EcosystemDashboardView />)
    expect(html).toContain("Good Morning, Theja 👋")
    expect(html).toContain("01 — WHAT AM I LEARNING?")
    expect(html).toContain("02 — WHAT SHOULD I DO NEXT?")
    expect(html).toContain("03 — WHAT OPPORTUNITIES ARE AVAILABLE?")
    expect(html).toContain("04 — WHAT HAVE I ACHIEVED?")
    expect(html).toContain("05 — WHAT SHOULD I IMPROVE?")
    expect(html).toContain("Machine Learning &amp; RAG Systems")
    expect(html).toContain("72%")
    expect(html).toContain("Verified Skills")
  })

  it("renders CareerProfileIdentity with verifiable proof-of-work", () => {
    const html = renderToStaticMarkup(<CareerProfileIdentity />)
    expect(html).toContain("THEJA")
    expect(html).toContain("AI / ML ENGINEER")
    expect(html).toContain("VERIFIED SKILLS")
    expect(html).toContain("ACTIVE LEARNING CURRICULUM")
    expect(html).toContain("SHIPPED PROJECTS")
    expect(html).toContain("RAG Knowledge System")
    expect(html).toContain("🏆 Hackathon Winner")
  })

  it("renders EcosystemTransformation illustrating the 4-phase transformation", () => {
    const html = renderToStaticMarkup(<EcosystemTransformation />)
    expect(html).toContain("From LMS to Career Engine")
    expect(html).toContain("LEARN")
    expect(html).toContain("BUILD")
    expect(html).toContain("COMPETE")
    expect(html).toContain("Direct Recruiter Matching")
    expect(html).toContain("ASCI Profile → Verified Skills → Production Credential")
  })
})
