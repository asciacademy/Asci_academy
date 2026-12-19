'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, Search, X } from 'lucide-react';
import {
  AnimatedMetricValue,
  SmoothAccordionItem,
} from '@/components/motion/EmilMotion';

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

export default function ImpactAndFaqSection({
  courseCount,
  pathCount,
  languageCount = 14,
  listingCount,
}: {
  courseCount: number;
  pathCount: number;
  languageCount?: number;
  listingCount: number;
}) {
  const [query, setQuery] = useState('');
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQS[0].q);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [query]);

  const metrics = [
    { label: 'Core lessons', value: 'Free' },
    { label: 'Published courses', value: courseCount > 0 ? `${courseCount}` : 'Self-paced' },
    { label: 'Language tracks', value: `${languageCount}` },
    { label: 'Learning paths', value: pathCount > 0 ? `${pathCount}` : 'Guided' },
    { label: 'Open listings', value: listingCount > 0 ? `${listingCount}` : 'Live' },
  ];

  return (
    <section id="faq" className="scroll-mt-20 border-t border-[#E2E8F0] bg-white py-16 sm:py-20">
      <div className="us-container space-y-16">
        <div className="grid grid-cols-2 gap-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-6 sm:grid-cols-3 lg:grid-cols-5">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className="text-[12.5px] font-medium text-[#475569]">{m.label}</p>
              <p className="mt-1 whitespace-nowrap font-mono text-[19px] font-semibold tabular-nums tracking-tight text-[#0D6EFD] sm:text-[22px]">
                <AnimatedMetricValue value={m.value} />
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-display text-[24px] font-bold tracking-[-0.028em] text-[#0F172A] sm:text-[30px]">
              Frequently asked questions
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
              Answers on free lessons, optional Course Passes, 1:1 mentors, and live feeds.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="mailto:support@asci.academy"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 text-[13px] font-semibold text-[#0F172A] transition-[border-color,color,transform] duration-150 hover:border-[#0D6EFD] hover:text-[#0D6EFD] active:scale-[0.97]"
              >
                <Mail className="h-4 w-4 text-[#0D6EFD]" aria-hidden />
                Email support
              </a>
              <Link href="/courses" className="text-[13.5px] font-semibold text-[#0D6EFD] hover:underline">
                Browse courses
              </Link>
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center rounded-xl border border-[#CBD5E1] bg-white px-3.5 focus-within:border-[#0D6EFD] focus-within:ring-2 focus-within:ring-[#0D6EFD]/15">
              <Search className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden />
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                className="h-10 w-full bg-transparent px-3 text-[14px] text-[#0F172A] outline-none placeholder:text-[#64748B]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="cursor-pointer p-1 text-[#64748B] hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center">
                <p className="text-[15px] font-medium text-[#0F172A]">
                  No matching questions for &ldquo;{query.trim()}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-4 inline-flex h-9 cursor-pointer items-center rounded-xl border border-[#CBD5E1] px-3.5 text-[13px] font-semibold text-[#0F172A] hover:bg-[#F5F9FF]"
                >
                  Show all questions
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filtered.map((f) => (
                  <SmoothAccordionItem
                    key={f.q}
                    question={f.q}
                    answer={f.a}
                    isOpen={openQuestion === f.q}
                    onToggle={() =>
                      setOpenQuestion((prev) => (prev === f.q ? null : f.q))
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Clean Unstop-style Closing CTA */}
        <div className="rounded-[24px] border border-[#BFDCF9] bg-[#F5F9FF] px-6 py-10 text-center sm:px-10 sm:py-12">
          <div className="relative z-10 mx-auto max-w-[540px]">
            <h2 className="font-display text-[26px] font-bold tracking-[-0.028em] text-[#0F172A] sm:text-[32px]">
              Ready to start <span className="text-[#0D6EFD]">building?</span>
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
              Explore structured courses, solve browser coding labs, and move your software career forward.
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href="/courses"
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0D6EFD] px-6 text-[14px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#0B5ED7] active:scale-[0.97] sm:w-auto"
              >
                <span>Explore courses</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link
                href="/tutorials"
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-6 text-[14px] font-semibold text-[#1C4980] transition-[border-color,color,transform] duration-150 hover:border-[#0D6EFD] hover:text-[#0D6EFD] active:scale-[0.97] sm:w-auto"
              >
                Read tutorials
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
