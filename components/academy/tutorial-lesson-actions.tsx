"use client"

import * as React from "react"
import { CheckCircle2, Circle, MessageSquare } from "lucide-react"
import { LessonAxelDrawer } from "@/components/learn/lesson-axel-drawer"

interface TutorialLessonActionsProps {
  languageSlug: string
  languageName: string
  lessonSlug: string
  lessonTitle: string
  lessonSummary: string
  lessonContent: string
}

const STORAGE_KEY = "asci_tutorial_completed_v1"
const CHANGE_EVENT = "asci:tutorial-progress-changed"

function subscribeProgress(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(CHANGE_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(CHANGE_EVENT, callback)
  }
}

function readCompletedSet(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return new Set(Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [])
  } catch {
    return new Set()
  }
}

export function TutorialLessonActions({
  languageSlug,
  languageName,
  lessonSlug,
  lessonTitle,
  lessonSummary,
  lessonContent,
}: TutorialLessonActionsProps) {
  const key = `${languageSlug}/${lessonSlug}`
  const completed = React.useSyncExternalStore(
    subscribeProgress,
    () => readCompletedSet().has(key),
    () => false
  )
  const [axelOpen, setAxelOpen] = React.useState(false)

  const toggleCompleted = () => {
    try {
      const set = readCompletedSet()
      if (set.has(key)) set.delete(key)
      else set.add(key)
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)))
      window.dispatchEvent(new Event(CHANGE_EVENT))
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={toggleCompleted}
            aria-pressed={completed}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--ds-radius-md)] border px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] ${
              completed
                ? "border-[var(--ds-success)] bg-[var(--ds-success-soft)] text-[var(--ds-success)]"
                : "border-[var(--ds-border-strong)] bg-[var(--ds-surface)] text-[var(--ds-text)] hover:border-[var(--ds-primary)]"
            }`}
          >
            {completed ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Circle className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{completed ? "Marked complete" : "Mark lesson complete"}</span>
          </button>
          <span className="text-xs text-[var(--ds-text-muted)]">
            Saved in this browser
          </span>
        </div>

        <button
          type="button"
          onClick={() => setAxelOpen(true)}
          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--ds-radius-md)] bg-[var(--ds-primary-soft)] px-4 text-sm font-semibold text-[var(--ds-primary)] transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>Ask Axel</span>
        </button>
      </div>

      <LessonAxelDrawer
        isOpen={axelOpen}
        onClose={() => setAxelOpen(false)}
        moduleTitle={`${languageName} Tutorials`}
        courseTitle={`${languageName} Tutorial Track`}
        lesson={{
          id: key,
          title: lessonTitle,
          sequence_order: 1,
          content_type: "text",
          xp_reward: 0,
          description: lessonSummary,
          content: lessonContent,
        }}
      />
    </>
  )
}
