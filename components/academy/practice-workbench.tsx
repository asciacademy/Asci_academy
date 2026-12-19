"use client"

import { useState } from "react"
import Link from "next/link"
import { Play, ArrowLeft, BookOpen, Loader2 } from "lucide-react"
import { checkPrediction, type CodeExercise, type PredictionExercise } from "@/lib/academy/practice"
import { executeCode, type RunResult } from "@/lib/dsa/code-runner"
import { VerdictBadge } from "@/components/dsa/verdict-badge"
import { AcademyState } from "./academy-primitives"
import { recordDailyTaskProgress } from "@/lib/daily-tasks"
import { awardUserXpServer } from "@/app/actions/gamification"

interface PracticeWorkbenchProps {
  exercise: CodeExercise | PredictionExercise
  languageName: string
  tutorialHref: string
  courseHref: string | null
}

export function PracticeWorkbench({ exercise, languageName, tutorialHref, courseHref }: PracticeWorkbenchProps) {
  const [code, setCode] = useState(exercise.mode === "code" ? exercise.starterCode : "")
  const [answer, setAnswer] = useState("")
  const [prediction, setPrediction] = useState<boolean | null>(null)
  const [result, setResult] = useState<RunResult | null>(null)
  const [running, setRunning] = useState(false)
  const [executionError, setExecutionError] = useState("")
  const card = "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-700 dark:bg-slate-900"
  const run = async () => {
    if (exercise.mode !== "code" || running) return
    setRunning(true)
    setResult(null)
    setExecutionError("")
    try {
      const runRes = await executeCode(code, exercise.functionName, exercise.testCases)
      setResult(runRes)
      if (runRes.status === "ACCEPTED") {
        try { recordDailyTaskProgress("challenge") } catch (e) { console.warn("Daily challenge update:", e) }
        try {
          awardUserXpServer(50, `Completed Practice Exercise: ${exercise.title}`).catch(console.warn)
          if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent("asci-award-xp", { detail: { amount: 50, reason: `Completed: ${exercise.title} (+50 XP)` } }))
            try {
              const solvedSlugs = new Set(JSON.parse(localStorage.getItem("asci_practice_solved_slugs") || "[]"))
              solvedSlugs.add(exercise.slug)
              localStorage.setItem("asci_practice_solved_slugs", JSON.stringify(Array.from(solvedSlugs)))
              localStorage.setItem(`asci_practice_solved_${exercise.slug}`, "true")
            } catch {}
          }
        } catch (xpErr) { console.warn("XP award error:", xpErr) }
      }
    }
    catch { setExecutionError("Execution could not complete. No result or credit was recorded.") }
    finally { setRunning(false) }
  }
  return <div className="mx-auto max-w-[1240px] space-y-6 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
    <Link href={`/practice?language=${exercise.language}#programming-languages`} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#0D6EFD] hover:underline dark:text-blue-300"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to {languageName} practice</Link>
    <header className="space-y-3"><p className="text-sm font-medium text-slate-600 dark:text-slate-300">{languageName} · {exercise.difficulty} · {exercise.topic}</p><h1 className="text-3xl font-bold tracking-tight text-[#1C4980] dark:text-slate-100">{exercise.title}</h1><p className="max-w-3xl leading-7 text-slate-600 dark:text-slate-300">{exercise.description}</p></header>
    <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-5">
        <section className={card} aria-labelledby="examples-heading"><h2 id="examples-heading" className="mb-4 text-lg font-semibold">{exercise.mode === "code" ? "Examples" : "A smaller example"}</h2>
          {exercise.mode === "code" ? <div className="space-y-4">{exercise.testCases.filter(tc => !tc.isHidden).map((tc, index) => <div key={index} className="rounded-xl bg-[#F6F8FA] p-4 text-sm dark:bg-slate-950"><p className="font-medium">Example {index + 1}</p><pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words">{exercise.functionName}({tc.input.map(input => JSON.stringify(input)).join(", ")})</pre><p className="mt-2">Returns: <code>{JSON.stringify(tc.expected)}</code></p></div>)}<h3 className="font-semibold">Constraints</h3><p className="text-sm text-slate-600 dark:text-slate-300">{exercise.constraints}</p><details className="text-sm"><summary className="cursor-pointer py-2 font-medium text-[#0D6EFD] dark:text-blue-300">Need a hint?</summary><p className="mt-2 leading-6">{exercise.hint}</p></details></div> : <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{exercise.example}</p>}
        </section>
        <aside className={card}><h2 className="font-semibold">Keep learning</h2><div className="mt-3 flex flex-col items-start gap-3 text-sm font-medium text-[#0D6EFD] dark:text-blue-300"><Link href={tutorialHref} className="inline-flex items-center gap-2 py-1 hover:underline"><BookOpen className="h-4 w-4" aria-hidden="true" />{languageName} tutorial</Link>{courseHref && <Link href={courseHref} className="py-1 hover:underline">Explore the {languageName} course →</Link>}</div></aside>
      </div>
      <div className="min-w-0 space-y-5">
        {exercise.mode === "code" ? <section className={card} aria-labelledby="editor-heading">
          <h2 id="editor-heading" className="text-lg font-semibold">Your JavaScript solution</h2>
          <p className="my-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Return a value from <code>{exercise.functionName}()</code>. All {exercise.testCases.length} tests run locally in a disposable worker with a 1.5-second wall-time limit. Memory is not measured. This is practice feedback, not a ranked submission.</p>
          <label htmlFor="practice-code" className="sr-only">JavaScript code</label><textarea id="practice-code" value={code} onChange={event => { setCode(event.target.value); setResult(null) }} disabled={running} spellCheck={false} autoCapitalize="off" autoCorrect="off" className="min-h-72 w-full resize-y rounded-xl border border-slate-300 bg-slate-950 p-4 font-mono text-base leading-7 text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D6EFD] dark:border-slate-600" />
          <div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={run} disabled={running} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0D6EFD] px-5 font-semibold text-white hover:bg-[#1C4980] disabled:opacity-60">{running ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{running ? "Running…" : "Run all tests"}</button><button type="button" disabled={running} onClick={() => { setCode(exercise.starterCode); setResult(null) }} className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-medium dark:border-slate-600">Reset code</button></div>
        </section> : <section className={card} aria-labelledby="prediction-heading">
          <p className="mb-3 text-sm font-semibold text-[#0D6EFD] dark:text-blue-300">Self-check · execution unavailable</p><h2 id="prediction-heading" className="text-lg font-semibold">{exercise.prompt}</h2>
          <pre className="my-4 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-7 text-slate-100"><code>{exercise.snippet}</code></pre>
          <form onSubmit={event => { event.preventDefault(); setPrediction(checkPrediction(answer, exercise.answer)) }}><label htmlFor="practice-answer" className="text-sm font-medium">Your prediction</label><textarea id="practice-answer" value={answer} required onChange={event => { setAnswer(event.target.value); setPrediction(null) }} className="mt-2 min-h-24 w-full rounded-xl border border-slate-300 bg-transparent p-3 font-mono text-base focus:outline-none focus:ring-2 focus:ring-[#0D6EFD] dark:border-slate-600" /><p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">This compares your written answer only. It does not run {languageName}, grade a program, or award XP. Surrounding whitespace is ignored.</p><button type="submit" className="mt-4 min-h-11 rounded-xl bg-[#0D6EFD] px-5 font-semibold text-white hover:bg-[#1C4980]">Check prediction</button></form>
        </section>}
        <div aria-live="polite" aria-atomic="true">
           {executionError && <AcademyState variant="error" title="Execution could not complete" message={executionError} />}
          {running && <p className="text-sm text-slate-600 dark:text-slate-300">Testing your function…</p>}
          {result && <section className={card} aria-labelledby="result-heading"><h2 id="result-heading" className="flex flex-wrap items-center gap-3 text-lg font-semibold">Test results<VerdictBadge status={result.status} /></h2><p className="mt-3 text-sm">{result.passedTests} of {result.totalTests} tests passed{result.runtimeMs !== null ? ` · ${result.runtimeMs.toFixed(2)} ms measured function time` : ""}</p>{result.errorMessage && <p className="mt-3 whitespace-pre-wrap text-sm text-red-700 dark:text-red-300">{result.errorMessage}</p>}<div className="mt-4 space-y-3">{result.testResults.map(test => <details key={test.testIndex} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><summary className="cursor-pointer text-sm font-medium">Test {test.testIndex}: {test.passed ? "Passed" : "Needs another look"}</summary><div className="mt-3 space-y-2 overflow-x-auto font-mono text-sm"><p>Input: {test.inputFormatted}</p><p>Expected: {test.expectedFormatted}</p><p>Returned: {test.outputFormatted}</p>{test.stdout.length > 0 && <pre className="whitespace-pre-wrap">Console: {test.stdout.join("\n")}</pre>}</div></details>)}</div></section>}
          {prediction !== null && exercise.mode === "prediction" && <section className={card}><h2 className="text-lg font-semibold">{prediction ? "Your prediction matches" : "Compare your prediction"}</h2><p className="mt-3 text-sm font-medium">Expected answer</p><pre className="my-3 overflow-x-auto rounded-xl bg-[#F6F8FA] p-3 dark:bg-slate-950">{exercise.answer}</pre><p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{exercise.explanation}</p><p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Knowledge self-check only · no execution verdict or XP</p></section>}
        </div>
      </div>
    </div>
  </div>
}
