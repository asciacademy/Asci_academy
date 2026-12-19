"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, CheckCircle2, ChevronRight, Search, ShieldCheck } from "lucide-react"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { PageHeader } from "@/components/ui/page-header"

export default function VerifyPortalIndexPage() {
  const router = useRouter()
  const [certId, setCertId] = useState("")
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = certId.trim()
    if (!trimmed) {
      setValidationError("Enter a certificate code to verify.")
      return
    }
    setValidationError(null)
    router.push(`/verify/${encodeURIComponent(trimmed)}`)
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />

      <main id="main-content" className="mx-auto w-full max-w-[960px] flex-1 space-y-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">
                Verify certificate
              </span>
            </nav>
          }
          title="Verify a certificate"
          description="Check the authenticity of a course completion certificate issued by ASCI Academy against our live registry."
        />

        <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--ds-radius-md)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">
                Look up a credential code
              </h2>
              <p className="text-sm text-[var(--ds-text-muted)]">
                Enter the unique certificate ID printed on the credential or shared by the graduate.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-xl space-y-2">
            <label htmlFor="verify-code" className="sr-only">
              Certificate ID
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[var(--ds-text-muted)]" aria-hidden="true" />
                <input
                  id="verify-code"
                  type="text"
                  placeholder="Enter certificate code"
                  value={certId}
                  onChange={(e) => {
                    setCertId(e.target.value)
                    if (validationError) setValidationError(null)
                  }}
                  aria-invalid={Boolean(validationError)}
                  className="min-h-11 w-full rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] pl-9 pr-4 font-mono text-sm text-[var(--ds-text)] placeholder:font-sans placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ds-focus-ring)]/20"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-6 text-sm font-semibold text-[var(--ds-primary-fg)] transition-colors hover:bg-[var(--ds-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
              >
                <span>Verify</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {validationError && (
              <p role="alert" className="text-xs font-medium text-[var(--ds-danger)]">
                {validationError}
              </p>
            )}
          </form>
        </section>

        <section className="grid gap-6 border-t border-[var(--ds-border)] pt-8 sm:grid-cols-3">
          <div className="space-y-1.5">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-text)]">
              <CheckCircle2 className="h-4 w-4 text-[var(--ds-success)]" aria-hidden="true" />
              <span>Live registry lookup</span>
            </h3>
            <p className="text-xs leading-5 text-[var(--ds-text-muted)]">
              Checks directly against issued records stored in the ASCI Academy database.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-text)]">
              <CheckCircle2 className="h-4 w-4 text-[var(--ds-success)]" aria-hidden="true" />
              <span>No sample fakes</span>
            </h3>
            <p className="text-xs leading-5 text-[var(--ds-text-muted)]">
              Only real, unrevoked credentials return a confirmed verification status.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-text)]">
              <CheckCircle2 className="h-4 w-4 text-[var(--ds-success)]" aria-hidden="true" />
              <span>Permanent share link</span>
            </h3>
            <p className="text-xs leading-5 text-[var(--ds-text-muted)]">
              Every issued credential has a direct verification URL you can share on resumes.
            </p>
          </div>
        </section>
      </main>

      <UnstopFooter />
    </div>
  )
}
