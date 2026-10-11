import { describe, it, expect } from "vitest"
import {
  ALL_PRACTICE_TRACKS,
  PROGRAMMING_LANGUAGES_TRACKS,
  PROJECTS_TRACKS,
  DSA_TRACKS,
  RATING_LADDER_TRACKS,
  COMPANY_PREP_TRACKS,
  PRACTICE_TABS_CONFIG,
} from "@/lib/practice-catalog-data"

describe("ASCI Academy — CodeChef-grade Practice Catalog & Tracks", () => {
  it("verifies Programming Languages tracks include C++, Python, Java, JS, C, SQL, Go, and Rust", () => {
    expect(PROGRAMMING_LANGUAGES_TRACKS.length).toBeGreaterThanOrEqual(8)
    const slugs = PROGRAMMING_LANGUAGES_TRACKS.map((t) => t.slug)
    expect(slugs).toContain("cpp")
    expect(slugs).toContain("python")
    expect(slugs).toContain("java")
    expect(slugs).toContain("c")
    expect(slugs).toContain("javascript")
    expect(slugs).toContain("sql-case-studies-topic-wise")
    expect(slugs).toContain("go")
    expect(slugs).toContain("rust")

    const cppTrack = PROGRAMMING_LANGUAGES_TRACKS.find((t) => t.slug === "cpp")
    expect(cppTrack?.problemsCount).toBe(206)
    expect(cppTrack?.lessonsCount).toBe(22)
    expect(cppTrack?.category).toBe("programming-languages")
  })

  it("verifies Hands-on Projects tracks include MERN, Machine Learning, DevOps, LLD, and Spring Boot", () => {
    expect(PROJECTS_TRACKS.length).toBeGreaterThanOrEqual(8)
    const slugs = PROJECTS_TRACKS.map((t) => t.slug)
    expect(slugs).toContain("projects-python")
    expect(slugs).toContain("full-stack-mern")
    expect(slugs).toContain("machine-learning-projects")
    expect(slugs).toContain("deep-learning-ai-projects")
    expect(slugs).toContain("devops")
    expect(slugs).toContain("lld")
    expect(slugs).toContain("springboot")

    PROJECTS_TRACKS.forEach((proj) => {
      expect(proj.projectDeliverable).toBeDefined()
      expect(proj.projectDeliverable?.length).toBeGreaterThan(5)
    })
  })

  it("verifies Rating Ladders reflect CodeChef division and star brackets", () => {
    expect(RATING_LADDER_TRACKS.length).toBeGreaterThanOrEqual(4)
    const sub1000 = RATING_LADDER_TRACKS.find((r) => r.slug === "basic-programming-concepts")
    expect(sub1000).toBeDefined()
    expect(sub1000?.problemsCount).toBe(156)

    const oneStar = RATING_LADDER_TRACKS.find((r) => r.slug === "1-star-difficulty-problems")
    expect(oneStar).toBeDefined()
    expect(oneStar?.problemsCount).toBe(194)

    const twoStar = RATING_LADDER_TRACKS.find((r) => r.slug === "2-star-difficulty-problems")
    expect(twoStar).toBeDefined()
    expect(twoStar?.problemsCount).toBe(85)
  })

  it("verifies Company-specific prep archives cover top recruiters", () => {
    const compSlugs = COMPANY_PREP_TRACKS.map((c) => c.slug)
    expect(compSlugs).toContain("amazon-interview-questions")
    expect(compSlugs).toContain("google-interview-questions")
    expect(compSlugs).toContain("microsoft-interview-questions")
    expect(compSlugs).toContain("tcs-interview-questions")
    expect(compSlugs).toContain("interview-dbms")
    expect(compSlugs).toContain("operating-systems")
  })

  it("verifies hash navigation tabs align with CodeChef URL anchors", () => {
    const hashes = PRACTICE_TABS_CONFIG.map((t) => t.hash)
    expect(hashes).toContain("#programming-languages")
    expect(hashes).toContain("#projects")
    expect(hashes).toContain("#dsa")
    expect(hashes).toContain("#rating-ladders")
    expect(hashes).toContain("#company-prep")
  })

  it("verifies ALL_PRACTICE_TRACKS aggregates all individual track collections", () => {
    const totalExpected =
      PROGRAMMING_LANGUAGES_TRACKS.length +
      PROJECTS_TRACKS.length +
      DSA_TRACKS.length +
      RATING_LADDER_TRACKS.length +
      COMPANY_PREP_TRACKS.length

    expect(ALL_PRACTICE_TRACKS.length).toBe(totalExpected)
  })
})
