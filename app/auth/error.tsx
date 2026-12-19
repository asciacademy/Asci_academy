"use client"

import Link from "next/link"
import { ErrorState } from "@/components/ui/error-state"

export default function AuthError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-[760px] flex-col items-center justify-center px-4 py-16">
      <ErrorState title="Sign-in issue" description={error.message || "We hit an unexpected issue during authentication."} onRetry={reset} />
      <Link href="/auth/login" className="mt-6 text-sm font-medium text-[var(--ds-primary)] underline underline-offset-4">Return to sign in</Link>
    </main>
  )
}
