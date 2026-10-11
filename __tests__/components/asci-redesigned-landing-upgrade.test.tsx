import React from "react"
import { describe, expect, it, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}))

import { AsciNavbar } from "@/components/landing/asci-navbar"
import { HeroSection } from "@/components/landing/hero/hero-section"
import { HeroVisual } from "@/components/landing/hero/hero-visual"
import { StudentEcosystemHome } from "@/components/home/student-ecosystem-home"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { LEARNING_PATHS } from "@/lib/learning-paths-data"

describe("ASCI Academy public homepage", () => {
  it("keeps the shared navigation available", () => {
    const html = renderToStaticMarkup(<AsciNavbar />)

    expect(html).toContain("ASCI")
    expect(html).toContain("Courses")
    expect(html).toContain("Log In")
  })

  it("presents the value proposition and a working universal-search form", () => {
    const html = renderToStaticMarkup(<HeroSection />)

    expect(html).toContain("Build the skills companies actually need.")
    expect(html).toContain('action="/search"')
    expect(html).toContain('name="q"')
    expect(html).toContain('href="/courses"')
    expect(html).toContain('href="/paths"')
    expect(html).not.toContain("50,000+ learners")
  })

  it("shows a curriculum preview using the canonical course record", () => {
    const html = renderToStaticMarkup(<HeroVisual />)

    expect(CURRICULUM_COURSES[0]).toBeDefined()
    expect(html).toContain("Curriculum preview")
    expect(html).toContain(CURRICULUM_COURSES[0].title)
    expect(html).toContain(`/courses/${CURRICULUM_COURSES[0].slug}`)
    expect(html).not.toMatch(/\b\d+%\s*(?:placement|match|readiness)/i)
  })

  it("renders exactly seven core sections with curriculum-backed discovery", () => {
    const html = renderToStaticMarkup(<StudentEcosystemHome />)

    expect((html.match(/<section\b/g) ?? []).length).toBe(7)
    expect(html).toContain(LEARNING_PATHS[0].title)
    expect(html).toContain(CURRICULUM_COURSES[0].title)
    expect(html).toContain("Learn by building")
    expect(html).toContain("Career ecosystem")
    expect(html).toContain("Trust &amp; proof")
    expect(html).toContain("Ready to start building?")
  })

  it("does not publish unsupported learner totals, reviews, placement claims, or testimonials", () => {
    const html = renderToStaticMarkup(<StudentEcosystemHome />)

    expect(html).not.toMatch(/50,000\+|2,400\+|4,800\+|Full-Time Offer|Placement Rate/i)
    expect(html).not.toContain("Google")
    expect(html).not.toContain("Microsoft")
    expect(html).not.toContain("Real learners. Real progress.")
  })
})
