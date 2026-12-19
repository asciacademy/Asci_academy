"use client"

import Link from "next/link"
import { ErrorState } from "@/components/ui/error-state"

export default function LessonError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-[760px] flex-col items-center justify-center px-4 py-16">
      <ErrorState
        title="Could not load lesson"
        description={error.message || "We hit an unexpected issue loading this lesson."}
        onRetry={reset}
      />
      <Link href="/courses" className="mt-6 text-sm font-medium text-[var(--ds-primary)] underline underline-offset-4">
        Back to courses
      </Link>
    </main>
  )
}
