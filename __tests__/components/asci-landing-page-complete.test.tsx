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

import { AsciLandingPage } from "@/components/landing/landing-page"

describe("ASCI Academy — Complete Landing Page Integration", () => {
  it("renders all sections in the canonical narrative architecture", () => {
    const html = renderToStaticMarkup(<AsciLandingPage />)

    // 01: Navigation
    expect(html).toContain("ASCI")
    expect(html).toContain("Search")
    expect(html).toContain("⌘K")
    expect(html).toContain("Sign In")

    // 02: Hero with Axel
    expect(html).toContain("Level Up Your")
    expect(html).toContain("Engineering")
    expect(html).toContain("AXEL")

    // 03: Under-Hero Quick Discovery Cards
    expect(html).toContain("Live Classes")
    expect(html).toContain("Internships")

    // 04: Institutional Trust Marquee
    expect(html).toContain("Trusted by Engineering Leaders &amp; Collegiate Institutions Across India")
    expect(html).toContain("Google")
    expect(html).toContain("Razorpay")

    // 05: Explore by Domain
    expect(html).toContain("8 High-Demand Pathways")
    expect(html).toContain("AI &amp; Agents")
    expect(html).toContain("DSA Arena")

    // 06: Interactive Engineering Simulations
    expect(html).toContain("Interactive Visualizers &amp; Simulations")
    expect(html).toContain("Array Sorting Animation (Bubble Sort)")
    expect(html).toContain("Open Full DSA Arena")

    // 07: Curated Engineering Roadmaps
    expect(html).toContain("Curated Engineering Roadmaps")
    expect(html).toContain("View All 47 Roadmaps")

    // 08: Trending Courses
    expect(html).toContain("Trending Engineering Courses")

    // 09: Challenges & Hackathons
    expect(html).toContain("Competitive Hackathons &amp; Challenges")
    expect(html).toContain("Algorithmic Sprint #42")

    // 10: Career Radar & Verified Pipeline
    expect(html).toContain("Direct Industry Placement")
    expect(html).toContain("The Verified Talent Pipeline")

    // 11: Verifiable Credentials & Certificate Preview
    expect(html).toContain("Verifiable Proof of Engineering Competence")
    expect(html).toContain("ASCI-CERT-2026-8942-AI")
    expect(html).toContain("SHA-256")

    // 12: Testimonials
    expect(html).toContain("Engineers Building in Production")

    // 13: FAQ Accordion
    expect(html).toContain("Frequently Asked Questions")

    // 14: Pre-Footer Conversion CTA
    expect(html).toContain("Start building your engineering foundation.")
    expect(html).toContain("Start Learning")

    // 15: Institutional Footer
    expect(html).toContain("ASCI Academy")
  })

  it("strictly avoids green tones in all integrated landing sections", () => {
    const html = renderToStaticMarkup(<AsciLandingPage />)

    // Verify absence of green color classes
    expect(html).not.toContain("bg-green-")
    expect(html).not.toContain("text-green-")
    expect(html).not.toContain("border-green-")
    expect(html).not.toContain("bg-emerald-")
    expect(html).not.toContain("text-emerald-")
    expect(html).not.toContain("border-emerald-")
    expect(html).not.toContain("#10B981")
  })
})
