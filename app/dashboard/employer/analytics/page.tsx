import Link from 'next/link';
import { Users, Star, Trophy, Briefcase } from 'lucide-react';
import { ButtonLink, EmptyState, PageHeader, StatTile, StatusBadge } from '@/components/ui';
import BarList from '@/components/BarList';
import { requireProfile } from '@/lib/auth';
import type { OpportunityStatus } from '@/lib/types';

export const metadata = { title: 'Analytics' };

function getNowMs() {
  return Date.now();
}

type AppRow = {
  id: string;
  status: string;
  created_at: string;
  opportunity_id: string;
  applicant: { college: string | null; skills: string[] | null } | null;
};

export default async function EmployerAnalyticsPage() {
  const { supabase, profile } = await requireProfile(['employer']);
  if (!profile.organization_id) {
    return (
      <>
        <PageHeader title="Analytics" />
        <EmptyState title="Set up your organisation first" action={<ButtonLink href="/dashboard/employer/organization" variant="primary">Set up organisation</ButtonLink>} />
      </>
    );
  }

  const [{ data: opps }, { data: apps }] = await Promise.all([
    supabase.from('opportunities').select('id, title, status, kind').eq('organization_id', profile.organization_id).order('created_at', { ascending: false }),
    supabase
      .from('applications')
      .select('id, status, created_at, opportunity_id, applicant:profiles(college, skills), opportunity:opportunities!inner(organization_id)')
      .eq('opportunity.organization_id', profile.organization_id),
  ]);
  const listings = (opps ?? []) as { id: string; title: string; status: OpportunityStatus; kind: string }[];
  const applications = (apps ?? []) as unknown as AppRow[];
  const n = (s: string) => applications.filter((a) => a.status === s).length;
  const active = applications.filter((a) => a.status !== 'withdrawn');

  const tally = (values: (string | null | undefined)[], top = 6) => {
    const m = new Map<string, number>();
    for (const v of values) if (v) m.set(v, (m.get(v) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, top).map(([label, value]) => ({ label, value }));
  };
  const colleges = tally(active.map((a) => a.applicant?.college?.trim()));
  const skills = tally(active.flatMap((a) => a.applicant?.skills ?? []), 8);

  const nowMs = getNowMs();
  // Applications per week, last 8 weeks.
  const weeks = Array.from({ length: 8 }, (_, i) => {
    const end = nowMs - i * 7 * 86_400_000;
    const start = end - 7 * 86_400_000;
    const count = applications.filter((a) => { const t = new Date(a.created_at).getTime(); return t > start && t <= end; }).length;
    return { label: i === 0 ? 'This week' : `${i} wk ago`, value: count };
  }).reverse();
  const weekMax = Math.max(1, ...weeks.map((w) => w.value));

  const perListing = listings.map((l) => ({ ...l, count: applications.filter((a) => a.opportunity_id === l.id).length }));

  return (
    <>
      <PageHeader handwrittenBadge="Hiring metrics" title="Analytics" subtitle="Real numbers from your listings and applicants. Updated every time you load the page." />

      <div data-stagger className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatTile label="Applicants" value={applications.length} icon={<Users className="h-4 w-4 text-blue" />} trend={`${n('applied')} awaiting review`} />
        <StatTile label="Shortlisted" value={n('shortlisted')} icon={<Star className="h-4 w-4 text-lilac" />}
          trend={active.length ? `${Math.round((n('shortlisted') + n('hired')) / active.length * 100)}% of active` : '—'} />
        <StatTile label="Hired" value={n('hired')} icon={<Trophy className="h-4 w-4 text-[#b45309]" />} trend={`${n('rejected')} not selected`} />
        <StatTile label="Live listings" value={listings.filter((l) => l.status === 'published').length} icon={<Briefcase className="h-4 w-4 text-mint-dark" />} trend={`${listings.length} total`} />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section data-reveal className="doodle-card p-5">
          <h2 className="mb-4 text-[16px] font-black text-navy">Pipeline</h2>
          <BarList empty="No applicants yet." bars={[
            { label: 'Applied', value: n('applied'), tone: 'bg-blue' },
            { label: 'Shortlisted', value: n('shortlisted'), tone: 'bg-lilac' },
            { label: 'Hired', value: n('hired'), tone: 'bg-mint' },
            { label: 'Not selected', value: n('rejected'), tone: 'bg-navy/30' },
            { label: 'Withdrawn', value: n('withdrawn'), tone: 'bg-navy/15' },
          ]} />
        </section>

        <section data-reveal className="doodle-card p-5">
          <h2 className="mb-4 text-[16px] font-black text-navy">Applications per week</h2>
          <div className="flex h-40 items-end gap-2">
            {weeks.map((w) => (
              <div key={w.label} className="group flex flex-1 flex-col items-center gap-1.5">
                <span className="text-[11px] font-black tabular-nums text-navy opacity-0 transition-opacity group-hover:opacity-100">{w.value}</span>
                <div className="w-full rounded-t-lg border border-b-0 border-navy bg-yellow transition-[height] duration-700" style={{ height: `${Math.max(4, (w.value / weekMax) * 120)}px` }} title={`${w.value} applications`} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-2 text-center text-[10px] font-bold text-navy-subtle">
            {weeks.map((w) => <span key={w.label} className="flex-1 truncate">{w.label}</span>)}
          </div>
        </section>

        <section data-reveal className="doodle-card p-5">
          <h2 className="mb-4 text-[16px] font-black text-navy">Top colleges</h2>
          <BarList bars={colleges.map((c) => ({ ...c, tone: 'bg-blue' }))} empty="Applicants haven’t added colleges yet." />
        </section>

        <section data-reveal className="doodle-card p-5">
          <h2 className="mb-4 text-[16px] font-black text-navy">Applicant skills</h2>
          <BarList bars={skills.map((s) => ({ ...s, tone: 'bg-mint' }))} empty="Applicants haven’t tagged skills yet." />
        </section>
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-[18px] font-black text-navy">By listing</h2>
        {perListing.length === 0 ? (
          <EmptyState title="No listings yet" action={<ButtonLink href="/dashboard/employer/listings/new" variant="primary" size="sm">Post a listing</ButtonLink>} />
        ) : (
          <div className="doodle-card overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-[13.5px]">
              <thead className="border-b border-line text-[11px] font-extrabold uppercase tracking-wider text-navy-subtle">
                <tr><th className="px-5 py-3">Listing</th><th className="px-3 py-3">Status</th><th className="px-5 py-3 text-right">Applicants</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {perListing.map((l) => (
                  <tr key={l.id} className="hover:bg-paper-2/50">
                    <td className="px-5 py-3"><Link href={`/dashboard/employer/listings/${l.id}`} className="font-bold text-navy hover:text-blue">{l.title}</Link></td>
                    <td className="px-3 py-3"><StatusBadge status={l.status} /></td>
                    <td className="px-5 py-3 text-right font-black tabular-nums text-navy">{l.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
