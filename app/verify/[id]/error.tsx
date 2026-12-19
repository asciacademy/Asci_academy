"use client"

import Link from "next/link"
import { ErrorState } from "@/components/ui/error-state"

export default function VerifyDetailError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-[760px] flex-col items-center justify-center px-4 py-16">
      <ErrorState title="Could not verify certificate" description={error.message || "Please try looking up this code again."} onRetry={reset} />
      <Link href="/verify" className="mt-6 text-sm font-medium text-[var(--ds-primary)] underline underline-offset-4">Back to verification portal</Link>
    </main>
  )
}
