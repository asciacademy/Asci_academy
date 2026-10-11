import React from "react"
import { describe, expect, it } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import { ACADEMY_JOURNEY, AcademyJourneyNav, AcademyPageHeader, AcademyState } from "@/components/academy/academy-primitives"
import { ACADEMY_NAVIGATION } from "@/components/academy/academy-navigation"
import { ACADEMY_SEMANTIC_TOKENS } from "@/lib/design-system/tokens"

describe("active Academy shell design system", () => {
  it("keeps the brand palette semantic and green-free for shell accents", () => {
    expect(ACADEMY_SEMANTIC_TOKENS.color).toMatchObject({
      action: "#0073E6",
      brand: "#1C49C2",
      accent: "#F05A00",
      secondary: "#7C3AED",
      canvas: "#FAFAF8",
      surface: "#FFFFFF",
      ink: "#111827",
      muted: "#64748B",
    })
    expect(JSON.stringify(ACADEMY_SEMANTIC_TOKENS)).not.toMatch(/green|#00b|#10b981/i)
  })

  it("exposes a complete, working learning path in the responsive navigation", () => {
    expect(ACADEMY_JOURNEY.map(item => item.label)).toEqual(["Learn", "Practice", "Build", "Prove", "Get Hired"])
    expect(ACADEMY_JOURNEY.map(item => item.href)).toEqual(["/learn", "/practice", "/projects", "/certificates", "/career"])
    expect(ACADEMY_NAVIGATION.map(item => item.href)).toEqual(["/tutorials", "/courses", "/practice", "/projects", "/career", "/dashboard"])

    const html = renderToStaticMarkup(<AcademyJourneyNav currentPath="/certificates/verify" />)
    expect(html).toContain('aria-label="Learning path"')
    expect(html).toContain('href="/certificates"')
    expect(html).toContain('href="/career"')
    expect(html).toContain('aria-current="page"')
    expect(html).toContain('class="academy-focus"')
  })

  it("provides semantic page headers and explicit state landmarks", () => {
    const header = renderToStaticMarkup(<AcademyPageHeader eyebrow="Library" title="Tutorials" description="Learn one concept at a time." />)
    expect(header).toContain("<header")
    expect(header).toContain("<h1")
    expect(header).toContain("Tutorials")

    const empty = renderToStaticMarkup(<AcademyState variant="empty" title="Nothing here yet" message="Try another filter." />)
    const error = renderToStaticMarkup(<AcademyState variant="error" title="Could not load" message="Try again." />)
    const loading = renderToStaticMarkup(<AcademyState variant="loading" title="Loading" message="Please wait." />)
    expect(empty).toContain('aria-live="polite"')
    expect(error).toContain('role="alert"')
    expect(loading).toContain('role="status"')
    expect(loading).toContain('aria-busy="true"')
  })
})
