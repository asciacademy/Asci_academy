import Link from "next/link"
import { ArrowLeft, ChevronRight } from "lucide-react"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { PageHeader } from "@/components/ui/page-header"
import CallStackDive from "@/components/dsa/call-stack-dive"

export const metadata = {
  title: "Call Stack Visualizer | ASCI Academy",
  description: "Step through recursive factorial execution with playback speed controls and text narration of every frame push and pop.",
}

export default function SandboxCallStackPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />

      <main id="main-content" className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/practice" className="hover:text-[var(--ds-primary)]">Practice</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">Call stack visualizer</span>
            </nav>
          }
          title="How recursion works in memory"
          description="Step forward, backward, or auto-play at your preferred speed. Each step includes a text description announced for assistive technology."
          actions={
            <Link
              href="/practice/dsa"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-xs font-semibold text-[var(--ds-text)] hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to DSA sheet</span>
            </Link>
          }
        />

        <div className="overflow-hidden rounded-[var(--ds-radius-xl)] border border-[var(--ds-border-strong)] shadow-[var(--ds-shadow-md)]">
          <CallStackDive />
        </div>
      </main>

      <UnstopFooter />
    </div>
  )
}
