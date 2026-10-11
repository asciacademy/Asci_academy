import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { Worker as ThreadWorker } from "node:worker_threads"
import { executeCode } from "@/lib/dsa/code-runner"
import { BEGINNER_CODE_EXERCISES } from "@/lib/academy/practice"
import { getProblemById } from "@/lib/dsa/problem-catalog"

/** Execute the actual browser worker source in a separate Node thread, never mock its verdict. */
const blobs = new Map<string, Blob>()
const threads = new Set<ThreadWorker>()
class BrowserWorkerAdapter {
  onmessage: ((event: { data: unknown }) => void) | null = null
  onerror: ((event: { preventDefault(): void }) => void) | null = null
  private worker?: ThreadWorker
  private stopped = false
  private queue: unknown[] = []
  constructor(url: string) {
    void blobs.get(url)!.text().then(source => {
      if (this.stopped) return
      this.worker = new ThreadWorker(`
        const { parentPort } = require('node:worker_threads');
        globalThis.self = globalThis;
        self.postMessage = value => parentPort.postMessage(value);
        parentPort.on('message', data => self.onmessage({ data }));
        ${source}
      `, { eval: true })
      threads.add(this.worker)
      this.worker.on("message", data => this.onmessage?.({ data }))
      this.worker.on("error", () => this.onerror?.({ preventDefault() {} }))
      for (const value of this.queue) this.worker.postMessage(value)
      this.queue = []
    })
  }
  postMessage(value: unknown) { if (this.worker) this.worker.postMessage(value); else this.queue.push(value) }
  terminate() { this.stopped = true; if (this.worker) { void this.worker.terminate(); threads.delete(this.worker) } }
}

beforeEach(() => {
  vi.stubGlobal("Worker", BrowserWorkerAdapter)
  vi.spyOn(URL, "createObjectURL").mockImplementation(blob => { const url = `blob:test-${blobs.size}`; blobs.set(url, blob); return url })
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(url => { blobs.delete(url) })
})
afterEach(async () => {
  await Promise.all([...threads].map(thread => thread.terminate()))
  threads.clear(); blobs.clear(); vi.restoreAllMocks(); vi.unstubAllGlobals()
})

