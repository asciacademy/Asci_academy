import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import NotificationsPage from "@/app/notifications/page"

// Mock dependencies
vi.mock("@/components/navbar", () => ({
  Navbar: () => <nav data-testid="mock-navbar">Navbar</nav>,
}))

vi.mock("@/components/footer", () => ({
  Footer: () => <footer data-testid="mock-footer">Footer</footer>,
}))

function stringifyReactElement(node: any): string {
  if (!node) return ""
  try {
    return renderToStaticMarkup(node)
  } catch (err) {
    console.error("renderToStaticMarkup error:", err)
    return ""
  }
}

describe("NotificationsPage Component", () => {
  it("renders notifications page with title, preferences button, and category filters", () => {
    const html = stringifyReactElement(<NotificationsPage />)

    expect(html).toContain("Notifications")
    expect(html).toContain("Preferences")
    expect(html).toContain("All Updates")
    expect(html).toContain("🎯 Opportunities")
    expect(html).toContain("Learning &amp; Badges")
    expect(html).toContain("Unread")
  })

  it("renders opportunity alerts matching user skills and saved bookmarks", () => {
    const html = stringifyReactElement(<NotificationsPage />)

    // Opportunity Alert 1: New AI Hackathon Match
    expect(html).toContain("New AI hackathon matches your skills")
    expect(html).toContain("Matches your skills in Python, AI, and Cloud")

    // Opportunity Alert 2: Saved Opportunity Deadline Changed
    expect(html).toContain("Your saved opportunity deadline changed")
    expect(html).toContain("extended to Nov 15")

    // Opportunity Alert 3: Bookmarked Closes Tomorrow
    expect(html).toContain("A bookmarked opportunity closes tomorrow")
    expect(html).toContain("Complete Application")

    // Opportunity Alert 4: Internship Match
    expect(html).toContain("A new internship matches your profile")
    expect(html).toContain("Matches your career goal in AI/ML Engineering")
  })
})
