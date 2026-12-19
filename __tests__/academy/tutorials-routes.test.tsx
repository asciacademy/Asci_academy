import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import { getTutorialTrack } from "@/lib/academy/tutorials"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import TutorialsPage from "@/app/tutorials/page"
import LanguageTutorialPage, { generateStaticParams as languageParams, generateMetadata as languageMetadata } from "@/app/tutorials/[language]/page"
import TutorialLessonPage, { generateStaticParams as lessonParams, generateMetadata as lessonMetadata } from "@/app/tutorials/[language]/[lesson]/page"
import TutorialNotFound from "@/app/tutorials/not-found"
import { TutorialSelfCheck } from "@/components/academy/tutorial-self-check"

vi.mock("@/components/academy/academy-shell", () => ({
  AcademyPageShell: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
}))
vi.mock("next/navigation", () => ({
  notFound: () => { throw new Error("NEXT_NOT_FOUND") },
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => "/tutorials",
  useSearchParams: () => new URLSearchParams(),
}))

describe("tutorial routes", () => {
  it("renders the catalog with actual content counts and reachable language links", () => {
    const html = renderToStaticMarkup(<TutorialsPage />)
    const lessonCount = LEARNING_LANGUAGES.reduce((total, language) => total + language.lessonCount, 0)
    expect(html).toContain(`${lessonCount} introductory lessons`)
    expect(html).toContain("Search languages and topics")
    for (const track of LEARNING_LANGUAGES) expect(html).toContain(`href="${track.tutorialHref}"`)
    expect(html).toContain("JavaScript and Python tutorial examples can run directly in browser Web Workers")
  })

  it("pre-renders exactly the available track and lesson routes", () => {
    expect(languageParams()).toEqual(LEARNING_LANGUAGES.map((language) => ({ language: language.slug })))
    const params = lessonParams()
    expect(params.length).toBe(LEARNING_LANGUAGES.reduce((total, language) => total + language.lessonCount, 0))
    expect(new Set(params.map((param) => `${param.language}/${param.lesson}`)).size).toBe(params.length)
    params.forEach((param) => expect(getTutorialTrack(param.language)?.lessons.some((lesson) => lesson.slug === param.lesson)).toBe(true))
  })

  for (const track of LEARNING_LANGUAGES) {
    it(`${track.name}: renders its overview, every chapter, and working continuation destinations`, async () => {
      const content = getTutorialTrack(track.slug)!
      const overview = renderToStaticMarkup(await LanguageTutorialPage({ params: Promise.resolve({ language: track.slug }) }))
      expect(overview).toContain(`href="${track.practiceHref.replaceAll("&", "&amp;")}"`)
      expect(overview).toContain(`href="${track.courseHref}"`)
      expect(overview).toContain('id="examples"')
      for (const [index, lesson] of content.lessons.entries()) {
        expect(overview).toContain(`href="/tutorials/${track.slug}/${lesson.slug}"`)
        const html = renderToStaticMarkup(await TutorialLessonPage({ params: Promise.resolve({ language: track.slug, lesson: lesson.slug }) }))
        expect(html).toContain('id="example"')
        expect(html).toContain('id="self-check"')
        expect(html).toContain('aria-label="Previous and next lesson"')
        expect(html).toContain("Reference expectation written for this example. Not an execution result")
        expect(html).toContain("Walk through the code")
        expect(html).toContain(`href="${track.practiceHref}"`)
        expect(html).toContain(`href="${track.courseHref}"`)
        if (index > 0) expect(html).toContain(`href="/tutorials/${track.slug}/${content.lessons[index - 1].slug}"`)
        if (index < content.lessons.length - 1) expect(html).toContain(`href="/tutorials/${track.slug}/${content.lessons[index + 1].slug}"`)
        else expect(html).toContain("Keep learning")
      }
    })
  }

  it("returns not-found behavior for unknown languages and unknown or cross-track chapters", async () => {
    await expect(LanguageTutorialPage({ params: Promise.resolve({ language: "missing" }) })).rejects.toThrow("NEXT_NOT_FOUND")
    for (const params of [
      { language: "python", lesson: "missing" },
      { language: "missing", lesson: "values-and-names" },
      { language: "rust", lesson: "values-and-names" },
      { language: "constructor", lesson: "constructor" },
    ]) {
      await expect(TutorialLessonPage({ params: Promise.resolve(params) })).rejects.toThrow("NEXT_NOT_FOUND")
    }
    expect(renderToStaticMarkup(<TutorialNotFound />)).toContain('href="/tutorials"')
  })

  it("uses the actual lesson and language in page metadata", async () => {
    const lesson = getTutorialTrack("python")!.lessons[0]
    const metadata = await lessonMetadata({ params: Promise.resolve({ language: "python", lesson: lesson.slug }) })
    expect(metadata.title).toContain(lesson.title)
    expect(metadata.title).toContain("Python")
    expect(metadata.description).toBe(lesson.summary)
    expect((await languageMetadata({ params: Promise.resolve({ language: "missing" }) })).title).toContain("not found")
  })
})

describe("self-check presentation", () => {
  it("starts unselected with labelled radio choices and local-only expectations", () => {
    const check = getTutorialTrack("python")!.lessons[0].selfCheck
    const html = renderToStaticMarkup(<TutorialSelfCheck check={check} />)
    expect(html).toContain("<fieldset")
    expect(html).toContain("<legend")
    expect(html.match(/type="radio"/g)).toHaveLength(check.options.length)
    expect(html).not.toContain('checked=""')
    expect(html).toContain("Check answer")
    expect(html).toContain('aria-live="polite"')
    expect(html).toContain("not saved as course credit")
    expect(html).not.toContain("That&#x27;s right")
  })
})
