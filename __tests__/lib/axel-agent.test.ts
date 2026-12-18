import { afterEach, describe, expect, it, vi } from "vitest"
import { generateAxelResponse } from "@/lib/ai/axel-agent"
import { DEFAULT_GEMINI_MODEL, getGeminiModelName } from "@/lib/ai/gemini-client"
import { isAllowedAxelRoute } from "@/lib/ai/allowed-routes"
import type { StudentContext } from "@/types/axel"

const mocks = vi.hoisted(() => ({
  generateContent: vi.fn(),
}))

vi.mock("@google/genai", () => ({
  GoogleGenAI: class {
    models = {
      generateContent: mocks.generateContent,
    }
  },
}))

describe("Axel Mentorship Engine, Gemini 3.5 Flash-Lite & Safety Controls", () => {
  const baseContext: StudentContext = {
    pathname: "/courses",
    activeSection: "hero",
    topic: "Full Stack & DSA",
    streak: 7,
    enrolledCount: 3,
  }

  afterEach(() => {
    delete process.env.GEMINI_API_KEY
    delete process.env.GEMINI_MODEL
    mocks.generateContent.mockReset()
  })

  it("defaults GEMINI_MODEL to gemini-3.5-flash-lite and respects env override", () => {
    expect(DEFAULT_GEMINI_MODEL).toBe("gemini-3.5-flash-lite")
    expect(getGeminiModelName()).toBe("gemini-3.5-flash-lite")
    process.env.GEMINI_MODEL = "gemini-3.5-flash-lite"
    expect(getGeminiModelName()).toBe("gemini-3.5-flash-lite")
  })

  it("generates a structured 3-stage study plan labeled as Offline Mentor when unconfigured", async () => {
    const response = await generateAxelResponse("I have 30 minutes to study today", baseContext)

    expect(response.source).toBe("offline_fallback")
    expect(response.isOfflineFallback).toBe(true)
    expect(response.message).toContain("[Offline Mentor]")
    expect(response.plan?.items.length).toBe(3)
    expect(response.action).toBeDefined()
    expect(response.suggestions?.length).toBeGreaterThan(0)
  })

  it("explains BFS and Queue intuition with technical accuracy", async () => {
    const response = await generateAxelResponse("Why do we use a queue in BFS?", {
      ...baseContext,
      pathname: "/programs/dsa",
    })

    expect(response.message).toContain("FIFO")
    expect(response.message).toContain("Breadth-First Search")
    expect(["happy", "cute", "normal"]).toContain(response.emotion)
    expect(response.suggestions?.length).toBeGreaterThanOrEqual(2)
  })

  it("explains Dynamic Programming memoization correctly", async () => {
    const response = await generateAxelResponse("How does DP memoization work?", {
      ...baseContext,
      pathname: "/programs/dsa-advanced",
    })

    expect(response.message.toLowerCase()).toContain("subproblem")
    expect(response.action?.type).toBe("open_course")
    expect(response.action?.target).toContain("/programs/dsa")
  })

  it("celebrates explicit learning streaks without inventing a streak when missing", async () => {
    const response = await generateAxelResponse("How is my streak doing?", {
      ...baseContext,
      streak: 14,
    })

    expect(response.message).toContain("14-day")
    expect(response.emotion).toBe("heart")
    expect(response.state).toBe("celebrating")
    expect(response.action?.target).toBe("/")

    const noStreak = await generateAxelResponse("How is my streak doing?", { pathname: "/dashboard" })
    expect(noStreak.message).not.toContain("5-day")
  })

  it("provides general friendly greeting when prompt is conversational", async () => {
    const response = await generateAxelResponse("Hello Axel!", { ...baseContext, pathname: "/" })

    expect(response.message).toContain("Axel")
    expect(response.suggestions?.length).toBeGreaterThanOrEqual(3)
  })

  it.each([
    ["eli10", "Explain this problem"],
    ["socratic-hint", "Help me think"],
    ["diagnose-error", "Why did it fail?"],
    ["visual-walkthrough", "Step through the array"],
  ] as const)("supports tutoring mode %s with offline fallback labeling", async (mode, prompt) => {
    const response = await generateAxelResponse(prompt, {
      pathname: "/dsa/problems/two-sum",
      problemId: "two-sum",
      problemTitle: "Two Sum",
      mode,
      realWorldAnalogy: "Checking price tags with a sticky note.",
      failingTest: { input: "[2,7], 9", expected: "[0,1]", actual: "[1,0]" },
    })
    expect(response.source).toBe("offline_fallback")
    expect(response.isOfflineFallback).toBe(true)
    expect(response.message).toContain("[Offline Mentor]")
    expect(response.message).toContain("Two Sum")
  })

  it("validates Gemini responses, strips unsafe routes, and sends minimal redacted context", async () => {
    process.env.GEMINI_API_KEY = "test-key"
    mocks.generateContent.mockResolvedValue({
      text: JSON.stringify({
        message: "Use a hash map to track complements in O(n).",
        emotion: "happy",
        state: "encouraging",
        action: { type: "navigate", target: "https://evil.example/phish", label: "Click here" },
        plan: {
          title: "Quick review",
          items: [
            { duration: "5 min", label: "Safe", actionTarget: "/programs/dsa" },
            { duration: "5 min", label: "Bad", actionTarget: "javascript:alert(1)" },
          ],
        },
      }),
    })

    const response = await generateAxelResponse("Call me at 415-555-0199 for Two Sum", {
      pathname: "/dsa/problems/two-sum",
      problemTitle: "Two Sum",
      mode: "socratic-hint",
    })

    expect(response.source).toBe("gemini")
    expect(response.isOfflineFallback).toBe(false)
    expect(response.action).toBeUndefined()
    expect(response.plan?.items[0].actionTarget).toBe("/programs/dsa")
    expect(response.plan?.items[1].actionTarget).toBeUndefined()

    const callArg = mocks.generateContent.mock.calls[0][0]
    expect(callArg.model).toBe("gemini-3.5-flash-lite")
    expect(callArg.config.temperature).toBeUndefined()
    expect(callArg.contents[callArg.contents.length - 1].role).toBe("user")
    expect(callArg.contents[callArg.contents.length - 1].parts[0].text).not.toContain("415-555-0199")
    expect(callArg.contents[callArg.contents.length - 1].parts[0].text).toContain("[REDACTED_PHONE]")
  })

  it("falls back to labeled offline mentor when Gemini returns invalid schema JSON", async () => {
    process.env.GEMINI_API_KEY = "test-key"
    mocks.generateContent.mockResolvedValue({ text: JSON.stringify({ wrongField: true }) })

    const response = await generateAxelResponse("Explain BFS queue", { pathname: "/dsa" })
    expect(response.source).toBe("offline_fallback")
    expect(response.isOfflineFallback).toBe(true)
    expect(response.message).toContain("FIFO")
  })

  it("only allows known internal routes in isAllowedAxelRoute", () => {
    expect(isAllowedAxelRoute("/courses")).toBe(true)
    expect(isAllowedAxelRoute("/programs/dsa")).toBe(true)
    expect(isAllowedAxelRoute("/dsa/problems/two-sum")).toBe(true)
    expect(isAllowedAxelRoute("https://evil.com")).toBe(false)
    expect(isAllowedAxelRoute("//evil.com/courses")).toBe(false)
    expect(isAllowedAxelRoute("javascript:alert(1)")).toBe(false)
    expect(isAllowedAxelRoute("/nonexistent-admin-shell")).toBe(false)
  })
})
