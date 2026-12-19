"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Check, ChevronDown, Minus } from "lucide-react"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { PageHeader } from "@/components/ui/page-header"
import { Badge } from "@/components/ui/badge"

type Plan = "pro" | "mentorship"
type BillingCycle = "monthly" | "annual"

const PLAN_PRICES: Record<
  Plan,
  { monthly: number; annualTotal: number; annualPerMonth: number; annualSavings: number }
> = {
  pro: {
    monthly: 1999,
    annualTotal: 17988,
    annualPerMonth: 1499,
    annualSavings: 6000,
  },
  mentorship: {
    monthly: 5999,
    annualTotal: 53988,
    annualPerMonth: 4499,
    annualSavings: 18000,
  },
}

type CellValue = boolean | string

interface ComparisonRow {
  label: string
  free: CellValue
  pass: CellValue
  pro: CellValue
  mentorship: CellValue
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "Tutorial library & course readings",
    free: true,
    pass: true,
    pro: true,
    mentorship: true,
  },
  {
    label: "Starter coding problems (JS & Python workers)",
    free: true,
    pass: true,
    pro: true,
    mentorship: true,
  },
  {
    label: "Graded quizzes, PDFs & course exercises",
    free: false,
    pass: "1 course",
    pro: "All courses",
    mentorship: "All courses",
  },
  {
    label: "Verifiable completion certificate",
    free: false,
    pass: "1 course",
    pro: true,
    mentorship: true,
  },
  {
    label: "Full 474 DSA sheet & visualizers",
    free: false,
    pass: false,
    pro: true,
    mentorship: true,
  },
  {
    label: "1-on-1 code reviews & mock interviews",
    free: false,
    pass: false,
    pro: false,
    mentorship: "Weekly",
  },
  {
    label: "Resume reviews & feedback",
    free: false,
    pass: false,
    pro: false,
    mentorship: true,
  },
  {
    label: "Billing model",
    free: "₹0",
    pass: "One-time",
    pro: "Subscription",
    mentorship: "Subscription",
  },
  {
    label: "Auto-renewal",
    free: "None",
    pass: "None",
    pro: "Yes (cancel anytime)",
    mentorship: "Yes (cancel anytime)",
  },
]

const PRICING_FAQS = [
  {
    q: "How do online payments work?",
    a: "Checkout uses Razorpay (UPI, cards, and netbanking) or manual UPI QR submission. Manual UTR submissions stay pending until reviewed and approved by an administrator.",
  },
  {
    q: "Does a Course Pass renew automatically?",
    a: "No. A Course Pass is a one-time payment for a single course with no recurring charges.",
  },
  {
    q: "Can I cancel a Pro or Mentorship subscription?",
    a: "Yes. You can cancel subscription renewal from your account settings at any time. Access remains active until the end of your current paid period.",
  },
  {
    q: "What is the refund policy?",
    a: "Eligible refunds are processed according to our Refund Policy. Review the exact window and steps before purchasing.",
  },
  {
    q: "How does Java code execution work right now?",
    a: "JavaScript runs in an isolated Web Worker and Python runs via real Pyodide inside a Web Worker. Java exercises currently run in read-and-predict mode until a hosted judge is enabled.",
  },
]

function ComparisonCell({ value }: { value: CellValue }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center text-[var(--ds-success)]">
        <Check className="h-4 w-4" aria-label="Included" />
      </span>
    )
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center text-[var(--ds-text-muted)]">
        <Minus className="h-4 w-4" aria-label="Not included" />
      </span>
    )
  }
  return <span className="text-xs font-medium text-[var(--ds-text)]">{value}</span>
}

