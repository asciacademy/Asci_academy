"use client"

import React, { useEffect, useState, use } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Certificate } from "@/lib/certificate-types"
import { getCertificateByUniqueIdAction } from "@/app/actions/certificates"
import { CertificateCard } from "@/components/certificate/certificate-card"
import { printCertificate } from "@/lib/print-certificate"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { Skeleton } from "@/components/ui/skeleton"
import {
  AlertCircle,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Hash,
  Printer,
  User,
} from "lucide-react"

export default function VerifyCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id: certId } = use(params)
  const router = useRouter()

  const [certificate, setCertificate] = useState<Certificate | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    let active = true

    async function loadCertificate() {
      setLoading(true)
      setError(null)
      setCertificate(null)

      try {
        const result = await getCertificateByUniqueIdAction(decodeURIComponent(certId))
        if (!active) return
        if (result.success && result.certificate) {
          setCertificate(result.certificate)
        } else {
          setError(
            "No authentic certificate matched this identifier in the ASCI Academy registry. Double-check the code and try again."
          )
        }
      } catch {
        if (!active) return
        setError("Could not reach the verification registry right now. Please try again.")
      } finally {
        if (active) setLoading(false)
      }
    }

    if (certId) void loadCertificate()
    return () => {
      active = false
    }
  }, [certId])

  const handleCopyLink = async () => {
    if (typeof window === "undefined") return
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    if (trimmed) router.push(`/verify/${encodeURIComponent(trimmed)}`)
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)] print:min-h-0 print:bg-transparent">
      <div className="print:hidden">
        <UnifiedNavbar />
      </div>

      <main id="main-content" className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-[var(--ds-text-muted)] print:hidden">
          <Link href="/" className="hover:text-[var(--ds-primary)]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/verify" className="hover:text-[var(--ds-primary)]">
            Verify
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="truncate font-mono text-xs text-[var(--ds-text)]">
            {decodeURIComponent(certId)}
          </span>
        </nav>

        {loading ? (
          <div className="space-y-4 py-10">
            <Skeleton className="h-28 w-full" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        ) : error || !certificate ? (
          <div className="mx-auto max-w-xl rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-8 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-[var(--ds-radius-lg)] bg-[var(--ds-danger-soft)] text-[var(--ds-danger)]">
              <AlertCircle className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="mt-4 font-display text-2xl font-bold text-[var(--ds-text)]">
              Certificate not found
            </h1>
            <p className="mt-2 text-sm leading-6 text-[var(--ds-text-muted)]">
              {error || "The requested identifier did not match any record in our registry."}
            </p>

            <form onSubmit={handleLookup} className="mt-6 flex flex-col gap-2 sm:flex-row">
              <label htmlFor="retry-cert-id" className="sr-only">
                Certificate ID
              </label>
              <input
                id="retry-cert-id"
                type="text"
                placeholder="Try another certificate code"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="min-h-11 flex-1 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3.5 font-mono text-sm text-[var(--ds-text)] placeholder:font-sans placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-primary)] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-5 text-sm font-semibold text-[var(--ds-primary-fg)] hover:bg-[var(--ds-primary-hover)]"
              >
                Verify
              </button>
            </form>

            <div className="mt-6">
              <Link href="/verify" className="text-sm font-medium text-[var(--ds-primary)] hover:underline">
                Back to verification portal
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6 print:space-y-0">
            <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-success)]/40 bg-[var(--ds-success-soft)] p-6 print:hidden">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <div className="space-y-1">
                    <h1 className="font-display text-2xl font-bold text-[var(--ds-text)]">
                      Verified credential
                    </h1>
                    <p className="text-sm text-[var(--ds-text-muted)]">
                      Registered in the ASCI Academy credential database.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3.5 text-xs font-semibold text-[var(--ds-text)] hover:border-[var(--ds-primary)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--ds-success)]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy link
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => printCertificate(certificate.certificate_id)}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-4 text-xs font-semibold text-[var(--ds-primary-fg)] hover:bg-[var(--ds-primary-hover)]"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    Print / Save PDF
                  </button>
                </div>
              </div>
            </section>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 print:hidden">
              <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4">
                <p className="flex items-center gap-1.5 text-xs text-[var(--ds-text-muted)]">
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  Recipient
                </p>
                <p className="mt-1 truncate text-base font-semibold text-[var(--ds-text)]">
                  {certificate.recipient_name}
                </p>
              </div>
              <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4">
                <p className="flex items-center gap-1.5 text-xs text-[var(--ds-text-muted)]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Course
                </p>
                <p className="mt-1 truncate text-base font-semibold text-[var(--ds-text)]">
                  {certificate.course_title}
                </p>
              </div>
              <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4">
                <p className="flex items-center gap-1.5 text-xs text-[var(--ds-text-muted)]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Issued
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--ds-text)]">
                  {new Date(certificate.issued_at).toLocaleDateString("en-IN", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4">
                <p className="flex items-center gap-1.5 text-xs text-[var(--ds-text-muted)]">
                  <Hash className="h-3.5 w-3.5" aria-hidden="true" />
                  Serial
                </p>
                <p className="mt-1 truncate font-mono text-xs font-semibold text-[var(--ds-primary)]">
                  {certificate.certificate_id}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[#0F172A] p-4 sm:p-8 print:border-0 print:bg-transparent print:p-0">
              <div className="flex justify-center">
                <CertificateCard certificate={certificate} />
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="print:hidden">
        <UnstopFooter />
      </div>
    </div>
  )
}
