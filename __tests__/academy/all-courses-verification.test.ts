import { describe, it, expect } from "vitest"
import { CURRICULUM_COURSES, getCurriculumCourseBySlug } from "@/lib/curriculum-data"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { filterAcademyCourses } from "@/lib/academy/courses"
import { SEARCH_COURSES } from "@/lib/search-dataset"
import { getBaseCatalog } from "@/lib/courses-store"

describe("Full 14-Language Courses Integration & Verification", () => {
  const languageSlugs = [
    "python",
    "c",
    "cpp",
    "java",
    "javascript",
    "typescript",
    "html",
    "css",
    "react",
    "sql",
    "go",
    "rust",
    "c-sharp",
    "php",
  ] as const

  it("ensures all 14 learning languages exist in LEARNING_LANGUAGES catalog", () => {
    const catalogSlugs = LEARNING_LANGUAGES.map((l) => l.slug)
    languageSlugs.forEach((slug) => {
      expect(catalogSlugs).toContain(slug)
    })
  })

  it("verifies that each of the 14 languages has at least one complete course in CURRICULUM_COURSES", () => {
    for (const slug of languageSlugs) {
      const matches = filterAcademyCourses(CURRICULUM_COURSES, { language: slug })
      expect(matches.length, `Expected at least one course for ${slug}`).toBeGreaterThanOrEqual(1)

      // Ensure every matched course has non-empty modules and lessons
      matches.forEach((course) => {
        expect(course.modules.length, `Modules for course ${course.slug}`).toBeGreaterThan(0)
        course.modules.forEach((mod) => {
          expect(mod.lessons.length, `Lessons for module ${mod.id}`).toBeGreaterThan(0)
        })
      })
    }
  })

  it("enforces strict token boundary filtering between colliding language names", () => {
    // 1. C must NOT match C# or CSS
    const cMatches = filterAcademyCourses(CURRICULUM_COURSES, { language: "c" })
    expect(cMatches.some((c) => c.slug === "c-sharp")).toBe(false)
    expect(cMatches.some((c) => c.slug === "css")).toBe(false)
    expect(cMatches.some((c) => c.slug === "c")).toBe(true)

    // 2. C# must NOT match C
    const cSharpMatches = filterAcademyCourses(CURRICULUM_COURSES, { language: "c-sharp" })
    expect(cSharpMatches.some((c) => c.slug === "c")).toBe(false)
    expect(cSharpMatches.some((c) => c.slug === "c-sharp")).toBe(true)

    // 3. Java must NOT match JavaScript
    const javaMatches = filterAcademyCourses(CURRICULUM_COURSES, { language: "java" })
    expect(javaMatches.some((c) => c.slug === "javascript")).toBe(false)
    expect(javaMatches.some((c) => c.slug === "java")).toBe(true)

    // 4. C++ must NOT match C
    const cppMatches = filterAcademyCourses(CURRICULUM_COURSES, { language: "cpp" })
    expect(cppMatches.some((c) => c.slug === "c")).toBe(false)
    expect(cppMatches.some((c) => c.slug === "cpp")).toBe(true)
  })

  it("resolves course slugs and canonical aliases via getCurriculumCourseBySlug", () => {
    const slugChecks = [
      { input: "python", expectedId: "python" },
      { input: "c", expectedId: "c" },
      { input: "cpp", expectedId: "cpp" },
      { input: "java", expectedId: "java" },
      { input: "javascript", expectedId: "javascript" },
      { input: "typescript", expectedId: "typescript" },
      { input: "html", expectedId: "html" },
      { input: "css", expectedId: "css" },
      { input: "react", expectedId: "react" },
      { input: "sql", expectedId: "sql" },
      { input: "golang-microservices", expectedId: "golang-microservices" },
      { input: "golang", expectedId: "golang-microservices" }, // alias
      { input: "go", expectedId: "golang-microservices" }, // alias
      { input: "rust-systems-programming", expectedId: "rust-systems-programming" },
      { input: "rust", expectedId: "rust-systems-programming" }, // alias
      { input: "c-sharp", expectedId: "c-sharp" },
      { input: "csharp", expectedId: "c-sharp" }, // alias
      { input: "php", expectedId: "php" },
    ]

    slugChecks.forEach(({ input, expectedId }) => {
      const course = getCurriculumCourseBySlug(input)
      expect(course, `Expected course to resolve for '${input}'`).toBeDefined()
      expect(course?.id).toBe(expectedId)
    })
  })

  it("verifies universal search dataset covers all 14 languages with valid hrefs", () => {
    const searchHrefs = SEARCH_COURSES.map((item) => item.href)

    const expectedPaths = [
      "/courses/python",
      "/courses/c",
      "/courses/cpp",
      "/courses/java",
      "/courses/javascript",
      "/courses/typescript",
      "/courses/html",
      "/courses/css",
      "/courses/react",
      "/courses/sql",
      "/courses/golang-microservices",
      "/courses/rust-systems-programming",
      "/courses/c-sharp",
      "/courses/php",
    ]

    expectedPaths.forEach((path) => {
      expect(searchHrefs, `SEARCH_COURSES missing path: ${path}`).toContain(path)
    })
  })

  it("verifies unified course store base catalog enriches all 14 language courses", () => {
    const catalog = getBaseCatalog()
    const catalogSlugs = catalog.map((c) => c.slug)

    const targetCourseSlugs = [
      "python",
      "c",
      "cpp",
      "java",
      "javascript",
      "typescript",
      "html",
      "css",
      "react",
      "sql",
      "golang-microservices",
      "rust-systems-programming",
      "c-sharp",
      "php",
    ]

    targetCourseSlugs.forEach((slug) => {
      expect(catalogSlugs).toContain(slug)
      const course = catalog.find((c) => c.slug === slug)!
      expect(course.courseraData).toBeDefined()
      expect(course.courseraData.partner).toBeTruthy()
      expect(course.courseraData.skills.length).toBeGreaterThan(0)
    })
  })
})
