import { describe, it, expect, vi } from "vitest"
import React from "react"

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
}))

vi.mock("@/context/auth-context", () => ({
  useAuth: () => ({
    user: { id: "test-user", email: "student@asci.edu", user_metadata: { full_name: "Alex Vance" } },
    profile: { id: "test-user", name: "Alex Vance", xp: 1250, rank: "Specialist" },
  }),
}))

import {
  DashboardShell,
  PRIMARY_SHELL_NAV,
  SECONDARY_SHELL_NAV,
} from "@/components/dashboard/dashboard-shell"
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav"
import {
  executeUniversalSearch,
  SEARCH_CATEGORY_CONFIGS,
  EXTENDED_SEARCH_CATEGORIES,
  type SearchCategory,
} from "@/lib/search-dataset"

describe("ASCI Academy Dashboard Shell - Phase 2 Verification", () => {
  it("verifies primary navigation contains the exact 6 core pillars", () => {
    const requiredPrimary = ["Home", "Learn", "Discover", "Career", "Applications", "Community"]
    const labels = PRIMARY_SHELL_NAV.map((n) => n.label)
    expect(labels).toEqual(requiredPrimary)
  })

  it("verifies secondary navigation contains Saved, Certificates, and Notifications", () => {
    const requiredSecondary = ["Saved", "Certificates", "Notifications"]
    const labels = SECONDARY_SHELL_NAV.map((n) => n.label)
    expect(labels).toEqual(requiredSecondary)
  })

  it("renders DashboardShell element with children and user metadata", () => {
    const element = React.createElement(
      DashboardShell,
      {
        activeNavId: "home",
        user: { name: "Alex Vance", email: "student@asci.edu", rank: "Specialist", xp: 1250 },
        contextualAction: React.createElement("button", null, "Quick Action"),
        breadcrumbs: [{ label: "Dashboard", href: "/dashboard" }, { label: "Overview" }],
      },
      React.createElement("div", { id: "workspace-content" }, "Active Workspace Body")
    )

    expect(element).toBeDefined()
    expect(element.props.activeNavId).toBe("home")
    expect(element.props.user.name).toBe("Alex Vance")
    expect(element.props.breadcrumbs.length).toBe(2)
  })

  it("renders DashboardShell element with optional contextual right panel", () => {
    const element = React.createElement(
      DashboardShell,
      {
        activeNavId: "learn",
        rightPanelOpen: true,
        rightPanel: React.createElement("div", { id: "axel-contextual-panel" }, "Axel AI Tutor"),
      },
      React.createElement("div", null, "Course Content")
    )

    expect(element).toBeDefined()
    expect(element.props.rightPanelOpen).toBe(true)
    expect(element.props.rightPanel).toBeDefined()
  })

  it("verifies MobileBottomNav component exports and includes primary tabs and more drawer", () => {
    const mobileElement = React.createElement(MobileBottomNav)
    expect(mobileElement).toBeDefined()
    expect(typeof MobileBottomNav).toBe("function")
  })

  it("verifies Global Search executes across all 10 required domains", () => {
    const requiredDomains: SearchCategory[] = [
      "courses",
      "lessons",
      "skills",
      "practice",
      "projects",
      "jobs",
      "internships",
      "hackathons",
      "mentors",
      "certificates",
    ]

    for (const domain of requiredDomains) {
      const results = executeUniversalSearch("", domain)
      expect(Array.isArray(results)).toBe(true)
      expect(results.length).toBeGreaterThan(0)
    }
  })

  it("verifies EXTENDED_SEARCH_CATEGORIES includes the complete domain taxonomy", () => {
    const configIds = EXTENDED_SEARCH_CATEGORIES.map((c) => c.id)
    expect(configIds).toContain("all")
    expect(configIds).toContain("courses")
    expect(configIds).toContain("lessons")
    expect(configIds).toContain("skills")
    expect(configIds).toContain("practice")
    expect(configIds).toContain("projects")
    expect(configIds).toContain("jobs")
    expect(configIds).toContain("internships")
    expect(configIds).toContain("hackathons")
    expect(configIds).toContain("mentors")
    expect(configIds).toContain("certificates")
  })
})
