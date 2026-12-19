import Link from 'next/link';
import { Suspense } from 'react';
import { Search, LayoutGrid, List, X, Compass, ArrowRight, ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import { requireProfile } from '@/lib/auth';
import type { ApplicationStatus, Opportunity, OpportunityKind } from '@/lib/types';
import OpportunityCard from '@/components/OpportunityCard';
import { ButtonLink, EmptyState, todayIST } from '@/components/ui';
import LiveFeed from './LiveFeed';
import MarketplaceFilterSidebar from './MarketplaceFilterSidebar';

export interface MarketplaceParams {
  q?: string;
  kind?: string;
  mode?: string;
  location?: string;
  compensation?: string;
  duration?: string;
  skill?: string;
  eligibility?: string;
  deadline?: string;
  sort?: string;
  view?: string;
  page?: string;
}

export interface MarketplaceExplorerProps {
  initialKind?: string;
  title?: string;
  subtitle?: string;
  params: MarketplaceParams;
  basePath?: string;
  onlySaved?: boolean;
  onlyRecommended?: boolean;
}

const CATEGORY_TABS = [
  { id: 'all', label: 'All', path: '/dashboard/opportunities' },
  { id: 'internship', label: 'Internships', path: '/dashboard/opportunities?kind=internship' },
  { id: 'job', label: 'Jobs', path: '/dashboard/opportunities?kind=job' },
  { id: 'competition', label: 'Competitions', path: '/dashboard/opportunities?kind=competition' },
  { id: 'hackathon', label: 'Hackathons', path: '/dashboard/opportunities?kind=hackathon' },
  { id: 'scholarship', label: 'Scholarships', path: '/dashboard/opportunities?kind=scholarship' },
  { id: 'workshop', label: 'Workshops', path: '/dashboard/opportunities?kind=workshop' },
  { id: 'recommended', label: 'For you', path: '/dashboard/recommended' },
  { id: 'saved', label: 'Saved', path: '/dashboard/saved' },
];

const PAGE_SIZE = 12;

export default async function MarketplaceExplorer({
  initialKind = '',
  title = 'Discover opportunities',
  subtitle = 'Verified internships, jobs, hackathons and competitions.',
  params,
  basePath = '/dashboard/opportunities',
  onlySaved = false,
  onlyRecommended = false,
}: MarketplaceExplorerProps) {
  const { supabase, profile } = await requireProfile();

  // Strip characters that would break a PostgREST or() filter.
  const q = (params.q ?? '').replace(/[%,(){}"\\]/g, ' ').trim().slice(0, 80);
  const kind = onlySaved ? 'saved' : onlyRecommended ? 'recommended' : params.kind || initialKind;
  const mode = params.mode ?? '';
  const location = params.location ?? '';
  const compensation = params.compensation ?? '';
  const skill = params.skill ?? '';
  const deadline = params.deadline ?? '';
  const sort = params.sort || (onlyRecommended ? 'recommended' : 'newest');
  const view: 'grid' | 'list' = params.view === 'list' ? 'list' : 'grid';
  const page = Math.max(1, Number(params.page) || 1);

  const [{ data: savedData }, { data: appsData }, { data: tagRows }] = await Promise.all([
    supabase.from('saved_opportunities').select('opportunity_id').eq('user_id', profile.id),
    supabase.from('applications').select('opportunity_id, status').eq('applicant_id', profile.id),
    supabase.from('opportunities').select('tags').eq('status', 'published').limit(500),
  ]);
  // Skill filter chips come from tags that actually exist on live listings.
  const tagCounts = new Map<string, number>();
  for (const r of tagRows ?? []) for (const t of (r.tags as string[]) ?? []) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
  const skillOptions = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([t]) => t);
  const savedIds = new Set((savedData ?? []).map((s) => s.opportunity_id as string));
  const appliedMap = new Map((appsData ?? []).map((a) => [a.opportunity_id as string, a.status as ApplicationStatus]));

  let query = supabase
    .from('opportunities')
    .select('*, organization:organizations(id, name, logo_text, verified)', { count: 'exact' })
    .eq('status', 'published');

  if (onlySaved) {
    query = query.in('id', savedIds.size ? Array.from(savedIds) : ['00000000-0000-0000-0000-000000000000']);
  } else if (kind === 'scholarship' || kind === 'workshop') {
    const T = kind[0].toUpperCase() + kind.slice(1);
    query = query.or(`category.ilike.%${kind}%,title.ilike.%${kind}%,tags.ov.{${T},${kind}}`);
  } else if (kind && kind !== 'all' && kind !== 'recommended') {
    query = query.eq('kind', kind as OpportunityKind);
  }

  if (q) {
    const tagForms = Array.from(new Set([q, q.toLowerCase(), q[0].toUpperCase() + q.slice(1)])).map((t) => `"${t}"`).join(',');
    query = query.or(`title.ilike.%${q}%,category.ilike.%${q}%,location.ilike.%${q}%,tags.ov.{${tagForms}}`);
  }
  if (mode && mode !== 'all') query = query.ilike('mode', `%${mode}%`);
  if (location && location !== 'all') query = query.ilike('location', `%${location}%`);
  if (compensation === 'paid') query = query.not('compensation', 'is', null).not('compensation', 'ilike', '%unpaid%');
  else if (compensation === 'unpaid') query = query.or('compensation.is.null,compensation.ilike.%unpaid%');
  if (skill && skill !== 'all') query = query.contains('tags', [skill]);
  if (deadline === 'week' || deadline === 'month') {
    const days = deadline === 'week' ? 7 : 30;
    query = query.lte('deadline', todayIST(days)).gte('deadline', todayIST());
  }

  if (sort === 'deadline') query = query.order('deadline', { ascending: true, nullsFirst: false });
  else if (sort === 'compensation') query = query.order('compensation', { ascending: false, nullsFirst: false });
  else query = query.order('created_at', { ascending: false });

  const from = (page - 1) * PAGE_SIZE;
  const { data: rows, count: totalCount, error } = await query.range(from, from + PAGE_SIZE - 1);

  let opportunities = (rows ?? []) as Opportunity[];
  const total = totalCount ?? opportunities.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const studentSkills = new Set((profile.skills || []).map((s) => s.toLowerCase()));
  const matchCount = (o: Opportunity) => (o.tags || []).filter((t) => studentSkills.has(t.toLowerCase())).length;
  const oppMatchScores = new Map<string, string>();
  if (studentSkills.size) {
    for (const o of opportunities) {
      const n = matchCount(o);
      if (n) oppMatchScores.set(o.id, `${n} skill match${n > 1 ? 'es' : ''}`);
    }
    if (sort === 'recommended' || onlyRecommended) opportunities = [...opportunities].sort((a, b) => matchCount(b) - matchCount(a));
  }

  const activeFilters = [
    q ? { key: 'q', label: `“${q}”` } : null,
    mode ? { key: 'mode', label: mode } : null,
    location ? { key: 'location', label: location } : null,
    compensation ? { key: 'compensation', label: compensation === 'paid' ? 'Paid only' : 'Unpaid' } : null,
    skill ? { key: 'skill', label: skill } : null,
    deadline ? { key: 'deadline', label: deadline === 'week' ? 'Closing this week' : 'Closing this month' } : null,
  ].filter(Boolean) as { key: string; label: string }[];

  const url = (removeKey?: string, extra: Record<string, string | number> = {}, withView = true) => {
    const sp = new URLSearchParams();
    // The kind travels in the query string on /dashboard/opportunities (one page, tabbed).
    const keep: Record<string, string> = { kind: params.kind ?? '', q, mode, location, compensation, skill, deadline };
    for (const [k, v] of Object.entries(keep)) if (v && removeKey !== k) sp.set(k, v);
    if (sort && sort !== 'newest') sp.set('sort', sort);
    if (withView && view !== 'grid') sp.set('view', view);
    for (const [k, v] of Object.entries(extra)) sp.set(k, String(v));
    const qs = sp.toString();
    return `${basePath}${qs ? `?${qs}` : ''}`;
  };

  const pages: (number | '…')[] = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pages.push(p);
    else if (pages[pages.length - 1] !== '…') pages.push('…');
  }

  const tabActive = (id: string) =>
    (onlySaved && id === 'saved') ||
    (onlyRecommended && id === 'recommended') ||
    (!onlySaved && !onlyRecommended && (!kind || kind === 'all') && id === 'all') ||
    (!onlySaved && !onlyRecommended && kind === id);

  const showKind = !kind || ['all', 'saved', 'recommended', 'scholarship', 'workshop'].includes(kind);

  return (
    <div className="space-y-6">
      <div data-reveal className="flex flex-col gap-5">
        <div>
          <h1 className="text-balance text-[26px] font-extrabold leading-[1.15] tracking-[-0.025em] text-navy sm:text-[32px]">{title}</h1>
          <p className="mt-1.5 max-w-[640px] text-[14.5px] font-medium text-navy-muted">{subtitle}</p>
        </div>
        <nav aria-label="Categories" className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1.5">
          {CATEGORY_TABS.map((tab) => (
            <Link key={tab.id} href={tab.path} aria-selected={tabActive(tab.id)} className="tab-pill shrink-0 !py-2 text-[13px]">
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[260px_1fr]">
        <MarketplaceFilterSidebar
          currentKind={kind}
          currentMode={mode}
          currentLocation={location}
          currentCompensation={compensation}
          currentDuration=""
          currentSkill={skill}
          currentDeadline={deadline}
          basePath={basePath}
          skillOptions={skillOptions}
        />

        <div className="min-w-0 space-y-4">
          <div className="doodle-card p-3 sm:p-4">
            <form method="get" action={basePath} className="flex flex-col gap-2.5 sm:flex-row sm:items-center" role="search">
              {params.kind && <input type="hidden" name="kind" value={params.kind} />}
              {view === 'list' && <input type="hidden" name="view" value="list" />}
              {mode && <input type="hidden" name="mode" value={mode} />}
              {location && <input type="hidden" name="location" value={location} />}
              {skill && <input type="hidden" name="skill" value={skill} />}
              {compensation && <input type="hidden" name="compensation" value={compensation} />}
              {deadline && <input type="hidden" name="deadline" value={deadline} />}
              <label htmlFor="q" className="sr-only">Search opportunities</label>
              <div className="relative w-full flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-muted" />
                <input id="q" name="q" defaultValue={q} placeholder="Title, skill, category or city…" className="doodle-input !pl-10" />
              </div>
              <div className="flex w-full items-center gap-2 sm:w-auto">
                <label htmlFor="sort" className="sr-only">Sort</label>
                <select id="sort" name="sort" defaultValue={sort} className="doodle-input w-auto cursor-pointer !py-2 text-[13px] font-bold">
                  <option value="newest">Newest</option>
                  <option value="recommended">Best match</option>
                  <option value="deadline">Closing soonest</option>
                  <option value="compensation">Pay</option>
                </select>
                <button type="submit" className="doodle-btn doodle-btn-primary shrink-0">Search</button>
              </div>
            </form>

            <div className="mt-3 flex items-center justify-between border-t border-dashed border-navy/15 pt-3 text-[12.5px]">
              <span className="font-bold text-navy-muted">
                <span className="font-black text-navy">{total}</span> {total === 1 ? 'opportunity' : 'opportunities'}
                {totalPages > 1 && ` · page ${page} of ${totalPages}`}
              </span>
              <div className="flex items-center gap-1 rounded-xl border border-navy/12 bg-white p-0.5">
                {(['grid', 'list'] as const).map((v) => (
                  <Link key={v} href={url(undefined, v === 'list' ? { view: 'list' } : {}, false)} aria-label={`${v} view`} aria-pressed={view === v}
                    className={`grid h-7 w-7 place-items-center rounded-lg transition-colors ${view === v ? 'bg-navy text-white' : 'text-navy-muted hover:text-navy'}`}>
                    {v === 'grid' ? <LayoutGrid className="h-4 w-4" /> : <List className="h-4 w-4" />}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeFilters.map((f) => (
                <Link key={f.key} href={url(f.key)} aria-label={`Remove filter ${f.label}`}
                  className="press inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-3 py-1 text-[12px] font-extrabold text-navy hover:border-coral hover:text-coral">
                  {f.label} <X className="h-3 w-3" />
                </Link>
              ))}
              <Link href={basePath} className="ml-1 text-[12px] font-bold text-coral hover:underline">Clear all</Link>
            </div>
          )}

          {error ? (
            <div role="alert" className="rounded-[18px] border border-coral/40 bg-coral-soft p-8 text-center">
              <p className="text-[16px] font-extrabold text-[#b91c1c]">Couldn’t load listings</p>
              <p className="mt-1 text-[13px] text-navy-muted">Please refresh in a moment.</p>
            </div>
          ) : opportunities.length === 0 ? (
            <EmptyState
              title={onlySaved ? 'Nothing saved yet' : activeFilters.length ? 'No matches for these filters' : 'No listings yet'}
              icon={onlySaved ? <Bookmark className="h-6 w-6" /> : <Compass className="h-6 w-6 text-blue" />}
              action={
                <ButtonLink href={onlySaved ? '/dashboard/opportunities' : basePath} variant="primary" size="sm">
                  {onlySaved ? 'Explore opportunities' : activeFilters.length ? 'Clear filters' : 'See everything'} <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              }
            >
              {onlySaved
                ? 'Tap the bookmark on any card to keep it here.'
                : activeFilters.length
                  ? 'Try removing a filter or searching a broader word.'
                  : 'Organisations publish new listings regularly — check back soon.'}
            </EmptyState>
          ) : (
            <div data-stagger className={view === 'list' ? 'space-y-3' : 'grid gap-4 sm:grid-cols-2'}>
              {opportunities.map((opp) => (
                <OpportunityCard key={opp.id} opp={opp} saved={savedIds.has(opp.id)} applied={appliedMap.get(opp.id)}
                  showKind={showKind} layout={view} matchScore={oppMatchScores.get(opp.id)} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="flex items-center justify-between gap-2 pt-4">
              <Link href={url(undefined, { page: page - 1 })} aria-disabled={page <= 1}
                className={`doodle-btn doodle-btn-sm ${page <= 1 ? 'pointer-events-none opacity-40' : ''}`}>
                <ChevronLeft className="h-4 w-4" /> Prev
              </Link>
              <div className="flex items-center gap-1">
                {pages.map((p, i) =>
                  p === '…' ? (
                    <span key={`gap${i}`} className="px-1 text-navy-subtle">…</span>
                  ) : (
                    <Link key={p} href={url(undefined, { page: p })} aria-current={p === page ? 'page' : undefined}
                      className={`grid h-8 min-w-8 place-items-center rounded-lg border px-2 text-[13px] font-extrabold transition-colors ${p === page ? 'border-navy bg-navy text-white' : 'border-navy/12 bg-white text-navy-muted hover:border-navy hover:text-navy'
                        }`}>
                      {p}
                    </Link>
                  ),
                )}
              </div>
              <Link href={url(undefined, { page: page + 1 })} aria-disabled={page >= totalPages}
                className={`doodle-btn doodle-btn-sm ${page >= totalPages ? 'pointer-events-none opacity-40' : ''}`}>
                Next <ChevronRight className="h-4 w-4" />
              </Link>
            </nav>
          )}
        </div>
      </div>

      {!onlySaved && !onlyRecommended && ['all', 'internship', 'job', 'competition', 'hackathon'].includes(kind || 'all') && (
        <Suspense
          fallback={
            <section className="space-y-4 pt-4">
              <div className="space-y-2">
                <div className="skeleton h-3 w-36" />
                <div className="skeleton h-6 w-52" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="glass-card h-44 p-5 space-y-3">
                    <div className="skeleton h-3.5 w-28" />
                    <div className="skeleton h-5 w-4/5" />
                    <div className="flex gap-2 pt-2">
                      <div className="skeleton h-5 w-16 rounded-full" />
                      <div className="skeleton h-5 w-20 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          }
        >
          <LiveFeed kind={(kind || 'all') as OpportunityKind | 'all'} q={q} />
        </Suspense>
      )}
    </div>
  );
}
