import Link from "next/link"
import { ChevronDown } from "lucide-react"

const FAQ_ITEMS = [
  {
    q: "Are courses and tutorials free to read?",
    a: "Yes. Every tutorial lesson and core course reading is free. On priced courses, an optional one-time Course Pass unlocks graded checks, downloadable resources, and a completion certificate.",
  },
  {
    q: "How is a Course Pass different from Pro or Mentorship?",
    a: "A Course Pass is a one-time payment for a single course with no recurring renewal. Pro and Mentorship are subscriptions (monthly or annual) that cover the full platform problem set, interactive labs, and — on Mentorship — 1-on-1 code reviews and mock interviews.",
  },
  {
    q: "How do code runners work in the browser?",
    a: "JavaScript runs in an isolated Web Worker. Python runs via real Pyodide inside a Web Worker with a hard timeout (no JavaScript transpilation fallback). Java exercises are currently offered in read-and-predict mode until a hosted judge is enabled.",
  },
  {
    q: "Where do internships, jobs, and hackathons come from?",
    a: "Opportunities come from two sources: employer posts reviewed on ASCI Academy, and live public feeds such as Remotive, Arbeitnow, Devpost, and Codeforces. Public-feed items link directly to the source site where you apply.",
  },
  {
    q: "How do renewals and refunds work?",
    a: "Subscriptions renew automatically at the end of each billing cycle until cancelled from your account settings. You keep access through the end of the paid period. Refund terms are published on the Refund Policy page.",
  },
  {
    q: "How can someone verify a certificate?",
    a: "Every issued certificate includes a unique code that anyone can look up on the public verification page at /verify.",
  },
]

export function HomeFaq() {
  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item) => (
        <details
          key={item.q}
          className="group rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-canvas)] px-5 py-1 transition-colors open:border-[#93C5FD] open:bg-[var(--ds-surface)]"
        >
          <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 py-3 text-left text-[15px] font-semibold text-[var(--ds-heading)] transition-colors hover:text-[var(--ds-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-[var(--ds-primary)] transition-transform duration-150 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-[68ch] pb-4 text-sm leading-6 text-[var(--ds-text-muted)]">
            {item.a}
            {item.q.includes("renewals") && (
              <>
                {" "}
                <Link
                  href="/legal/refunds"
                  className="font-medium text-[var(--ds-primary)] underline underline-offset-2 hover:opacity-85"
                >
                  Read Refund Policy
                </Link>
                .
              </>
            )}
          </p>
        </details>
      ))}
    </div>
  )
}
