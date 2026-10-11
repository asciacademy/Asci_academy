"use client"

import { useId, useState } from "react"
import { CheckCircle2, Lightbulb } from "lucide-react"
import { checkTutorialAnswer, type SelfCheckResult, type TutorialSelfCheck as SelfCheck } from "@/lib/academy/tutorials-types"

export function TutorialSelfCheck({ check }: { check: SelfCheck }) {
  const id = useId()
  const [selected, setSelected] = useState<number | null>(null)
  const [result, setResult] = useState<SelfCheckResult | null>(null)

  return (
    <section id="self-check" aria-labelledby={`${id}-title`} className="scroll-mt-24 rounded-2xl border border-[#E6E6E3] bg-[#FAFAF8] p-5 sm:p-7 shadow-xs dark:border-[#232D3F] dark:bg-[#111722]">
      <h2 id={`${id}-title`} className="flex items-center gap-2.5 text-xl font-bold text-[#171717] dark:text-white">
        <Lightbulb aria-hidden="true" className="h-5 w-5 text-[#F05A00]" />
        Check your understanding
      </h2>
      <p className="mt-2 text-sm text-[#667085] dark:text-[#A7B0BF]">
        A quick, ungraded self-check. Your answer stays on this page and is not saved as course credit.
      </p>
      <form className="mt-6" onSubmit={(event) => { event.preventDefault(); setResult(checkTutorialAnswer(check, selected)) }}>
        <fieldset aria-describedby={result ? `${id}-feedback` : undefined}>
          <legend className="mb-3.5 font-semibold leading-7 text-[#171717] dark:text-white">{check.question}</legend>
          <div className="space-y-2.5">
            {check.options.map((option, index) => (
              <label
                key={option.label}
                className={`flex min-h-12 cursor-pointer touch-manipulation items-start gap-3 rounded-xl border bg-white px-4 py-3 text-sm leading-6 transition-colors dark:bg-[#0B0E14] ${
                  selected === index
                    ? "border-[#F05A00] ring-1 ring-[#F05A00] bg-[#FFF2EB]/30 dark:bg-[#F05A00]/10"
                    : "border-[#E6E6E3] hover:border-[#D0D0CB] dark:border-[#232D3F] dark:hover:border-[#38455B]"
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-answer`}
                  value={index}
                  checked={selected === index}
                  onChange={() => { setSelected(index); setResult(null) }}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#F05A00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00]"
                />
                <span className="text-[#171717] dark:text-[#E6E6E3]">{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="submit"
            className="inline-flex min-h-11 touch-manipulation items-center justify-center rounded-xl bg-[#F05A00] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#D94F00] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#F05A00] focus-visible:ring-offset-2"
          >
            Check answer
          </button>
          {(selected !== null || result) && (
            <button
              type="button"
              onClick={() => { setSelected(null); setResult(null) }}
              className="inline-flex min-h-11 touch-manipulation items-center justify-center rounded-xl border border-[#E6E6E3] bg-white px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#D0D0CB] hover:text-[#F05A00] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#E6E6E3] dark:hover:text-white"
            >
              Try again
            </button>
          )}
        </div>
        <div role="status" aria-live="polite" aria-atomic="true" id={`${id}-feedback`} className="mt-5">
          {result && (
            <p
              className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm leading-6 ${
                result.status === "correct"
                  ? "border-[#F05A00]/40 bg-[#FFF2EB] text-[#171717] dark:border-[#F05A00]/30 dark:bg-[#F05A00]/10 dark:text-white"
                  : "border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-100"
              }`}
            >
              {result.status === "correct" && <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#F05A00]" />}
              <span>
                <strong>{result.status === "correct" ? "That's right. " : result.status === "incorrect" ? "Not quite. " : ""}</strong>
                {result.message}
              </span>
            </p>
          )}
        </div>
      </form>
    </section>
  )
}
