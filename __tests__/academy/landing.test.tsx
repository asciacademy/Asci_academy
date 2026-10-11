import React from "react"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import { AcademyLanding } from "@/components/academy/academy-landing"
import { LANDING_COURSES, LandingCourseCard } from "@/components/academy/landing-course-cards"
import { filterLandingLanguages, LandingLanguageBrowser } from "@/components/academy/landing-language-browser"
import { LEARNING_LANGUAGES, getLearningLanguage } from "@/lib/academy/catalog"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"

// The shared navigation has its own integration checks. Keep these tests focused
// on the public landing content and the real catalog it presents.
vi.mock("@/components/academy/academy-shell", () => ({
  AcademyPageShell: ({ children }: { children: React.ReactNode }) => <main id="main-content">{children}</main>,
}))

function textContent(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")
}

describe("academy landing navigation and semantics", () => {
  it("is the active home page and uses the shared academy shell", () => {
    const page = readFileSync(resolve("app/page.tsx"), "utf8")
    expect(page).toContain('from "@/components/academy/academy-landing"')
    expect(page).toContain("<AcademyLanding />")
    expect(renderToStaticMarkup(<AcademyLanding />)).toContain('<main id="main-content">')
  })

  it("has one page heading, named learning sections, and a clear five-part journey", () => {
    const html = renderToStaticMarkup(<AcademyLanding />)
    expect(html.match(/<h1\b/g)).toHaveLength(1)
    for (const section of ["languages", "courses", "practice", "build-career", "how-it-works", "faq"]) {
      expect(html).toContain(`id="${section}" aria-labelledby="${section}-heading"`)
      expect(html).toContain(`<h2 id="${section}-heading"`)
    }
    const journey = html.match(/<nav aria-label="Your learning journey"[\s\S]*?<\/nav>/)?.[0] ?? ""
    for (const [title, href] of [["Learn", "/learn"], ["Practice", "/practice"], ["Build", "/projects"], ["Prove", "/certificates"], ["Get Hired", "/career"]]) {
      expect(journey).toContain(`href="${href}"`)
      expect(textContent(journey)).toContain(title)
    }
  })

  it("offers usable learning, practice, course, DSA, project, and career destinations", () => {
    const html = renderToStaticMarkup(<AcademyLanding />)
    for (const href of ["/learn", "/practice", "/courses", "/dsa", "/dsa/a2z-sheet", "/projects", "/career", getLearningLanguage("python")!.practiceHref]) {
      expect(html).toContain(`href="${href}"`)
    }
    const destinations = [...html.matchAll(/href="([^"]*)"/g)].map((match) => match[1])
    expect(destinations.length).toBeGreaterThan(LEARNING_LANGUAGES.length)
    expect(destinations.every((href) => href.startsWith("/") && href !== "/" && !href.includes("#"))).toBe(true)
  })

  it("provides native keyboard-operable FAQ disclosures and labeled language search", () => {
    const html = renderToStaticMarkup(<AcademyLanding />)
    const details = html.match(/<details\b/g) ?? []
    const summaries = html.match(/<summary\b/g) ?? []
    expect(details.length).toBeGreaterThan(0)
    expect(summaries.length).toBe(details.length)
    expect(html).toContain('for="landing-language-search"')
    expect(html).toContain('type="search"')
    expect(html).toContain('aria-controls="landing-language-results"')
    expect(html).toContain('role="status" aria-live="polite" aria-atomic="true"')
  })
})

describe("academy landing catalog truthfulness", () => {
  it("links every shared language to its real tutorial and displays the catalog's lesson total", () => {
    const html = renderToStaticMarkup(<LandingLanguageBrowser languages={LEARNING_LANGUAGES} />)
    for (const language of LEARNING_LANGUAGES) {
      expect(html).toContain(`href="${language.tutorialHref}"`)
      expect(textContent(html)).toContain(language.name)
      const card = html.match(new RegExp(`<a[^>]*href="${language.tutorialHref}"[\\s\\S]*?<\\/a>`))?.[0] ?? ""
      expect(textContent(card)).toContain(`${language.lessonCount} ${language.lessonCount === 1 ? "lesson" : "lessons"}`)
    }
    expect(textContent(html)).toContain(`${LEARNING_LANGUAGES.length} languages &amp; technologies`)
  })

  it("features actual curriculum entries with counts from modules and honest access labels", () => {
    expect(LANDING_COURSES.length).toBeGreaterThan(0)
    for (const course of LANDING_COURSES) {
      expect(CURRICULUM_COURSES).toContain(course)
      const html = renderToStaticMarkup(<LandingCourseCard course={course} />)
      const text = textContent(html)
      const lessons = course.modules.flatMap((module) => module.lessons)
      expect(html).toContain(`href="/courses/${course.slug}"`)
      expect(text).toContain(course.title)
      expect(text).toContain(`${lessons.length} lessons`)
      expect(text).toContain(`${course.modules.length} modules`)
      expect(text).toContain(course.is_premium ? "Premium course" : "Free to start")
      expect(text).not.toMatch(/₹|\$|\bINR\b|\bUSD\b/)
    }
  })

  it("does not present a stale course.lessons marketing count as the available curriculum", () => {
    const course = { ...LANDING_COURSES[0], lessons: 999999 }
    const html = renderToStaticMarkup(<LandingCourseCard course={course} />)
    expect(textContent(html)).not.toContain("999999")
    expect(textContent(html)).toContain(`${course.modules.reduce((total, module) => total + module.lessons.length, 0)} lessons`)
  })

  it("labels premium access without making up a price or describing it as free", () => {
    const premium = CURRICULUM_COURSES.find((course) => course.is_premium)
    expect(premium).toBeDefined()
    const text = textContent(renderToStaticMarkup(<LandingCourseCard course={premium!} />))
    expect(text).toContain("Premium course")
    expect(text).not.toContain("Free to start")
    expect(text).not.toMatch(/₹|\$|\bINR\b|\bUSD\b/)
  })

  it("does not fabricate popularity, reviews, placements, user progress, or execution results", () => {
    const html = renderToStaticMarkup(<AcademyLanding />)
    const text = textContent(html)
    expect(text).not.toMatch(/\d[\d,.]*\+?\s+(students|learners|enrolments|enrollments|reviews|placements)/i)
    expect(text).not.toMatch(/\d+(?:\.\d+)?\s*\/\s*5|placement rate|guaranteed (job|placement)|tests? passed|your progress/i)
    expect(text).toContain("Expected output")
    expect(html).not.toContain('role="progressbar"')
  })
})

describe("landing language discovery", () => {
  it("searches names case-insensitively and trims whitespace", () => {
    expect(filterLandingLanguages(LEARNING_LANGUAGES, "  pYtHoN  ").map((language) => language.slug)).toEqual(["python"])
  })

  it("supports symbolic labels and slug names", () => {
    expect(filterLandingLanguages(LEARNING_LANGUAGES, "C++").map((language) => language.slug)).toContain("cpp")
    expect(filterLandingLanguages(LEARNING_LANGUAGES, "c-sharp").map((language) => language.slug)).toEqual(["c-sharp"])
  })

  it("returns an honest empty result and restores the full list for a cleared search", () => {
    expect(filterLandingLanguages(LEARNING_LANGUAGES, "not-a-language-xyz")).toEqual([])
    expect(filterLandingLanguages(LEARNING_LANGUAGES, "  ")).toEqual(LEARNING_LANGUAGES)
  })
})
