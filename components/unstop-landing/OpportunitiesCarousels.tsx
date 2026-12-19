'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react';
import type { FeedListing } from '@/lib/feeds';
import type { OpportunityKind } from '@/lib/types';
import { AnimatedTabPill } from '@/components/tactile';
import { CompanyLogoBadge, VerifiedOrgIcon } from '@/components/CompanyLogoBadge';
import { EMIL_EASE_OUT } from '@/components/motion/EmilMotion';

const KIND_BADGE: Record<OpportunityKind, { label: string; cls: string }> = {
  hackathon: {
    label: 'Hackathon',
    cls: 'bg-[#FFF8DE] text-[#B45309]',
  },
  competition: {
    label: 'Competition',
    cls: 'bg-[#EBE7FD] text-[#6548EE]',
  },
  internship: {
    label: 'Internship',
    cls: 'bg-[#DEF7EB] text-[#049A51]',
  },
  job: {
    label: 'Full-Time',
    cls: 'bg-[#F2F8FE] text-[#0073E6]',
  },
};

type FilterKey = 'all' | 'competitions' | 'internships' | 'jobs';

const FILTER_TABS: {
  key: FilterKey;
  label: string;
  kinds: OpportunityKind[];
  viewAllHref: string;
  signedInHref: string;
}[] = [
  {
    key: 'all',
    label: 'All',
    kinds: ['hackathon', 'competition', 'internship', 'job'],
    viewAllHref: '/career',
    signedInHref: '/dashboard/opportunities',
  },
  {
    key: 'competitions',
    label: 'Hackathons',
    kinds: ['hackathon', 'competition'],
    viewAllHref: '/compete',
    signedInHref: '/dashboard/opportunities?kind=hackathon',
  },
  {
    key: 'internships',
    label: 'Internships',
    kinds: ['internship'],
    viewAllHref: '/career?kind=internship',
    signedInHref: '/dashboard/opportunities?kind=internship',
  },
  {
    key: 'jobs',
    label: 'Jobs',
    kinds: ['job'],
    viewAllHref: '/career?kind=job',
    signedInHref: '/dashboard/opportunities?kind=job',
  },
];

function formatDate(iso: string | null, kind: OpportunityKind) {
  if (!iso) return null;
  const d = new Date(iso);
  const day = d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Kolkata',
  });
  return kind === 'competition' ? `Starts ${day}` : `Posted ${day}`;
}

function dedupeListings(list: FeedListing[]): FeedListing[] {
  const seen = new Set<string>();
  const out: FeedListing[] = [];
  for (const item of list) {
    const normTitle = item.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .slice(0, 26);
    const key = `${item.kind}:${normTitle}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

export default function OpportunitiesCarousels({
  items,
  signedIn,
}: {
  items: FeedListing[];
  signedIn: boolean;
}) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const railRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  if (!items.length) return null;

  const activeTab = FILTER_TABS.find((t) => t.key === filter) ?? FILTER_TABS[0];
  const visibleItems = dedupeListings(
    items.filter((i) => activeTab.kinds.includes(i.kind)),
  ).slice(0, 12);

  const scroll = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section
      id="opportunities"
      className="scroll-mt-20 border-t border-[#E2E8F0] bg-[#F6F8FA] py-16 sm:py-20"
    >
      <div className="us-container space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-[24px] font-bold tracking-[-0.028em] text-[#0F172A] sm:text-[30px]">
              Opportunities
            </h2>
            <p className="mt-1.5 text-[15px] text-[#475569]">
              Live hackathons, internships, and software engineering roles
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1 rounded-full border border-[#E2E8F0] bg-white p-1">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    aria-pressed={active}
                    className={`relative min-h-[34px] shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors duration-150 ${
                      active ? 'text-white' : 'text-[#475569] hover:text-[#1C4980]'
                    }`}
                  >
                    {active && (
                      <AnimatedTabPill
                        layoutId="opp-filter-pill"
                        className="absolute inset-0 rounded-full bg-[#0D6EFD]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll(-1)}
                aria-label="Scroll opportunities left"
                className="hidden h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-[border-color,background-color,color,transform] duration-150 hover:border-[#93C5FD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD] active:scale-[0.95] sm:grid"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                aria-label="Scroll opportunities right"
                className="hidden h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-[border-color,background-color,color,transform] duration-150 hover:border-[#93C5FD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD] active:scale-[0.95] sm:grid"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Link
                href={signedIn ? activeTab.signedInHref : activeTab.viewAllHref}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-white px-4 text-[12.5px] font-semibold text-[#0D6EFD] transition-[background-color,border-color,transform] duration-150 hover:border-[#93C5FD] hover:bg-[#EFF6FF] active:scale-[0.97]"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <motion.div
          key={filter}
          ref={railRef}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EMIL_EASE_OUT }}
          className="us-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {visibleItems.map((l) => {
            const kindBadge = KIND_BADGE[l.kind];

            return (
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tl-card-interactive group flex w-[min(84vw,308px)] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:w-[312px] sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${kindBadge.cls}`}
                    >
                      {kindBadge.label}
                    </span>
                    <span className="rounded-full bg-[#F6F8FA] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#64748B]">
                      {l.source}
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-start gap-3">
                    <CompanyLogoBadge company={l.company} logoUrl={l.logoUrl} size="md" />
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-[15px] font-bold leading-snug text-[#1C4980] transition-colors duration-150 group-hover:text-[#0D6EFD]">
                        {l.title}
                      </h3>
                      <p className="mt-1 flex items-center gap-1 text-[12.5px] font-semibold text-[#475569]">
                        <span className="truncate">{l.company}</span>
                        <VerifiedOrgIcon verified={l.verified} />
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3.5 text-[12px]">
                  <span className="inline-flex min-w-0 items-center gap-1 truncate font-medium text-[#64748B]">
                    {l.location ? (
                      <>
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                        <span className="truncate">{l.location}</span>
                      </>
                    ) : (
                      <>
                        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                        <span className="truncate tabular-nums">
                          {formatDate(l.date, l.kind) ?? 'Open now'}
                        </span>
                      </>
                    )}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-bold text-[#0D6EFD]">
                    Apply
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
