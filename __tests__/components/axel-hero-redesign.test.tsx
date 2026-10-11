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

import { RedesignHero } from "@/components/landing/redesign/hero"
import { AsciLandingPage } from "@/components/landing/landing-page"

describe("ASCI Academy — Axel Hero Redesign Integration", () => {
  it("renders the exact requested hero copy and typography", () => {
    const html = renderToStaticMarkup(<RedesignHero />)

    // Eyebrow removed for clean, minimal typography
    expect(html).not.toContain("BUILD. LEARN. COMPETE.")

    // Headline
    expect(html).toContain("Level Up Your")
    expect(html).toContain("Engineering")

    // Supporting copy
    expect(html).toContain(
      "Master software engineering through hands-on courses, real-world projects, DSA simulations, AI engineering, and career opportunities."
    )

    // Primary & Secondary CTAs
    expect(html).toContain("Get Started — It&#x27;s Free")
    expect(html).toContain("Explore Courses")

    // Trust indicators
    expect(html).toContain("Hands-on Learning")
    expect(html).toContain("No Credit Card Required")
    expect(html).toContain("Industry-focused Skills")

    // Mock statistics explicitly removed
    expect(html).not.toContain("50K+")
    expect(html).not.toContain("200+")
    expect(html).not.toContain("85+")
    expect(html).not.toContain("25L+")
  })

  it("integrates Axel 3D companion with picture element, AVIF/WebP/PNG fallbacks, and brand label", () => {
    const html = renderToStaticMarkup(<RedesignHero />)

    // Picture sources
    expect(html).toContain('srcSet="/images/axel/axel-hero.avif"')
    expect(html).toContain('type="image/avif"')
    expect(html).toContain('srcSet="/images/axel/axel-hero.webp"')
    expect(html).toContain('type="image/webp"')
    expect(html).toContain('src="/images/axel/axel-hero.png"')
    expect(html).toContain('alt="Axel — ASCI Academy learning companion"')

    // Axel Identity label removed for clean editorial presentation
    expect(html).not.toContain("Your Learning Companion")

    // Geometric ASCI "A" backdrop SVG & AXEL name backdrop
    expect(html).toContain("asci-hero-a-grad")
    expect(html).toContain("asci-hero-stroke")
    expect(html).toContain("axel-name-fill")
    expect(html).toContain("axel-name-stroke")
  })

  it("maintains a clean hero section structure without inline navigation clutter", () => {
    const html = renderToStaticMarkup(<RedesignHero />)

    // Hero focuses exclusively on headline, CTAs, trust signals, and Axel
    expect(html).toContain("Level Up Your")
    expect(html).toContain("Get Started — It&#x27;s Free")
    expect(html).toContain("Explore Courses")
    expect(html).toContain("Axel — ASCI Academy learning companion")
  })

  it("renders properly inside AsciLandingPage with UnderHeroDiscoveryCards without heading clutter", () => {
    const html = renderToStaticMarkup(<AsciLandingPage />)
    expect(html).toContain("Level Up Your")
    expect(html).toContain("Axel — ASCI Academy learning companion")
    expect(html).not.toContain("Trending Discovery Pathways")
    expect(html).not.toContain("BUILD. LEARN. COMPETE.")
    expect(html).not.toContain("Structured Curricula")
    expect(html).toContain("Courses")
    expect(html).toContain("DSA")
    expect(html).toContain("Hackathons")
    expect(html).toContain("Jobs")
    expect(html).toContain("Internships")
    expect(html).toContain("Certificates")
  })
})
