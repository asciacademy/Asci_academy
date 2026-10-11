"use client"

import { useState, useEffect, useCallback } from "react"
import { isRunnableLanguage, type RunStatus } from "@/lib/dsa/code-runner"

export interface SubmissionEntry {
  id: string
  problemId: string
  problemTitle: string
  problemSlug: string
  difficulty: "Easy" | "Medium" | "Hard"
  rating: number
  language: "javascript" | "typescript" | "python" | "java" | "cpp"
  status: RunStatus | "MEMORY_LIMIT_EXCEEDED"
  runtimeMs: number | null
  memoryMB: number | null
  testsPassed: number
  totalTests: number
  timestamp: string
  codeSnippet?: string
}

const STORAGE_KEY = "asci_submissions_v1"
const SUBMISSIONS_CHANGED_EVENT = "asci:submissions:changed"
const LEGACY_DEMO_IDS = new Set(["sub-101", "sub-102", "sub-103", "sub-104", "sub-105", "sub-106"])

/** Historical unsupported runs were never executed and cannot count as accepted. */
export function normalizeSubmission<T extends Pick<SubmissionEntry, "language" | "status" | "runtimeMs" | "memoryMB" | "testsPassed">>(sub: T): T {
  return isRunnableLanguage(sub.language) ? sub : {
    ...sub, status: "UNSUPPORTED_LANGUAGE", runtimeMs: null, memoryMB: null, testsPassed: 0,
  }
}

function getStoredSubmissions(): SubmissionEntry[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: SubmissionEntry[] = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const normalized = parsed.filter(sub => !LEGACY_DEMO_IDS.has(sub.id)).map(normalizeSubmission)
    if (JSON.stringify(normalized) !== raw) localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
    return normalized
  } catch { return [] }
}

export function saveSubmission(sub: Omit<SubmissionEntry, "id" | "timestamp">): SubmissionEntry {
  const newEntry: SubmissionEntry = normalizeSubmission({
    ...sub, id: `sub-${Date.now()}`, timestamp: new Date().toISOString(),
  })
  // Unavailable execution is feedback, not a submission or an achievement event.
  if (newEntry.status === "UNSUPPORTED_LANGUAGE" || newEntry.status === "EXECUTION_UNAVAILABLE") return newEntry
  const updated = [newEntry, ...getStoredSubmissions()].slice(0, 100)
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      window.dispatchEvent(new CustomEvent(SUBMISSIONS_CHANGED_EVENT, { detail: newEntry }))
    } catch (error) { console.warn("Error saving submission:", error) }
  }
  return newEntry
}

export function useSubmissions() {
  const [submissions, setSubmissions] = useState<SubmissionEntry[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const reload = useCallback(() => { setSubmissions(getStoredSubmissions()) }, [])
  useEffect(() => {
    // Storage is the external source of truth, and other tabs can change it.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reload()
    setIsLoaded(true)
    const handleUpdate = () => reload()
    window.addEventListener(SUBMISSIONS_CHANGED_EVENT, handleUpdate)
    window.addEventListener("storage", handleUpdate)
    return () => {
      window.removeEventListener(SUBMISSIONS_CHANGED_EVENT, handleUpdate)
      window.removeEventListener("storage", handleUpdate)
    }
  }, [reload])
  const acceptedCount = submissions.filter(sub => sub.status === "ACCEPTED").length
  const stats = {
    totalSubmissions: submissions.length,
    acceptedCount,
    acceptanceRate: submissions.length ? Math.round(acceptedCount / submissions.length * 100) : 0,
    recentAcceptedStreak: (() => {
      let count = 0
      for (const sub of submissions) { if (sub.status === "ACCEPTED") count++; else break }
      return count
    })(),
  }
  return { submissions, isLoaded, stats, recordSubmission: saveSubmission, reload }
}
