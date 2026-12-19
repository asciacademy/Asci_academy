'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, Radio, Search, Trophy, X } from 'lucide-react';
import {
  BrushBanner,
  CareerPathCard,
  ChallengeCard,
  FilterControl,
  OpportunityCard,
  PaperCard,
  SectionHeading,
  Select,
  Tabs,
  type TactileOpportunityItem,
} from '@/components/tactile';
import { CAREER_PATHWAYS } from '@/lib/career-paths-data';

export default function PublicOpportunityMarketplace({
  mode,
  initialKind = 'all',
  items,
  signedIn,
  courseCountByTopic = {},
}: {
  mode: 'compete' | 'career';
  initialKind?: string;
  items: TactileOpportunityItem[];
  signedIn: boolean;
  courseCountByTopic?: Record<string, number>;
}) {
  const isCompete = mode === 'compete';
  const allowedTabs = isCompete
    ? [
        { id: 'all', label: 'All Events' },
        { id: 'hackathon', label: 'Hackathons' },
        { id: 'competition', label: 'Competitions' },
      ]
    : [
        { id: 'all', label: 'All Roles' },
        { id: 'internship', label: 'Internships' },
        { id: 'job', label: 'Full-Time Jobs' },
        { id: 'pathways', label: 'Career Pathways' },
      ];

  const validInitial = allowedTabs.some((t) => t.id === initialKind) ? initialKind : 'all';
  const [activeTab, setActiveTab] = useState(validInitial);
  const [query, setQuery] = useState('');
  const [workMode, setWorkMode] = useState('all');
  const [sortBy, setSortBy] = useState<'latest' | 'deadline'>('latest');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = items.filter((item) => {
      if (activeTab !== 'all' && activeTab !== 'pathways' && item.kind !== activeTab) return false;
      if (workMode === 'remote' && !(item.location ?? '').toLowerCase().includes('remote') && !(item.location ?? '').toLowerCase().includes('online')) {
        return false;
      }
      if (workMode === 'onsite' && ((item.location ?? '').toLowerCase().includes('remote') || (item.location ?? '').toLowerCase() === 'online')) {
        return false;
      }
      if (needle) {
        const hay = `${item.title} ${item.company} ${item.tags.join(' ')} ${item.location ?? ''}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });

    if (sortBy === 'deadline') {
      return [...list].sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999'));
    }
    return list;
  }, [items, activeTab, workMode, query, sortBy]);

  const featuredEvent = isCompete
    ? items.find((i) => i.kind === 'hackathon') ?? items[0] ?? null
    : null;

  return (
    <div className="space-y-10">
      <SectionHeading
        as="h1"
        note={isCompete ? 'Hackathons · Coding contests · Build sprints' : 'Internships · Full-time roles · Career tracks'}
        title={isCompete ? 'Compete & Prove Your Speed.' : 'Launch Your Engineering Career.'}
        subtitle={
          isCompete
            ? 'Browse active hackathons, algorithmic contests, and verified partner challenges synced continuously from live sources.'
            : 'Explore internships and early-career engineering roles matched to practical skills, or follow a role pathway.'
        }
        underlineColor={isCompete ? '#0D6EFD' : '#059669'}
        action={
          <Link
            href={signedIn ? `/dashboard/opportunities?kind=${isCompete ? 'hackathon' : 'internship'}` : '/auth/signup'}
            className="tl-btn tl-btn-primary !text-[13.5px]"
          >
            <span>{signedIn ? 'Manage Applications' : 'Sign Up to Track & Apply'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        }
      />

      {isCompete && featuredEvent && (
        <BrushBanner tone="blue">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ChallengeCard
                title={featuredEvent.title}
                organizer={`Hosted by ${featuredEvent.company} · via ${featuredEvent.source}`}
                description={`Participate in ${featuredEvent.location ?? 'an online sprint'}${
                  featuredEvent.tags.length ? ` covering ${featuredEvent.tags.join(', ')}` : ''
                }. View rules, team size, and official registration details.`}
                meta={featuredEvent.meta}
                mode={featuredEvent.location ?? 'Online'}
                eligibility={featuredEvent.eligibility ?? 'Open registration'}
                deadline={featuredEvent.date ? featuredEvent.date.slice(0, 10) : null}
                href={featuredEvent.url}
              />
            </div>
            <div className="flex justify-center lg:col-span-4">
              <div className="flex w-full max-w-[280px] flex-col items-center justify-center gap-3 rounded-2xl border border-[#DBEAFE] bg-white p-7 text-center shadow-[0_6px_20px_-6px_rgba(13,110,253,0.12)]">
                <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[#FDE047] bg-[#FEF9C3] text-[#B45309]">
                  <Trophy className="h-8 w-8" aria-hidden />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0D6EFD]">
                    Featured Sprint
                  </p>
                  <p className="mt-1 text-[14px] font-semibold text-[#0F172A]">
                    {featuredEvent.company}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#64748B]">
                    {featuredEvent.location ?? 'Online'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </BrushBanner>
      )}

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs items={allowedTabs} activeId={activeTab} onChange={setActiveTab} />
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-1 text-[12px] font-semibold text-[#047857]">
            <Radio className="h-3.5 w-3.5" aria-hidden />
            {isCompete ? 'Devpost · Codeforces · ASCI Partners' : 'Remotive · Arbeitnow · ASCI Partners'}
          </span>
        </div>

        {activeTab !== 'pathways' && (
          <PaperCard className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
            <div className="tl-search-pill flex flex-1 items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F5F9FF] px-3.5 focus-within:border-[#0D6EFD] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0D6EFD]/15">
              <Search className="h-4 w-4 shrink-0 text-[var(--tl-ink-muted)]" aria-hidden />
              <label htmlFor="market-search" className="sr-only">
                Search {isCompete ? 'competitions and hackathons' : 'internships and jobs'}
              </label>
              <input
                id="market-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isCompete
                    ? 'Search hackathons, AI, Codeforces, Python...'
                    : 'Search role, company, Python, React, Remote...'
                }
                className="h-10 min-w-0 flex-1 bg-transparent text-[14px] text-[var(--tl-ink)] outline-none placeholder:text-[var(--tl-ink-subtle)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="rounded-md p-1 text-[var(--tl-ink-muted)] hover:bg-[var(--tl-paper-2)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <FilterControl
                label="Filter by mode"
                options={[
                  { id: 'all', label: 'Any Mode' },
                  { id: 'remote', label: 'Remote / Online' },
                  { id: 'onsite', label: 'In-Person / Hybrid' },
                ]}
                activeId={workMode}
                onChange={setWorkMode}
              />
              <Select
                aria-label="Sort listings"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="latest">Sort: Latest</option>
                <option value="deadline">Sort: Deadline / Start</option>
              </Select>
            </div>
          </PaperCard>
        )}
      </div>

      {activeTab === 'pathways' ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAREER_PATHWAYS.map((track, idx) => (
            <CareerPathCard
              key={track.slug}
              title={track.title}
              subtitle={track.subtitle}
              href={`/courses?topic=${track.topicSlug}`}
              courseCount={courseCountByTopic[track.topicSlug] ?? 0}
              badge={track.estimatedWeeks}
              difficulty={track.difficulty}
              skills={track.skills}
              milestones={track.milestones}
              stepIndex={idx}
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <PaperCard className="p-10 text-center">
          <Compass className="mx-auto h-8 w-8 text-[var(--tl-blue)]" aria-hidden />
          <h2 className="mt-3 text-[18px] font-bold text-[var(--tl-ink)]">
            No {isCompete ? 'competitions' : 'roles'} match your filters
          </h2>
          <p className="mx-auto mt-1 max-w-[44ch] text-[14px] text-[var(--tl-ink-soft)]">
            Clear your search or switch to All to see live listings synced from verified sources.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setWorkMode('all');
              setActiveTab('all');
            }}
            className="tl-btn tl-btn-secondary mt-4 !text-[13px]"
          >
            Reset Filters
          </button>
        </PaperCard>
      ) : (
        <div className="space-y-4">
          <p className="tl-mono text-[13px] font-semibold text-[var(--tl-ink-muted)]">
            Showing {filtered.length} {filtered.length === 1 ? 'listing' : 'listings'}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <OpportunityCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {!isCompete && activeTab !== 'pathways' && (
        <section className="space-y-4 border-t border-[var(--tl-rule)] pt-10">
          <SectionHeading
            note="Prepare before you apply"
            title="Engineering Career Pathways."
            subtitle="Build verified proof through courses and projects aligned to the roles employers hire for."
            underlineColor="#0D6EFD"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CAREER_PATHWAYS.map((track, idx) => (
              <CareerPathCard
                key={track.slug}
                title={track.title}
                subtitle={track.subtitle}
                href={`/courses?topic=${track.topicSlug}`}
                courseCount={courseCountByTopic[track.topicSlug] ?? 0}
                badge={track.estimatedWeeks}
                difficulty={track.difficulty}
                skills={track.skills}
                stepIndex={idx}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
