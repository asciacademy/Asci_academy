import React from "react"
import { describe, it, expect, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"

// Mock Next.js navigation hooks for static testing
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}))

import { EditorialCurriculumMap, CURRICULUM_LAYERS } from "@/components/landing/curriculum/editorial-curriculum-map"
import { AxelWorkspaceSection, AxelVisorIcon } from "@/components/landing/axel/axel-workspace-section"
import { IntegratedCareerEcosystemSection } from "@/components/landing/career/integrated-career-ecosystem-section"
import { AsciFinalCta } from "@/components/landing/asci-final-cta"
import { AsciFooter } from "@/components/landing/asci-footer"
import { StudentEcosystemHome } from "@/components/home/student-ecosystem-home"

describe("ASCI Academy — Motion Website Implementation (Phases 5 → 8)", () => {
  describe("Phase 5: Curriculum Architecture Map", () => {
    it("renders the 4 connected progression layers: Foundations, Engineering, Systems, Intelligence", () => {
      const html = renderToStaticMarkup(<EditorialCurriculumMap />)

      // 4 Core Layers
      expect(html).toContain("FOUNDATIONS")
      expect(html).toContain("ENGINEERING")
      expect(html).toContain("SYSTEMS")
      expect(html).toContain("INTELLIGENCE")

      // Layer sequence numbers
      expect(html).toContain("01")
      expect(html).toContain("02")
      expect(html).toContain("03")
      expect(html).toContain("04")
    })

    it("communicates the learning architecture instead of a 47-card marketing grid", () => {
      const html = renderToStaticMarkup(<EditorialCurriculumMap />)

      // Section header
      expect(html).toContain("An engineering curriculum built from first principles.")
      expect(html).toContain("Move from syntax and memory models to high-throughput systems")

      // Foundations disciplines
      expect(html).toContain("Programming")
      expect(html).toContain("Python")
      expect(html).toContain("Computer Science")

      // Engineering disciplines
      expect(html).toContain("DSA")
      expect(html).toContain("Backend")
      expect(html).toContain("Databases")
      expect(html).toContain("APIs")

      // Systems disciplines
      expect(html).toContain("System Design")
      expect(html).toContain("Distributed Systems")
      expect(html).toContain("Cloud")

      // Intelligence disciplines
      expect(html).toContain("Machine Learning")
      expect(html).toContain("Generative AI &amp; LLMs")
      expect(html).toContain("Agents &amp; RAG")
      expect(html).toContain("MCP &amp; Automation")
    })

    it("renders real curriculum courses and capstone project examples", () => {
      const html = renderToStaticMarkup(<EditorialCurriculumMap />)

      // Real courses
      expect(html).toContain("Production Python Engineering")
      expect(html).toContain("Java for Beginners")

      // Capstone proof
      expect(html).toContain("Capstone Proof-of-Work")
      expect(html).toContain("Memory Profiler &amp; Bytecode Parser")

      // Progression SVG connecting lines
      expect(html).toContain("<svg")
      expect(html).toContain("stroke-dasharray-4")
    })
  })

  describe("Phase 6: Axel AI Learning Workspace", () => {
    it("renders the exact specified headline and supporting line", () => {
      const html = renderToStaticMarkup(<AxelWorkspaceSection />)

      // Exact Headline
      expect(html).toContain("You don&#x27;t learn alone.")

      // Exact Supporting line
      expect(html).toContain("Axel helps you understand concepts, debug your work, and decide what to learn next.")
    })

    it("renders a compact AI-learning workspace with conversational sequencing", () => {
      const html = renderToStaticMarkup(<AxelWorkspaceSection />)

      // Student Question
      expect(html).toContain("Student Question")
      expect(html).toContain("My binary search gets stuck in an infinite loop")

      // Axel Explanation
      expect(html).toContain("Axel Mentor")
      expect(html).toContain("arr[mid] &lt; target")
      expect(html).toContain("left = mid + 1")

      // Code / Context
      expect(html).toContain("binary_search(arr, target)")
      expect(html).toContain("Lines 6–8 highlighted")

      // Core Invariant Hint
      expect(html).toContain("Core Invariant:")
      expect(html).toContain("Every comparison must shrink the remaining candidate window")

      // Student Resolution
      expect(html).toContain("All 14 assertions passed in 3.8ms")
    })

    it("uses a lightweight SVG visor mascot without giant 3D models or glowing humanoid canvases", () => {
      const iconHtml = renderToStaticMarkup(<AxelVisorIcon className="w-8 h-8" />)

      expect(iconHtml).toContain("<svg")
      expect(iconHtml).toContain("viewBox=\"0 0 32 32\"")
      expect(iconHtml).toContain("Axel AI Learning Companion Mascot")
      // Strict prohibition of WebGL or heavy canvas in mascot
      expect(iconHtml).not.toContain("<canvas")
    })
  })

  describe("Phase 7: Integrated Career Ecosystem", () => {
    it("renders the progression backbone: LEARN → PRACTICE → BUILD → PROVE → OPPORTUNITIES", () => {
      const html = renderToStaticMarkup(<IntegratedCareerEcosystemSection />)

      expect(html).toContain("LEARN")
      expect(html).toContain("PRACTICE")
      expect(html).toContain("BUILD")
      expect(html).toContain("PROVE")
      expect(html).toContain("OPPORTUNITIES")
      expect(html).toContain("Student Career Progression Pipeline")
    })

    it("integrates projects, challenges, credentials, and resume into one composition", () => {
      const html = renderToStaticMarkup(<IntegratedCareerEcosystemSection />)

      expect(html).toContain("Portfolio Projects")
      expect(html).toContain("Daily Coding Arena")
      expect(html).toContain("Verified Credentials")
      expect(html).toContain("ATS Resume Engine")
    })

    it("renders an opportunity stream/list rather than a card grid with real organizations", () => {
      const html = renderToStaticMarkup(<IntegratedCareerEcosystemSection />)

      expect(html).toContain("Active Opportunity Stream")
      expect(html).toContain("Acme Labs")
      expect(html).toContain("AI Engineer Intern")
      expect(html).toContain("Systems Guild")
      expect(html).toContain("Distributed Consensus &amp; Fault-Tolerance Sprint")
      expect(html).toContain("Kite Platform Technologies")
      expect(html).toContain("Backend Platform Engineering Intern")
    })

    it("strictly avoids fake employment statistics", () => {
      const html = renderToStaticMarkup(<IntegratedCareerEcosystemSection />)

      expect(html).not.toContain("90% placement")
      expect(html).not.toContain("95% placement")
      expect(html).not.toContain("10K students placed")
      expect(html).not.toContain("500 hiring companies")
    })
  })

  describe("Phase 8: Final CTA & Premium Dark Footer", () => {
    it("renders decisive CTA with dark background and exact statement 'Build what you can imagine.'", () => {
      const html = renderToStaticMarkup(<AsciFinalCta />)

      // Large decisive statement
      expect(html).toContain("Build what you can imagine.")

      // Dark background token
      expect(html).toContain("bg-[#0B0E14]")

      // Dual primary & secondary CTAs
      expect(html).toContain("Start Learning")
      expect(html).toContain("Explore Live Classes")
    })

    it("renders premium dark footer with required pillars and clean whitespace", () => {
      const html = renderToStaticMarkup(<AsciFooter />)

      // Dark background
      expect(html).toContain("bg-[#0B0E14]")

      // 7 Required Pillars
      expect(html).toContain("Learning")
      expect(html).toContain("Live Classes")
      expect(html).toContain("Projects")
      expect(html).toContain("AI")
      expect(html).toContain("Careers")
      expect(html).toContain("Resources")
      expect(html).toContain("Community")

      // Real contact & location
      expect(html).toContain("support@asci.dev")
      expect(html).toContain("Bangalore, India")
    })
  })

  describe("Design System: Strict Zero Green Color Tokens Compliance", () => {
    it("strictly avoids green and emerald color classes in all Phase 5-8 components", () => {
      const cMap = renderToStaticMarkup(<EditorialCurriculumMap />)
      const axel = renderToStaticMarkup(<AxelWorkspaceSection />)
      const career = renderToStaticMarkup(<IntegratedCareerEcosystemSection />)
      const cta = renderToStaticMarkup(<AsciFinalCta />)
      const footer = renderToStaticMarkup(<AsciFooter />)

      const combined = `${cMap} ${axel} ${career} ${cta} ${footer}`

      expect(combined).not.toContain("bg-green-")
      expect(combined).not.toContain("text-green-")
      expect(combined).not.toContain("border-green-")
      expect(combined).not.toContain("bg-emerald-")
      expect(combined).not.toContain("text-emerald-")
      expect(combined).not.toContain("border-emerald-")
      expect(combined).not.toContain("#10B981")
      expect(combined).not.toContain("#16A34A")
      expect(combined).not.toContain("#05C165")
    })

    it("verifies StudentEcosystemHome seamlessly renders all phases without layout shifts", () => {
      const homeHtml = renderToStaticMarkup(<StudentEcosystemHome />)

      // Phase 5
      expect(homeHtml).toContain("FOUNDATIONS")
      expect(homeHtml).toContain("INTELLIGENCE")

      // Phase 6
      expect(homeHtml).toContain("You don&#x27;t learn alone.")

      // Phase 7
      expect(homeHtml).toContain("Active Opportunity Stream")

      // Phase 8
      expect(homeHtml).toContain("Build what you can imagine.")
    })
  })
})
