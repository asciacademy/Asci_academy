import React from "react"
import { describe, expect, it, vi } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import { CURRICULUM_COURSES, type CurriculumCourse } from "@/lib/curriculum-data"
import { filterAcademyCourses, courseLessonCount } from "@/lib/academy/courses"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { AcademyCourseCatalog } from "@/components/academy/course-catalog"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { ACADEMY_NAVIGATION } from "@/components/academy/academy-navigation"
import CoursesPage from "@/app/courses/page"
import LearnPage from "@/app/learn/page"
import sitemap from "@/app/sitemap"

vi.mock("next/cache", () => ({
  unstable_cache: <T extends (...args: never[]) => unknown>(fn: T) => fn,
  revalidatePath: vi.fn(),
}))
vi.mock("@/components/learn/PublicShell", () => ({
  default: ({ children }: { children: React.ReactNode }) => <main id="academy-main">{children}</main>,
}))
vi.mock("@/context/auth-context", () => ({ useAuth: () => ({ user: null, isLoading: false, signOut: vi.fn() }) }))
vi.mock("@/components/theme-toggle", () => ({ ThemeToggle: () => <button>Change theme</button> }))
vi.mock("next/navigation", () => ({ usePathname: () => "/courses", redirect: (path: string) => { throw new Error(`redirect:${path}`) } }))

const fixture = (title: string, slug: string, tools: string[]): CurriculumCourse => ({
  id: slug, slug, title, tools, description: title, category: "Programming", level: "Beginner",
  weeks: "1", duration_hours: 1, lessons: 99, projects: 0, certificate: "", is_premium: false, modules: [],
})

describe("Integrated academy discovery", () => {
  it("has one consistent set of learning destinations", () => {
    expect(ACADEMY_NAVIGATION.map(item => item.href)).toEqual(["/tutorials", "/courses", "/practice", "/projects", "/career", "/dashboard"])
    const html = renderToStaticMarkup(<AcademyPageShell><h1>My course</h1></AcademyPageShell>)
    expect(html.match(/<main\b/g)).toHaveLength(1)
    expect(html).toContain('id="academy-main"')
    expect(html).toContain('href="#academy-main"')
    expect(html).toContain('aria-current="page"')
    expect(html).toContain('aria-label="Main navigation"')
  })

  it("does not confuse Java with JavaScript, C with C++ or Go with Django", () => {
    const data = [fixture("C basics", "c", ["C"]), fixture("C++ basics", "cpp", ["C++"]), fixture("Java", "java", ["Java"]), fixture("JavaScript", "javascript", ["JavaScript"]), fixture("Django", "django", ["Python"]), fixture("Go", "golang", ["Golang"])]
    expect(filterAcademyCourses(data, { language: "java" }).map(c => c.slug)).toEqual(["java"])
    expect(filterAcademyCourses(data, { language: "c" }).map(c => c.slug)).toEqual(["c"])
    expect(filterAcademyCourses(data, { language: "go" }).map(c => c.slug)).toEqual(["golang"])
  })

  it("applies search, experience and access together", () => {
    const data = [fixture("Python basics", "py-basic", ["Python"]), { ...fixture("Python advanced", "py-advanced", ["Python"]), level: "Advanced" as const, is_premium: true }]
    expect(filterAcademyCourses(data, { q: " PYTHON ", level: "Advanced", access: "premium" }).map(c => c.slug)).toEqual(["py-advanced"])
    expect(filterAcademyCourses(data, { q: "python", access: "free" })).toHaveLength(1)
    expect(filterAcademyCourses(data, { language: "__proto__" })).toEqual([])
  })

  it("derives advertised lessons from real unique content", () => {
    const realCourse = CURRICULUM_COURSES.find(course => course.modules.length > 0)!
    expect(courseLessonCount({ ...realCourse, modules: [...realCourse.modules, ...realCourse.modules] })).toBe(courseLessonCount(realCourse))
    const html = renderToStaticMarkup(<AcademyCourseCatalog filters={{ q: realCourse.title }} />)
    expect(html).toContain(`${courseLessonCount(realCourse)} published lessons`)
    expect(html).not.toContain("accredited")
  })

  it("offers tutorials when an unstocked course search is empty", () => {
    const html = renderToStaticMarkup(<AcademyCourseCatalog filters={{ language: "rust", q: "no-such-course-ever" }} />)
    expect(html).toContain("No courses match these filters")
    expect(html).toContain('href="/tutorials/rust"')
    expect(html).toContain('href="/courses"')
  })

  it("all catalog course links resolve to the filtered catalog", async () => {
    for (const language of LEARNING_LANGUAGES) {
      expect(language.courseHref).toBe(`/courses?language=${language.slug}`)
    }
    const page = await CoursesPage({ searchParams: Promise.resolve({ language: "python", q: ["Python", "ignored"] }) })
    expect(renderToStaticMarkup(page)).toContain('value="Python"')
  })

  it("preserves useful learn bookmarks without duplicate hubs", async () => {
    await expect(LearnPage({ searchParams: Promise.resolve({}) })).rejects.toThrow("redirect:/tutorials")
    await expect(LearnPage({ searchParams: Promise.resolve({ tab: "courses" }) })).rejects.toThrow("redirect:/courses")
    await expect(LearnPage({ searchParams: Promise.resolve({ tab: "__proto__" }) })).rejects.toThrow("redirect:/tutorials")
  })

  it("indexes all tutorials but not the authenticated dashboard", () => {
    const paths = sitemap().map(entry => new URL(entry.url).pathname)
    expect(paths).toContain("/tutorials")
    expect(paths.filter(path => path.startsWith("/tutorials/"))).toHaveLength(56)
    expect(paths).not.toContain("/dashboard")
  })
})
