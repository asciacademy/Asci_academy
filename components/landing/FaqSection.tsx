'use client';

import { useMemo, useState } from 'react';
import { Mail, Plus, Search, X } from 'lucide-react';

const FAQS = [
  {
    q: 'Are the courses really free?',
    a: 'Yes. Every video and reading lesson is free once you sign in, and your progress is saved. On priced courses, an optional one-time Course Pass unlocks the quizzes, coding exercises, PDFs, a 1:1 mentor session and the certificate.',
  },
  {
    q: 'Who writes the courses?',
    a: 'Instructors who applied to teach and were approved by the ASCI team. Every course is reviewed before it is published.',
  },
  {
    q: 'Do I get a certificate?',
    a: 'Yes, with the Course Pass. Finish every lesson, quiz and exercise in the course and the certificate is issued automatically, with a public link anyone can check.',
  },
  {
    q: 'How do live classes and mentor sessions work?',
    a: 'Register for a live class to save a seat; the join link unlocks 10 minutes before it starts. For 1:1 mentoring, pick an open slot and the meeting link reaches you by notification.',
  },
  {
    q: 'Where do the internships and jobs come from?',
    a: 'Two places: listings organisations post on ASCI (each one reviewed by our team), and live listings from public sources such as Remotive, Arbeitnow, Devpost and Codeforces. For those, you apply on the source site.',
  },
  {
    q: 'I want to teach. How do I start?',
    a: 'Open Teach on ASCI, tell us what you would teach and share a sample of your work. Once approved, you can build a course in the studio and submit it for review.',
  },
];

export default function FaqSection() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter(
      (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <section
      id="faq"
      className="cv-section scroll-mt-20 py-16 sm:py-24"
    >
      <div className="hm-container grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="hm-display text-[clamp(2rem,2.8vw+0.8rem,3.25rem)] text-[var(--hm-ink)]">
            Frequently asked questions
          </h2>
          <p className="mt-3 max-w-[380px] text-[15.5px] leading-relaxed text-[var(--hm-ink-2)]">
            Answers on courses, certificates, mentoring, and hiring feeds.
          </p>

          <div className="mt-6">
            <a href="mailto:support@asci.academy" className="hm-btn hm-btn-outline">
              <Mail className="h-4 w-4" strokeWidth={2} aria-hidden />
              Email support
            </a>
          </div>
        </div>

        <div>
          <div className="mb-5">
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <div className="relative flex items-center border-2 border-[var(--hm-ink)] bg-[var(--hm-paper-3)]">
              <Search
                className="pointer-events-none ml-3.5 h-4 w-4 shrink-0 text-[var(--hm-ink-2)]"
                strokeWidth={2}
                aria-hidden
              />
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions"
                className="h-12 w-full bg-transparent px-3 text-[15px] text-[var(--hm-ink)] outline-none placeholder:text-[var(--hm-muted)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear FAQ search"
                  className="mr-2 p-1.5 text-[var(--hm-muted)] hover:text-[var(--hm-ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            {query.trim() !== '' && (
              <p className="mt-2 hm-num text-[12.5px] font-semibold text-[var(--hm-muted)]">
                Showing {filtered.length} of {FAQS.length} questions
              </p>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="hm-box p-8 text-center">
              <p className="text-[15px] font-bold text-[var(--hm-ink)]">
                No matching questions for &ldquo;{query.trim()}&rdquo;
              </p>
              <p className="mt-1.5 text-[14px] text-[var(--hm-ink-2)]">
                Try a different keyword or reach out to our team directly.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="hm-btn hm-btn-outline mt-4"
              >
                Show all questions
              </button>
            </div>
          ) : (
            <div className="hm-box-heavy divide-y-2 divide-[var(--hm-ink)]">
              {filtered.map((f) => (
                <details key={f.q} className="faq group px-5 py-4 sm:px-6 sm:py-5">
                  <summary className="flex cursor-pointer list-none select-none items-center justify-between gap-4 text-[16px] font-bold text-[var(--hm-ink)] [&::-webkit-details-marker]:hidden">
                    <span>{f.q}</span>
                    <Plus
                      className="h-4 w-4 shrink-0 text-[var(--hm-ink)] transition-transform duration-200 group-open:rotate-45 group-open:text-[var(--hm-blue)]"
                      strokeWidth={2}
                      aria-hidden
                    />
                  </summary>
                  <p className="pt-3 text-[14.5px] leading-relaxed text-[var(--hm-ink-2)]">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
