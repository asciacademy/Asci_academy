import Link from 'next/link';
import { Check } from 'lucide-react';
import { paymentsEnabled } from '@/lib/payments';

const FREE = [
  'Every video and reading lesson',
  'Progress tracking across courses',
  'Free live classes',
  'Community and Careers',
];
const PASS = [
  'Quizzes for the course',
  'Downloadable PDFs',
  'Coding problems',
  'One 1:1 mentor session',
  'Certificate when you finish',
];

export default function PassSection() {
  return (
    <section id="pass" className="cv-section scroll-mt-20 border-t-[3px] border-[var(--hm-ink)] py-16 sm:py-24">
      <div className="hm-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="hm-display text-[clamp(2rem,2.8vw+0.8rem,3.25rem)] text-[var(--hm-ink)]">
              Learning is free. Pay only for proof.
            </h2>
            <p className="mt-3 max-w-[54ch] text-[16px] leading-relaxed text-[var(--hm-ink-2)]">
              No subscriptions or recurring fees. Priced courses offer an optional one-time Course Pass for assessments and certification.
            </p>
          </div>
          <p className="text-[14px] font-bold text-[var(--hm-ink-2)]">
            No subscriptions, one-time per course
          </p>
        </div>

        {/* Ruled 2-Column Prospectus Comparison Sheet */}
        <div className="mt-10 grid border-[3px] border-[var(--hm-ink)] bg-[var(--hm-paper-3)] divide-y-[3px] divide-[var(--hm-ink)] md:grid-cols-2 md:divide-x-[3px] md:divide-y-0">
          {/* Free Tier */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--hm-ink)] pb-4">
                <h3 className="hm-display text-[20px] text-[var(--hm-ink)]">Open access</h3>
                <span className="hm-fill-yellow border border-[var(--hm-ink)] px-2.5 py-0.5 text-[12.5px] font-bold">
                  Free
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2.5">
                <p className="hm-num text-[48px] text-[var(--hm-ink)]">₹0</p>
                <span className="text-[14px] font-semibold text-[var(--hm-muted)]">forever</span>
              </div>
              <p className="mt-2 text-[14.5px] text-[var(--hm-ink-2)]">
                For everyone, forever. Start learning immediately.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[var(--hm-rule)] pt-5">
                {FREE.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[15px] text-[var(--hm-ink)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--hm-ink)]" strokeWidth={2.25} aria-hidden />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/courses" className="hm-btn hm-btn-outline mt-8 w-full">
              Browse free courses
            </Link>
          </div>

          {/* Course Pass */}
          <div className="flex flex-col justify-between bg-white p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--hm-ink)] pb-4">
                <h3 className="hm-display text-[20px] text-[var(--hm-ink)]">Course Pass</h3>
                <span className="hm-fill-blue border border-[var(--hm-ink)] px-2.5 py-0.5 text-[12.5px] font-bold">
                  {paymentsEnabled ? 'Optional' : 'Coming soon'}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2.5">
                <p className="hm-display text-[38px] leading-none text-[var(--hm-ink)] sm:text-[44px]">
                  Per course
                </p>
                <span className="text-[14px] font-semibold text-[var(--hm-muted)]">one-time</span>
              </div>
              <p className="mt-2 text-[14.5px] text-[var(--hm-ink-2)]">
                One-time access, set per course. No recurring fees.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[var(--hm-rule)] pt-5">
                {PASS.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[15px] text-[var(--hm-ink)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--hm-blue)]" strokeWidth={2.25} aria-hidden />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/courses" className="hm-btn hm-btn-ink mt-8 w-full">
              Explore courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
