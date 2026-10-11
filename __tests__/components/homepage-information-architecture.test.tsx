import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { StudentEcosystemHome } from "@/components/home/student-ecosystem-home"

describe("homepage information architecture", () => {
  it("renders the seven approved sections and a working universal-search form", () => {
    const html = renderToStaticMarkup(<StudentEcosystemHome />)

    expect((html.match(/<section\b/g) ?? []).length).toBe(7)
    expect(html).toContain("Build the skills companies actually need.")
    expect(html).toContain('action="/search"')
    expect(html).toContain('name="q"')
    expect(html).toContain('href="/paths"')
    expect(html).toContain('href="/courses"')
  })

  it("does not publish hard-coded learner, review, rating, or placement totals", () => {
    const html = renderToStaticMarkup(<StudentEcosystemHome />)

    expect(html).not.toMatch(/50,000\+|2,400\+|4,800\+|Full-Time Offer|Placement Rate/i)
    expect(html).not.toMatch(/\b\d+(?:\.\d+)?\s*\/\s*5\s*stars/i)
  })
})
