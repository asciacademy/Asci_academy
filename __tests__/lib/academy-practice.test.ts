import { afterEach, describe, expect, it, vi } from "vitest"
import { checkPrediction, filterPracticeExercises, getPracticeExercise, PRACTICE_EXERCISES, BEGINNER_CODE_EXERCISES, PREDICTION_EXERCISES } from "@/lib/academy/practice"
import { normalizeSubmission, saveSubmission } from "@/lib/submissions-store"

describe("available practice catalog", () => {
  it("has at least 12 original executable exercises with real edge cases", () => {
    expect(BEGINNER_CODE_EXERCISES.length).toBeGreaterThanOrEqual(12)
    expect(new Set(PRACTICE_EXERCISES.map(exercise => exercise.slug)).size).toBe(PRACTICE_EXERCISES.length)
    for (const exercise of BEGINNER_CODE_EXERCISES) {
      expect(exercise.testCases.length).toBeGreaterThanOrEqual(4)
      expect(exercise.testCases.some(tc => JSON.stringify(tc.input[0]) !== JSON.stringify(tc.expected))).toBe(true)
    }
  })
  it("resolves every advertised challenge and real legacy aliases, never unknown slugs", () => {
    for (const exercise of PRACTICE_EXERCISES) expect(getPracticeExercise(exercise.slug)).toBe(exercise)
    expect(getPracticeExercise("37")?.slug).toBe("two-sum")
    expect(getPracticeExercise("425")?.slug).toBe("input-output")
    for (const slug of ["missing-challenge", "cpp-basics", "", "__proto__", "%E0%A4%A", "1"]) expect(getPracticeExercise(slug)).toBeNull()
  })
  it("combines language, difficulty, topic and case-insensitive search", () => {
    const filtered = filterPracticeExercises({ language: "javascript", topic: "Arrays", difficulty: "Easy", query: " REPEATED " })
    expect(filtered.map(exercise => exercise.slug)).toEqual(["unique-stops"])
    expect(filterPracticeExercises({ language: "python" }).map(exercise => exercise.mode)).toEqual(["prediction"])
    expect(filterPracticeExercises({ language: "made-up" })).toEqual([])
    expect(filterPracticeExercises({ language: "python", difficulty: "Hard" })).toEqual([])
    expect(filterPracticeExercises({ query: "not a real exercise" })).toEqual([])
    expect(filterPracticeExercises({})).toHaveLength(PRACTICE_EXERCISES.length)
  })
  it("uses language-appropriate predictions with explained answers for each non-runnable language", () => {
    expect(new Set(PREDICTION_EXERCISES.map(exercise => exercise.language)).size).toBe(13)
    for (const exercise of PREDICTION_EXERCISES) {
      expect(exercise.snippet.length).toBeGreaterThan(20)
      expect(exercise.explanation.length).toBeGreaterThan(30)
      expect(checkPrediction(exercise.answer, exercise.answer)).toBe(true)
      expect(checkPrediction("incorrect", exercise.answer)).toBe(false)
    }
    expect(checkPrediction(" Rice\r\nSoap\n", "Rice\nSoap")).toBe(true)
    expect(checkPrediction("rice\nsoap", "Rice\nSoap")).toBe(false)
  })
})

describe("unsupported attempts never earn submission credit", () => {
  afterEach(() => { vi.unstubAllGlobals() })
  it.each(["python", "typescript", "java", "cpp"] as const)("normalizes old fabricated %s acceptances", language => {
    expect(normalizeSubmission({ language, status: "ACCEPTED", runtimeMs: 15, memoryMB: 42, testsPassed: 3 })).toMatchObject({ status: "UNSUPPORTED_LANGUAGE", runtimeMs: null, memoryMB: null, testsPassed: 0 })
  })
  it("defends the submission boundary even if a caller claims unsupported code was accepted", () => {
    const setItem = vi.fn()
    const dispatchEvent = vi.fn()
    vi.stubGlobal("localStorage", { getItem: vi.fn(), setItem })
    vi.stubGlobal("window", { dispatchEvent })
    const saved = saveSubmission({ problemId: "test", problemTitle: "Test", problemSlug: "test", difficulty: "Easy", rating: 0, language: "python", status: "ACCEPTED", runtimeMs: 1, memoryMB: 20, testsPassed: 1, totalTests: 1 })
    expect(saved.status).toBe("UNSUPPORTED_LANGUAGE")
    expect(saved.testsPassed).toBe(0)
    expect(setItem).not.toHaveBeenCalled()
    expect(dispatchEvent).not.toHaveBeenCalled()
  })
})
