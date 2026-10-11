import { describe, expect, it } from "vitest"
import { getLearningLanguage, LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { getTutorialLesson, getTutorialLessonHref, getTutorialNeighbors, getTutorialTrack, TUTORIALS } from "@/lib/academy/tutorials"
import { filterTutorialLanguages } from "@/lib/academy/tutorials-search"
import { checkTutorialAnswer } from "@/lib/academy/tutorials-types"

const requiredTracks = ["python", "c", "cpp", "java", "javascript", "typescript", "html", "css", "react", "sql", "go", "rust", "c-sharp", "php"]

describe("original tutorial library coverage", () => {
  it("publishes every promised language with counts from real lessons and examples", () => {
    expect(LEARNING_LANGUAGES.map((language) => language.slug)).toEqual(requiredTracks)
    expect(Object.keys(TUTORIALS).sort()).toEqual([...requiredTracks].sort())
    for (const language of LEARNING_LANGUAGES) {
      const content = getTutorialTrack(language.slug)!
      expect(content.lessons.length).toBeGreaterThanOrEqual(3)
      expect(language.lessonCount).toBe(content.lessons.length)
      expect(language.exampleCount).toBe(content.lessons.filter((lesson) => lesson.example).length)
      expect(content.prerequisites.length).toBeGreaterThan(30)
      expect(content.setup.length).toBeGreaterThan(80)
      expect(language.tutorialHref).toBe(`/tutorials/${language.slug}`)
      expect(language.practiceHref).toBe(`/practice?language=${language.slug}`)
      expect(language.courseHref).toBe(`/courses?language=${language.slug}`)
      expect(getLearningLanguage(language.slug)).toBe(language)
    }
  })

  for (const slug of requiredTracks) {
    it(`${slug}: every chapter has teachable content, explained code, and specific feedback`, () => {
      const { lessons } = getTutorialTrack(slug)!
      expect(new Set(lessons.map((lesson) => lesson.slug)).size).toBe(lessons.length)
      for (const lesson of lessons) {
        expect(lesson.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
        expect(lesson.summary.length).toBeGreaterThan(35)
        expect(lesson.objectives.length).toBeGreaterThanOrEqual(3)
        expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(2)
        expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(250)
        expect(lesson.example.code.length).toBeGreaterThan(60)
        expect(lesson.example.expectedOutput.trim()).not.toBe("")
        expect(lesson.example.explanation.length).toBeGreaterThanOrEqual(3)
        expect(lesson.pitfall.length).toBeGreaterThan(35)
        expect(lesson.tryIt.length).toBeGreaterThan(35)
        expect(lesson.minutes).toBeGreaterThan(0)
        expect(lesson.selfCheck.options.length).toBeGreaterThanOrEqual(3)
        expect(lesson.selfCheck.correctIndex).toBeGreaterThanOrEqual(0)
        expect(lesson.selfCheck.correctIndex).toBeLessThan(lesson.selfCheck.options.length)
        expect(new Set(lesson.selfCheck.options.map((option) => option.feedback)).size).toBe(lesson.selfCheck.options.length)
        expect(getTutorialLesson(slug, lesson.slug)).toBe(lesson)
      }
    })
  }

  it("handles invalid language names without inherited-object lookups", () => {
    for (const slug of ["not-a-track", "constructor", "__proto__", "toString", "Python"]) {
      expect(getLearningLanguage(slug)).toBeUndefined()
      expect(getTutorialTrack(slug)).toBeUndefined()
      expect(getTutorialLesson(slug, "values-and-names")).toBeUndefined()
    }
  })

  it("keeps previous/next traversal inside each track and handles boundary chapters", () => {
    for (const language of requiredTracks) {
      const { lessons } = getTutorialTrack(language)!
      lessons.forEach((lesson, index) => {
        const neighbors = getTutorialNeighbors(language, lesson.slug)
        expect(neighbors.index).toBe(index)
        expect(neighbors.previous).toBe(lessons[index - 1])
        expect(neighbors.next).toBe(lessons[index + 1])
        expect(getTutorialLessonHref(language, lesson.slug)).toBe(`/tutorials/${language}/${lesson.slug}`)
      })
    }
    expect(getTutorialNeighbors("python", "missing")).toEqual({ previous: undefined, next: undefined, index: -1 })
    expect(getTutorialNeighbors("missing", "missing")).toEqual({ previous: undefined, next: undefined, index: -1 })
  })
})

describe("tutorial discovery", () => {
  it("matches trimmed case-insensitive language names, punctuation, and topic terms", () => {
    expect(filterTutorialLanguages(LEARNING_LANGUAGES, "  PYTHON  ").map((language) => language.slug)).toEqual(["python"])
    expect(filterTutorialLanguages(LEARNING_LANGUAGES, "C++").map((language) => language.slug)).toEqual(["cpp"])
    expect(filterTutorialLanguages(LEARNING_LANGUAGES, "C#").map((language) => language.slug)).toEqual(["c-sharp"])
    expect(filterTutorialLanguages(LEARNING_LANGUAGES, "borrowing").map((language) => language.slug)).toEqual(["rust"])
    expect(filterTutorialLanguages(LEARNING_LANGUAGES, "  ")).toHaveLength(requiredTracks.length)
  })

  it("combines query terms with categories and supports a genuine empty result", () => {
    expect(filterTutorialLanguages(LEARNING_LANGUAGES, "typed functions", "language").some((language) => language.slug === "cpp")).toBe(true)
    expect(filterTutorialLanguages(LEARNING_LANGUAGES, "", "web").every((language) => language.category === "web")).toBe(true)
    expect(filterTutorialLanguages(LEARNING_LANGUAGES, "sql", "web")).toEqual([])
    expect(filterTutorialLanguages(LEARNING_LANGUAGES, "not-a-real-topic")).toEqual([])
  })
})

describe("formative self-check feedback", () => {
  it("returns option-specific correct and incorrect feedback for every published self-check", () => {
    for (const { lessons } of Object.values(TUTORIALS)) {
      for (const { selfCheck } of lessons) {
        selfCheck.options.forEach((option, selected) => {
          expect(checkTutorialAnswer(selfCheck, selected)).toEqual({
            status: selected === selfCheck.correctIndex ? "correct" : "incorrect",
            message: option.feedback,
          })
        })
      }
    }
  })

  it("does not grade an unanswered or out-of-range selection", () => {
    const check = getTutorialTrack("python")!.lessons[0].selfCheck
    for (const selected of [null, -1, 99, 0.5, NaN]) {
      expect(checkTutorialAnswer(check, selected)).toEqual({ status: "unanswered", message: "Choose an answer before checking." })
    }
  })

  it("allows a retry without mutating the question or awarding persistent progress", () => {
    const check = getTutorialTrack("python")!.lessons[0].selfCheck
    const before = JSON.stringify(check)
    expect(checkTutorialAnswer(check, 0).status).toBe("incorrect")
    expect(checkTutorialAnswer(check, check.correctIndex).status).toBe("correct")
    expect(JSON.stringify(check)).toBe(before)
    expect(Object.keys(checkTutorialAnswer(check, check.correctIndex)).sort()).toEqual(["message", "status"])
  })
})
