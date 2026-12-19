'use client';

import { useState, type ComponentType } from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase, Code2, GraduationCap, LayoutGrid, Radio, Trophy } from 'lucide-react';
import FeedCard from '@/components/marketplace/FeedCard';
import type { FeedListing } from '@/lib/feeds';
import { KIND_META, type OpportunityKind } from '@/lib/types';

type Key = 'all' | OpportunityKind;
const TABS: { key: Key; label: string; icon: ComponentType<{ className?: string }> }[] = [
  { key: 'all', label: 'All', icon: LayoutGrid },
  { key: 'internship', label: 'Internships', icon: GraduationCap },
  { key: 'job', label: 'Jobs', icon: Briefcase },
  { key: 'competition', label: 'Competitions', icon: Trophy },
  { key: 'hackathon', label: 'Hackathons', icon: Code2 },
];

/** Landing "Open right now": live public listings, filterable by kind without a reload. */
export default function ListingTabs({ items }: { items: FeedListing[] }) {
  const [tab, setTab] = useState<Key>('all');
  const shown = (tab === 'all' ? items : items.filter((l) => l.kind === tab)).slice(0, 6);
  const tabs = TABS.filter((t) => t.key === 'all' || items.some((l) => l.kind === t.key));

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter listings"
        className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:inline-flex sm:flex-wrap sm:rounded-xl sm:border sm:border-line sm:bg-white sm:p-1.5 sm:shadow-glass-xs"
      >
        {tabs.map((t) => {
          const count = t.key === 'all' ? items.length : items.filter((l) => l.kind === t.key).length;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`tab-${t.key}`}
              aria-selected={tab === t.key}
              aria-controls="listing-panel"
              onClick={() => setTab(t.key)}
              className="tab-pill"
            >
              <t.icon className="h-4 w-4" />
              {t.label}
              <span className="font-mono text-[11px] tabular-nums opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      <div id="listing-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-6">
        <div key={tab} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((l, i) => (
            <div key={l.id} className="rise flex" style={{ ['--d' as string]: `${i * 40}ms` }}>
              <div className="flex w-full [&>a]:w-full">
                <FeedCard l={l} showKind={tab === 'all'} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2 text-[13px] font-medium text-navy-muted">
            <Radio className="h-4 w-4 text-mint-dark" /> Updated hourly from Remotive, Arbeitnow, Devpost and Codeforces. You apply on the source site.
          </p>
          <Link
            href={tab === 'all' ? '/dashboard/opportunities' : KIND_META[tab].path}
            className="glass-button group shrink-0"
          >
            See all {tab === 'all' ? 'opportunities' : KIND_META[tab].plural.toLowerCase()}
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
