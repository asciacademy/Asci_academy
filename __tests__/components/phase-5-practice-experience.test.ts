import { describe, it, expect, vi } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import {
  PracticeHub,
  PRACTICE_CATEGORIES,
  PRACTICE_CHALLENGES,
} from "@/components/practice/practice-hub"
import PracticeChallengePage from "@/app/practice/[slug]/page"
import PracticePage from "@/app/practice/page"
import { ChallengeCard } from "@/components/cards/challenge-card"

// Mock next/navigation & next/link
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => "/practice",
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND")
  },
}))

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) =>
    React.createElement("a", { href, ...props }, children),
}))

vi.mock("@/components/navbar", () => ({
  Navbar: () => React.createElement("nav", { "data-testid": "navbar" }, "Navbar"),
}))

vi.mock("@/components/footer", () => ({
  Footer: () => React.createElement("footer", { "data-testid": "footer" }, "Footer"),
}))

vi.mock("@/components/academy/academy-shell", () => ({
  AcademyPageShell: ({ children }: { children: React.ReactNode }) => React.createElement("main", null, children),
}))

// Mock CodeMirror to avoid DOM/canvas dependencies in SSR/test
vi.mock("@uiw/react-codemirror", () => ({
  default: ({ value, ...props }: any) =>
    React.createElement("div", { "data-testid": "codemirror-mock", ...props }, value),
}))

describe("Phase 5 — Practice Experience Redesign", () => {
  it("renders the Practice page and hub with clean skill-building workspace", () => {
    const html = renderToStaticMarkup(React.createElement(PracticeHub))
    expect(html).toContain("Practice")
    expect(html).toContain("SKILL-BUILDING WORKSPACE")
  })

  it("TOP section displays Today's Challenge, Current Skill, and Practice Progress", () => {
    const html = renderToStaticMarkup(React.createElement(PracticeHub))

    // Top component 1: Today's Challenge
    expect(html).toContain("Today&#x27;s Challenge")
    expect(html).toContain("Two Sum")

    // Top component 2: Current Skill
    expect(html).toContain("Current Skill")
    expect(html).toContain("Hash Maps")
    expect(html).toContain("Problems Solved")

    // Top component 3: Practice Progress
    expect(html).toContain("Practice Progress")
    expect(html).toContain("42")
    expect(html).toContain("/ 120 Solved")
  })

  it("DAILY CHALLENGE matches exact specification (ARRAYS · Two Sum · Medium · 20 min · Skill: Hash Maps · [Start Challenge])", () => {
    const html = renderToStaticMarkup(React.createElement(PracticeHub))

    expect(html).toContain("DAILY CHALLENGE")
    expect(html).toContain("ARRAYS")
    expect(html).toContain("Two Sum")
    expect(html).toContain("Medium")
    expect(html).toContain("20 min")
    expect(html).toContain("Skill: Hash Maps")
    expect(html).toContain("Start Challenge")
    expect(html).toContain("href=\"/practice/two-sum\"")
  })

  it("PRACTICE CATEGORIES includes all 7 specified categories", () => {
    const html = renderToStaticMarkup(React.createElement(PracticeHub))

    expect(PRACTICE_CATEGORIES).toEqual([
      "DSA",
      "Coding",
      "Quizzes",
      "Assessments",
      "System Design",
      "AI/ML",
      "Interview Prep",
    ])

    for (const cat of PRACTICE_CATEGORIES) {
      expect(html).toContain(cat)
    }
  })

  it("SKILL VIEW shows Skill, Problems solved, Accuracy, Difficulty progression, Recent activity, and Weak areas", () => {
    const html = renderToStaticMarkup(React.createElement(PracticeHub))

    // Section title
    expect(html).toContain("SKILL VIEW")
    expect(html).toContain("Skill Mastery Profile")

    // Skill Name & Details
    expect(html).toContain("Hash Maps")
    expect(html).toContain("Data Structures &amp; Algorithms")

    // Problems Solved
    expect(html).toContain("Problems Solved")
    expect(html).toContain("14")
    expect(html).toContain("/ 18")

    // Accuracy
    expect(html).toContain("Accuracy Rate")
    expect(html).toContain("82%")

    // Difficulty Progression
    expect(html).toContain("Difficulty Progression")

    // Recent Activity
    expect(html).toContain("Recent Activity")
    expect(html).toContain("Two Sum — Optimal Hash Map")

    // Weak Areas
    expect(html).toContain("Weak Areas")
    expect(html).toContain("Handling collision chaining")
  })

  it("RECOMMENDED PRACTICE provides targeted diagnostic remediation (Struggled with Sliding Window, 3 targeted problems, [Practice])", () => {
    const html = renderToStaticMarkup(React.createElement(PracticeHub))

    expect(html).toContain("RECOMMENDED PRACTICE")
    expect(html).toContain("You struggled with:")
    expect(html).toContain("Sliding Window")
    expect(html).toContain("Recommended: 3 targeted problems")
    expect(html).toContain("Longest Substring Without Repeating Characters")
    expect(html).toContain("Minimum Size Subarray Sum")
    expect(html).toContain("Sliding Window Maximum")
    expect(html).toContain("Practice")
  })

  it("VISUALIZERS are accessible but not dominant", () => {
    const html = renderToStaticMarkup(React.createElement(PracticeHub))

    expect(html).toContain("Interactive Algorithm Visualizers")
    expect(html).toContain("Accessible On Demand")
    expect(html).toContain("RAM Inspector")
    expect(html).toContain("Array Shifter")
    expect(html).toContain("Call Stack")
    expect(html).toContain("Big-O Racer")
  })

  it("GAMIFICATION uses subtle streak, milestones, and progress without giant XP displays", () => {
    const html = renderToStaticMarkup(React.createElement(PracticeHub))

    // Subtle streak badge
    expect(html).toContain("5-day streak")

    // Subtle milestone indicator
    expect(html).toContain("Milestone: 3 problems to Level 2")

    // Progress
    expect(html).toContain("42")
    expect(html).toContain("35%")

    // No giant XP display
    expect(html).not.toContain("+500 XP")
    expect(html).not.toContain("XP LEVEL")
  })

  it("ChallengeCard supports subtle status and clean developer aesthetic", () => {
    const cardHtml = renderToStaticMarkup(
      React.createElement(ChallengeCard, {
        id: "dsa-two-sum",
        slug: "two-sum",
        title: "Two Sum",
        difficulty: "Medium",
        topic: "ARRAYS",
        estimatedMinutes: 20,
        solvedCount: 14200,
        status: "solved",
        isDaily: true,
      })
    )

    expect(cardHtml).toContain("Two Sum")
    expect(cardHtml).toContain("Daily")
    expect(cardHtml).toContain("Medium")
    expect(cardHtml).toContain("~20 min")
    expect(cardHtml).toContain("Solved")
    expect(cardHtml).toContain("/practice/two-sum")
  })

  it("renders the published challenge with a local JavaScript editor, real examples and explicit non-ranked feedback", async () => {
    const pageElement = await PracticeChallengePage({
      params: Promise.resolve({ slug: "two-sum" }),
    })
    const html = renderToStaticMarkup(pageElement)

    expect(html).toContain("Find two matching prices")
    expect(html).toContain("twoSum(nums, target)")
    expect(html).toContain('id="practice-code"')
    expect(html).toContain("Run all tests")
    expect(html).toContain("twoSum([2,7,11,15], 9)")
    expect(html).toContain("practice feedback, not a ranked submission")
  })
})
