import Link from "next/link"
import { ArrowLeft, ReceiptText } from "lucide-react"
import PublicShell from "@/components/learn/PublicShell"
import { Breadcrumbs, PaperCard, SectionHeading } from "@/components/tactile"

export const metadata = {
  title: "Refund Policy | ASCI Academy",
  description: "Refund and cancellation terms for ASCI Academy Course Passes and subscriptions.",
}

export default function RefundPolicyPage() {
  return (
    <PublicShell>
      <div className="mx-auto max-w-4xl space-y-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Legal" }, { label: "Refund Policy" }]} />

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#4A5568] transition-colors hover:text-[#0D6EFD]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>

          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-semibold text-[#334155]">
              <ReceiptText className="h-3.5 w-3.5 text-[#0D6EFD]" /> Billing
            </span>
            <SectionHeading
              title="Refund Policy"
              subtitle="Clear cancellation and refund guidance for ASCI Academy purchases."
            />
          </div>
        </div>

        <PaperCard className="space-y-4 p-6 text-[15px] leading-relaxed text-[#334155]">
          <p>
            Subscriptions can be cancelled from your billing settings at any time to prevent renewal for future billing periods.
          </p>
          <p>
            For refund requests on one-time Course Passes, duplicate charges, or verified payment issues, please submit your order ID through the{" "}
            <Link href="/contact" className="font-semibold text-[#0D6EFD] underline underline-offset-2">
              contact page
            </Link>
            . Approved refunds are processed back to the original payment method.
          </p>
        </PaperCard>
      </div>
    </PublicShell>
  )
}
