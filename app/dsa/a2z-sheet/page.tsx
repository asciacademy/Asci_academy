import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { PageHeader } from "@/components/ui/page-header"
import { A2ZSheetViewer } from "@/components/dsa/a2z-sheet-viewer"

export const metadata: Metadata = {
  title: "474 DSA Sheet — ASCI A2Z Track | ASCI Academy",
  description:
    "Structured 18-step Data Structures and Algorithms track with 474 curated problems, search, topic/difficulty/status filters, and browser progress tracking.",
}

export default function AsciA2ZSheetPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />

      <main id="main-content" className="mx-auto w-full max-w-[1240px] flex-1 space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/practice" className="hover:text-[var(--ds-primary)]">Practice</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">474 DSA Sheet</span>
            </nav>
          }
          title="474 DSA Sheet"
          description="18 structured steps covering arrays, binary search, trees, graphs, and dynamic programming. Only expanded steps render problem rows so navigation stays fast."
          actions={
            <Link
              href="/sandbox/call-stack"
              className="inline-flex min-h-10 items-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-xs font-semibold text-[var(--ds-text)] hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"
            >
              Recursion visualizer
            </Link>
          }
        />

        <A2ZSheetViewer />
      </main>

      <UnstopFooter />
    </div>
  )
}