export default function PricingPage() {
  const router = useRouter()
  const [billingCycle, setBillingCycle] = React.useState<BillingCycle>("monthly")

  const handleSelectPlan = (plan: Plan) => {
    router.push(`/checkout?plan=${plan}&billing=${billingCycle}`)
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />

      <main id="main-content" className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <PageHeader
          title="Clear pricing, no surprise renewals"
          description="Core lessons and tutorials are free. Buy a one-time Course Pass for a single course, or choose Pro or Mentorship for full practice access."
          actions={
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex items-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] p-1"
            >
              <button
                type="button"
                aria-pressed={billingCycle === "monthly"}
                onClick={() => setBillingCycle("monthly")}
                className={`min-h-9 cursor-pointer rounded-[6px] px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] ${
                  billingCycle === "monthly"
                    ? "bg-[var(--ds-primary)] text-[var(--ds-primary-fg)]"
                    : "text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={billingCycle === "annual"}
                onClick={() => setBillingCycle("annual")}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[6px] px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] ${
                  billingCycle === "annual"
                    ? "bg-[var(--ds-primary)] text-[var(--ds-primary-fg)]"
                    : "text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]"
                }`}
              >
                <span>Annual</span>
                <span className="rounded-[4px] bg-[#F59E0B] px-1.5 py-0.5 text-[11px] font-semibold text-[#0F172A]">
                  Save 25%
                </span>
              </button>
            </div>
          }
        />

        {/* Plan Options */}
        <section
          aria-labelledby="plans-heading"
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4"
        >
          <h2 id="plans-heading" className="sr-only">
            Available plans
          </h2>

          {/* Free */}
          <div className="flex flex-col justify-between rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--ds-text)]">Free</h3>
                <p className="mt-1 text-sm text-[var(--ds-text-muted)]">
                  Start learning fundamentals with no payment details required.
                </p>
              </div>
              <div className="font-display text-3xl font-bold text-[var(--ds-text)]">
                ₹0 <span className="font-sans text-sm font-normal text-[var(--ds-text-muted)]">/ forever</span>
              </div>
              <ul className="space-y-2.5 border-t border-[var(--ds-border)] pt-4 text-sm text-[var(--ds-text-muted)]">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>All tutorials &amp; core course readings</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>Browser JS &amp; Python starter sandbox</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>Browse live opportunities</span>
                </li>
              </ul>
            </div>
            <Link
              href="/auth/signup"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-sm font-semibold text-[var(--ds-text)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
            >
              Start free
            </Link>
          </div>

          {/* Course Pass */}
          <div className="flex flex-col justify-between rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--ds-text)]">Course Pass</h3>
                <p className="mt-1 text-sm text-[var(--ds-text-muted)]">
                  Optional one-time unlock for a single priced course.
                </p>
              </div>
              <div className="font-display text-3xl font-bold text-[var(--ds-text)]">
                Per course
                <span className="block font-sans text-xs font-normal text-[var(--ds-text-muted)]">
                  One-time payment · no auto-renewal
                </span>
              </div>
              <ul className="space-y-2.5 border-t border-[var(--ds-border)] pt-4 text-sm text-[var(--ds-text-muted)]">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>Graded quizzes &amp; course exercises</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>Downloadable PDFs for that course</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>Verifiable completion certificate</span>
                </li>
              </ul>
            </div>
            <Link
              href="/courses"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-sm font-semibold text-[var(--ds-text)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
            >
              Browse courses
            </Link>
          </div>

          {/* Pro */}
          <div className="flex flex-col justify-between rounded-[var(--ds-radius-lg)] border-2 border-[var(--ds-primary)] bg-[var(--ds-surface)] p-6">
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[var(--ds-text)]">Pro Learner</h3>
                  <Badge variant="default">Popular</Badge>
                </div>
                <p className="mt-1 text-sm text-[var(--ds-text-muted)]">
                  Full practice library, interactive labs, and certificates across all courses.
                </p>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-[var(--ds-text)]">
                  ₹{billingCycle === "annual" ? PLAN_PRICES.pro.annualPerMonth.toLocaleString("en-IN") : PLAN_PRICES.pro.monthly.toLocaleString("en-IN")}
                  <span className="font-sans text-sm font-normal text-[var(--ds-text-muted)]"> / month</span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--ds-text-muted)]">
                  {billingCycle === "annual"
                    ? `Billed ₹${PLAN_PRICES.pro.annualTotal.toLocaleString("en-IN")}/year — save ₹${PLAN_PRICES.pro.annualSavings.toLocaleString("en-IN")}`
                    : "Billed monthly · renews until cancelled"}
                </p>
              </div>
              <ul className="space-y-2.5 border-t border-[var(--ds-border)] pt-4 text-sm text-[var(--ds-text-muted)]">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>Full 474 DSA sheet &amp; step solutions</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>JS &amp; Python runners + visualizers</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>All course quizzes &amp; certificates</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan("pro")}
              className="mt-6 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-4 text-sm font-semibold text-[var(--ds-primary-fg)] transition-colors hover:bg-[var(--ds-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
            >
              <span>Choose Pro</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Mentorship */}
          <div className="flex flex-col justify-between rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--ds-text)]">Mentorship</h3>
                <p className="mt-1 text-sm text-[var(--ds-text-muted)]">
                  Everything in Pro with direct feedback for interviews and career moves.
                </p>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-[var(--ds-text)]">
                  ₹{billingCycle === "annual" ? PLAN_PRICES.mentorship.annualPerMonth.toLocaleString("en-IN") : PLAN_PRICES.mentorship.monthly.toLocaleString("en-IN")}
                  <span className="font-sans text-sm font-normal text-[var(--ds-text-muted)]"> / month</span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--ds-text-muted)]">
                  {billingCycle === "annual"
                    ? `Billed ₹${PLAN_PRICES.mentorship.annualTotal.toLocaleString("en-IN")}/year — save ₹${PLAN_PRICES.mentorship.annualSavings.toLocaleString("en-IN")}`
                    : "Billed monthly · renews until cancelled"}
                </p>
              </div>
              <ul className="space-y-2.5 border-t border-[var(--ds-border)] pt-4 text-sm text-[var(--ds-text-muted)]">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>Everything in Pro Learner</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>Weekly 1-on-1 code reviews</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ds-success)]" aria-hidden="true" />
                  <span>Mock interviews &amp; resume feedback</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan("mentorship")}
              className="mt-6 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--ds-radius-md)] border border-[var(--ds-primary)] bg-[var(--ds-surface)] px-4 text-sm font-semibold text-[var(--ds-primary)] transition-colors hover:bg-[var(--ds-primary-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
            >
              <span>Choose Mentorship</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Side-by-Side Comparison */}
        <section aria-labelledby="compare-heading" className="mt-14">
          <h2 id="compare-heading" className="font-display text-2xl font-bold text-[var(--ds-text)]">
            Side-by-side comparison
          </h2>
          <div className="mt-4 overflow-x-auto rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[var(--ds-border)] bg-[var(--ds-canvas)] text-xs font-semibold text-[var(--ds-text-muted)]">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3 text-center">Free</th>
                  <th className="px-4 py-3 text-center">Course Pass</th>
                  <th className="px-4 py-3 text-center text-[var(--ds-primary)]">Pro Learner</th>
                  <th className="px-4 py-3 text-center">Mentorship</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ds-border)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label}>
                    <td className="px-4 py-3 font-medium text-[var(--ds-text)]">{row.label}</td>
                    <td className="px-4 py-3 text-center">
                      <ComparisonCell value={row.free} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ComparisonCell value={row.pass} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ComparisonCell value={row.pro} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ComparisonCell value={row.mentorship} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Renewal & Refund Terms */}
        <section
          aria-labelledby="terms-heading"
          className="mt-12 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 sm:p-8"
        >
          <h2 id="terms-heading" className="font-display text-xl font-bold text-[var(--ds-text)]">
            Renewal &amp; refund terms
          </h2>
          <div className="mt-4 grid gap-6 text-sm leading-6 text-[var(--ds-text-muted)] md:grid-cols-2">
            <div className="space-y-1.5">
              <h3 className="font-semibold text-[var(--ds-text)]">Billing and renewal</h3>
              <p>
                Course Passes are one-time charges with no recurring billing. Pro and Mentorship subscriptions renew automatically at the end of each billing cycle (monthly or annual) until you cancel from account settings. Cancelling stops future charges while keeping access through the paid period.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-semibold text-[var(--ds-text)]">Refunds and UTR verification</h3>
              <p>
                Refund eligibility and request steps are defined in our{" "}
                <Link
                  href="/legal/refunds"
                  className="font-medium text-[var(--ds-primary)] underline underline-offset-2"
                >
                  Refund Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/legal/terms"
                  className="font-medium text-[var(--ds-primary)] underline underline-offset-2"
                >
                  Terms of Service
                </Link>
                . Manual UPI/UTR transfers remain pending until verified by an administrator; reused UTR references are rejected.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="pricing-faq-heading" className="mt-14 max-w-[780px]">
          <h2 id="pricing-faq-heading" className="font-display text-2xl font-bold text-[var(--ds-text)]">
            Questions about pricing
          </h2>
          <div className="mt-4 divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)]">
            {PRICING_FAQS.map((item) => (
              <details key={item.q} className="group py-1">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-left text-[15px] font-medium text-[var(--ds-text)] hover:text-[var(--ds-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[var(--ds-text-muted)] transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-4 text-sm leading-6 text-[var(--ds-text-muted)]">
                  {item.a}{" "}
                  {item.q.includes("refund policy") && (
                    <Link
                      href="/legal/refunds"
                      className="font-medium text-[var(--ds-primary)] underline underline-offset-2"
                    >
                      Open Refund Policy
                    </Link>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <UnstopFooter />
    </div>
  )
}