describe("truthful local execution", () => {
  it("runs real JavaScript, captures per-test logs, and measures only elapsed function time", async () => {
    const result = await executeCode("function add(a, b) { console.log(a); return a + b; }", "add", [{ input: [2, 3], expected: 5 }, { input: [-4, 4], expected: 0 }])
    expect(result.status).toBe("ACCEPTED")
    expect(result.testResults.map(test => test.output)).toEqual([5, 0])
    expect(result.testResults.map(test => test.stdout)).toEqual([["2"], ["-4"]])
    expect(result.runtimeMs).toBeGreaterThanOrEqual(0)
    expect(result.memoryMB).toBeNull()
    expect(threads.size).toBe(0)
    expect(blobs.size).toBe(0)
  })
  it("does not accept wrong outputs or object-shaped arrays", async () => {
    const wrong = await executeCode("function answer() { return 7 }", "answer", [{ input: [], expected: 8 }])
    expect(wrong.status).toBe("WRONG_ANSWER")
    expect(wrong.testResults[0].output).toBe(7)
    expect((await executeCode("function answer() { return {} }", "answer", [{ input: [], expected: [] }])).status).toBe("WRONG_ANSWER")
  })
  it("does not accept a verdict posted by the submitted code", async () => {
    const result = await executeCode("function fake() { self.postMessage({kind:'error',status:'ACCEPTED'}); return 0 }", "fake", [{ input: [], expected: 1 }])
    expect(result.status).toBe("RUNTIME_ERROR")
    expect(result.passedTests).toBe(0)
  })
  it("reports syntax errors, missing functions, and thrown runtime errors", async () => {
    const cases = [{ input: [1], expected: 2 }]
    expect((await executeCode("function broken( {", "broken", cases)).status).toBe("COMPILE_ERROR")
    expect((await executeCode("const n = 1", "missing", cases)).status).toBe("COMPILE_ERROR")
    const result = await executeCode("function fail() { throw new Error('Nope') }", "fail", cases)
    expect(result.status).toBe("RUNTIME_ERROR")
    expect(result.errorMessage).toContain("Nope")
    expect(result.passedTests).toBe(0)
  })
  it("terminates infinite loops and unresolved async calls off the main thread", async () => {
    const started = performance.now()
    const loop = await executeCode("function spin() { while(true) {} }", "spin", [{ input: [], expected: 1 }], "javascript", { timeoutMs: 150 })
    expect(loop.status).toBe("TIME_LIMIT_EXCEEDED")
    expect(loop.passedTests).toBe(0)
    expect(loop.runtimeMs).toBeNull()
    expect(performance.now() - started).toBeLessThan(2000)
    const pending = await executeCode("async function wait() { await new Promise(() => {}) }", "wait", [{ input: [], expected: 1 }], "javascript", { timeoutMs: 150 })
    expect(pending.status).toBe("TIME_LIMIT_EXCEEDED")
    expect(threads.size).toBe(0)
  })
  it("also bounds top-level loops and keeps later runs usable", async () => {
    expect((await executeCode("while (true) {}", "a", [{ input: [], expected: 1 }], "javascript", { timeoutMs: 100 })).status).toBe("TIME_LIMIT_EXCEEDED")
    expect((await executeCode("function a() { return 1 }", "a", [{ input: [], expected: 1 }])).status).toBe("ACCEPTED")
  })
  it.each(["python", "java", "cpp", "typescript", "c", "sql", "rust", "go"])("does not execute or credit %s", async language => {
    const result = await executeCode("this is not valid code", "solution", [{ input: [1], expected: 1 }], language)
    expect(result).toMatchObject({ status: "UNSUPPORTED_LANGUAGE", passedTests: 0, runtimeMs: null, memoryMB: null, testResults: [] })
    expect(URL.createObjectURL).not.toHaveBeenCalled()
  })
  it("never accepts an empty suite or an unavailable worker", async () => {
    expect((await executeCode("", "a", [])).status).toBe("EXECUTION_UNAVAILABLE")
    vi.stubGlobal("Worker", undefined)
    expect((await executeCode("function a() {return 1}", "a", [{ input: [], expected: 1 }])).status).toBe("EXECUTION_UNAVAILABLE")
  })
  it("clones inputs and awaits async return values", async () => {
    const cases = [{ input: [[1, 2]], expected: [1, 2, 3] }]
    const result = await executeCode("async function append(items) { items.push(3); return items; }", "append", cases)
    expect(result.status).toBe("ACCEPTED")
    expect(cases[0].input).toEqual([[1, 2]])
  })
  it("bounds oversized and cyclic outputs", async () => {
    for (const code of ["function a() {return 'x'.repeat(100001)}", "function a() {const x={};x.x=x;return x}"]) {
      expect((await executeCode(code, "a", [{ input: [], expected: null }])).status).toBe("RUNTIME_ERROR")
    }
  })
  it.each([
    ["input-output", "function inputOutput(x, y) { return x + y }"],
    ["two-sum", "function twoSum(nums, target) { for(let i=0;i<nums.length;i++) for(let j=i+1;j<nums.length;j++) if(nums[i]+nums[j]===target) return [i,j] }"],
  ])("executes the inspected existing %s fixtures", async (slug, code) => {
    const problem = getProblemById(slug)!
    expect((await executeCode(code, problem.functionName, problem.testCases)).status).toBe("ACCEPTED")
    expect((await executeCode(problem.starterCode.javascript, problem.functionName, problem.testCases)).status).toBe("WRONG_ANSWER")
  })
})

const solutions: Record<string, string> = {
  "snack-budget": "function snackBudget(budget, price, count) { return budget - price * count }",
  "minutes-to-clock": "function minutesToClock(m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0') }",
  "parcel-label": "function parcelLabel(w) { return w <= 2 ? 'small' : w <= 10 ? 'medium' : 'large' }",
  "count-rainy-days": "function countRainyDays(xs) { return xs.filter(x => x > 0).length }",
  "warm-greetings": "function warmGreeting(n) { return 'Hello, ' + (n.trim() || 'friend') + '!' }",
  "sum-even-tickets": "function sumEvenTickets(xs) { return xs.filter(x => x % 2 === 0).reduce((a,b) => a+b, 0) }",
  "longest-label": "function longestLabel(xs) { return xs.reduce((a,b) => b.length > a.length ? b : a, '') }",
  "clamp-volume": "function clampVolume(v) { return Math.min(100, Math.max(0, v)) }",
  "running-distance": "function runningDistance(xs) { let total=0; return xs.map(x => total += x) }",
  "unique-stops": "function uniqueStops(xs) { return [...new Set(xs)] }",
  "word-frequency": "function wordFrequency(s) { const out={}; for (const word of s.trim().toLowerCase().split(/\\s+/).filter(Boolean)) out[word]=(out[word]||0)+1; return out }",
  "longest-study-streak": "function longestStudyStreak(xs) { let best=0,n=0; for(const x of xs) { n=x?n+1:0; best=Math.max(best,n) } return best }",
}
describe("original beginner exercise fixtures", () => {
  it.each(BEGINNER_CODE_EXERCISES)("$slug accepts a correct solution and rejects the unfinished starter", async exercise => {
    expect(exercise.testCases.length).toBeGreaterThanOrEqual(4)
    expect((await executeCode(solutions[exercise.slug], exercise.functionName, exercise.testCases)).status).toBe("ACCEPTED")
    expect((await executeCode(exercise.starterCode, exercise.functionName, exercise.testCases)).status).toBe("WRONG_ANSWER")
  })
})
