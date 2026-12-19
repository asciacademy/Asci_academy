"use client"

import { useId, useState } from "react"
import { CheckCircle2, Lightbulb } from "lucide-react"
import { checkTutorialAnswer, type SelfCheckResult, type TutorialSelfCheck as SelfCheck } from "@/lib/academy/tutorials-types"

export function TutorialSelfCheck({ check }: { check: SelfCheck }) {
  const id = useId()
  const [selected, setSelected] = useState<number | null>(null)
  const [result, setResult] = useState<SelfCheckResult | null>(null)

  return (
    <section
      id="self-check"
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 sm:p-6"
    >
      <h2 id={`${id}-title`} className="flex items-center gap-2 font-display text-xl font-bold text-[var(--ds-text)]">
        <Lightbulb aria-hidden="true" className="h-5 w-5 text-[var(--ds-primary)]" />
        Check your understanding
      </h2>
      <p className="mt-1.5 text-sm text-[var(--ds-text-muted)]">
        A quick, ungraded self-check. Your answer stays on this page and is not saved as course credit.
      </p>
      <form
        className="mt-5"
        onSubmit={(event) => {
          event.preventDefault()
          setResult(checkTutorialAnswer(check, selected))
        }}
      >
        <fieldset aria-describedby={result ? `${id}-feedback` : undefined}>
          <legend className="mb-3 font-medium leading-6 text-[var(--ds-text)]">
            {check.question}
          </legend>
          <div className="space-y-2">
            {check.options.map((option, index) => (
              <label
                key={option.label}
                className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-[var(--ds-radius-md)] border px-3.5 py-2.5 text-sm leading-6 transition-colors ${
                  selected === index
                    ? "border-[var(--ds-primary)] bg-[var(--ds-primary-soft)]"
                    : "border-[var(--ds-border)] bg-[var(--ds-canvas)] hover:border-[var(--ds-border-strong)]"
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-answer`}
                  value={index}
                  checked={selected === index}
                  onChange={() => {
                    setSelected(index)
                    setResult(null)
                  }}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--ds-primary)]"
                />
                <span className="text-[var(--ds-text)]">{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="submit"
            className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-4 text-sm font-semibold text-[var(--ds-primary-fg)] transition-colors hover:bg-[var(--ds-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
          >
            Check answer
          </button>
          {(selected !== null || result) && (
            <button
              type="button"
              onClick={() => {
                setSelected(null)
                setResult(null)
              }}
              className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-sm font-medium text-[var(--ds-text)] hover:border-[var(--ds-primary)]"
            >
              Reset
            </button>
          )}
        </div>
        <div role="status" aria-live="polite" aria-atomic="true" id={`${id}-feedback`} className="mt-4">
          {result && (
            <p
              className={`flex items-start gap-2.5 rounded-[var(--ds-radius-md)] border p-3.5 text-sm leading-6 ${
                result.status === "correct"
                  ? "border-[var(--ds-success)]/40 bg-[var(--ds-success-soft)] text-[var(--ds-text)]"
                  : "border-[#F59E0B] bg-[#F59E0B]/15 text-[var(--ds-text)]"
              }`}
            >
              {result.status === "correct" && (
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" />
              )}
              <span>
                <strong>
                  {result.status === "correct"
                    ? "Correct. "
                    : result.status === "incorrect"
                      ? "Not quite. "
                      : ""}
                </strong>
                {result.message}
              </span>
            </p>
          )}
        </div>
      </form>
    </section>
  )
}
