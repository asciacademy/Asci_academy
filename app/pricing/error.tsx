"use client"

import Link from "next/link"
import { ErrorState } from "@/components/ui/error-state"

export default function PricingError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-[760px] flex-col items-center justify-center px-4 py-16">
      <ErrorState
        title="Could not load pricing"
        description={
          error.message ||
          "We hit an unexpected issue loading plans and terms. Please try again."
        }
        onRetry={reset}
      />
      <Link
        href="/"
        className="mt-6 text-sm font-medium text-[var(--ds-primary)] underline underline-offset-4 hover:opacity-85"
      >
        Back to home
      </Link>
    </main>
  )
}
