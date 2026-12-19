import Link from "next/link"
import { ChevronRight } from "lucide-react"
import PublicShell from "@/components/learn/PublicShell"
import { PageHeader } from "@/components/ui/page-header"

export const metadata = {
  title: "Refund Policy | ASCI Academy",
  description: "Refund and cancellation terms for ASCI Academy Course Passes and subscriptions.",
}

export default function RefundPolicyPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-[780px] space-y-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">Refund Policy</span>
            </nav>
          }
          title="Refund Policy"
          description="Clear cancellation and refund guidance for ASCI Academy Course Passes and subscriptions."
        />

        <article className="space-y-6 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 text-[15px] leading-7 text-[var(--ds-text)] sm:p-8">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">Subscriptions</h2>
            <p className="max-w-[68ch] text-[var(--ds-text-muted)]">
              Pro and Mentorship subscriptions renew automatically until cancelled. You can cancel from your billing settings at any time to prevent future charges; access remains active until the end of the current paid period.
            </p>
          </section>
          <section className="space-y-2 border-t border-[var(--ds-border)] pt-5">
            <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">Course Passes &amp; Refund Requests</h2>
            <p className="max-w-[68ch] text-[var(--ds-text-muted)]">
              For refund requests on one-time Course Passes, duplicate charges, or verified payment issues, submit your order ID through the{" "}
              <Link href="/contact" className="font-medium text-[var(--ds-primary)] underline underline-offset-2">
                contact page
              </Link>
              . Approved refunds are processed back to the original payment method.
            </p>
          </section>
        </article>
      </div>
    </PublicShell>
  )
}
