import { describe, expect, it } from "vitest"
import { NextRequest } from "next/server"
import nextConfig from "@/next.config.mjs"
import { updateSession } from "@/utils/supabase/middleware"
import {
  PUBLIC_HEADER_NAV,
  MOBILE_BAR_NAV,
  FOOTER_NAV_COLUMNS,
  COMMAND_PALETTE_LINKS,
  ROLE_SIDEBAR_NAV,
} from "@/lib/navigation"
import sitemap from "@/app/sitemap"
import robots from "@/app/robots"

describe("Phase 4 — Canonical URLs, Non-Chained Redirects & Auth Guard", () => {
  it("defines non-chained redirects in next.config.mjs", async () => {
    const redirects = await nextConfig.redirects!()
    const sourceSet = new Set(redirects.map((r) => r.source))

    for (const rule of redirects) {
      const destPath = rule.destination.split("?")[0]
      expect(
        sourceSet.has(destPath),
        `Redirect chain detected: ${rule.source} -> ${rule.destination} hits another redirect source`
      ).toBe(false)
    }

    // Spot check Phase 4 temporary (307) redirects
    const findRule = (source: string) => redirects.find((r) => r.source === source)
    expect(findRule("/login")).toMatchObject({ destination: "/auth/login", permanent: false })
    expect(findRule("/signup")).toMatchObject({ destination: "/auth/signup", permanent: false })
    expect(findRule("/forgot-password")).toMatchObject({ destination: "/auth/forgot", permanent: false })
    expect(findRule("/dsa")).toMatchObject({ destination: "/practice/dsa", permanent: false })
    expect(findRule("/contests")).toMatchObject({ destination: "/opportunities?type=competition", permanent: false })
    expect(findRule("/hackathons")).toMatchObject({ destination: "/opportunities?type=hackathon", permanent: false })
    expect(findRule("/resume")).toMatchObject({ destination: "/career/resume", permanent: false })
    expect(findRule("/applications")).toMatchObject({ destination: "/career/applications", permanent: false })
    expect(findRule("/certificates/:code")).toMatchObject({ destination: "/verify/:code", permanent: false })
    expect(findRule("/terms")).toMatchObject({ destination: "/legal/terms", permanent: false })
  })

  it("drives header, mobile bar, footer, command palette, and sidebars from one config", () => {
    expect(PUBLIC_HEADER_NAV.map((i) => i.label)).toEqual(["Learn", "Practice", "Build", "Career"])
    expect(MOBILE_BAR_NAV.map((i) => i.label)).toEqual(["Home", "Learn", "Practice", "Career", "Profile"])
    expect(FOOTER_NAV_COLUMNS.length).toBeGreaterThanOrEqual(4)
    expect(COMMAND_PALETTE_LINKS.length).toBeGreaterThanOrEqual(PUBLIC_HEADER_NAV.length)
    expect(ROLE_SIDEBAR_NAV.student.length).toBeGreaterThan(0)
    expect(ROLE_SIDEBAR_NAV.instructor.length).toBeGreaterThan(0)
    expect(ROLE_SIDEBAR_NAV.employer.length).toBeGreaterThan(0)
    expect(ROLE_SIDEBAR_NAV.admin.length).toBeGreaterThan(0)
  })

  it.each([
    "/dashboard",
    "/admin",
    "/studio",
    "/studio/courses/new",
    "/employer",
    "/employer/listings",
    "/career",
    "/career/resume",
    "/career/goals",
    "/career/applications",
    "/courses/demo/lessons/1",
  ])("protects private route %s when unauthenticated", async (path) => {
    const req = new NextRequest(`http://localhost:3000${path}`)
    const res = await updateSession(req)
    expect(res.status).toBe(307)
    expect(res.headers.get("location")).toContain("/auth/login")
  })

  it("updates sitemap and robots to canonical URLs and private disallows", () => {
    const map = sitemap()
    const urls = map.map((e) => e.url)
    expect(urls.some((u) => u.endsWith("/practice/dsa"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/opportunities"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/legal/terms"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/legal/refunds"))).toBe(true)
    expect(urls.some((u) => u.includes("pages.dev"))).toBe(false)

    const robotConfig = robots()
    const firstRule = Array.isArray(robotConfig.rules) ? robotConfig.rules[0] : robotConfig.rules
    const disallow = Array.isArray(firstRule.disallow) ? firstRule.disallow : [firstRule.disallow]
    expect(disallow).toContain("/studio")
    expect(disallow).toContain("/employer")
    expect(disallow).toContain("/career")
    expect(disallow).toContain("/admin")
  })
})
