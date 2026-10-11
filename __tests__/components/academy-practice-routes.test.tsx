import { describe, expect, it, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import { createElement, type ReactNode } from "react"
vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NEXT_HTTP_ERROR_FALLBACK;404") } }))
vi.mock("@/components/academy/academy-shell", () => ({ AcademyPageShell: ({ children }: { children: ReactNode }) => children }))
import PracticePage from "@/app/practice/page"
import PracticeChallengePage, { generateMetadata } from "@/app/practice/[slug]/page"
import { PracticeWorkbench } from "@/components/academy/practice-workbench"
import { PREDICTION_EXERCISES } from "@/lib/academy/practice"

describe("practice routes", () => {
  it("renders the query-selected language, actual count, and linked learning paths", async () => {
    const page = await PracticePage({ searchParams: Promise.resolve({ language: "python" }) })
    const html = renderToStaticMarkup(page)
    expect(html).toContain('id="programming-languages"')
    expect(html).toContain("1 exercise")
    expect(html).toContain("/practice/python-basket-slice")
    expect(html).not.toContain("/practice/snack-budget")
    expect(html).toContain("Read the tutorial")
    expect(html).toContain("Explore the course")
    expect(html).toContain("Self-check · no code execution")
  })
  it("shows the empty state for incompatible filters and a way to clear them", async () => {
    const html = renderToStaticMarkup(await PracticePage({ searchParams: Promise.resolve({ language: "python", difficulty: "Hard" }) }))
    expect(html).toContain("No exercises match those filters")
    expect(html).toContain("Clear filters")
  })
  it.each(["snack-budget", "python-basket-slice", "two-sum", "425"])("renders a genuine exercise for %s", async slug => {
    const html = renderToStaticMarkup(await PracticeChallengePage({ params: Promise.resolve({ slug }) }))
    expect(html).toContain("Keep learning")
    expect(html).not.toContain("input = standard")
    expect(html).not.toContain("expected = target")
    expect(html).toContain(slug === "python-basket-slice" ? "Check prediction" : "Run all tests")
  })
  it.each(["made-up-challenge", "cpp-basics", "%E0%A4%A"])("returns notFound for %s rather than an unrelated problem", async slug => {
    await expect(PracticeChallengePage({ params: Promise.resolve({ slug }) })).rejects.toThrow("404")
    expect((await generateMetadata({ params: Promise.resolve({ slug }) })).robots).toEqual({ index: false })
  })
  it("clearly labels a self-check rather than advertising a compiler", () => {
    const html = renderToStaticMarkup(createElement(PracticeWorkbench, { exercise: PREDICTION_EXERCISES[0], languageName: "Python", tutorialHref: "/tutorials/python", courseHref: "/courses?language=python" }))
    expect(html).toContain("execution unavailable")
    expect(html).toContain("does not run Python")
    expect(html).toContain("award XP")
    expect(html).not.toContain("Run all tests")
  })
})
