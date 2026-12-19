import { Users, Building2, Briefcase, Send, MessageCircle, Video } from 'lucide-react';
import { PageHeader, StatTile } from '@/components/ui';
import BarList from '@/components/BarList';
import { requireProfile } from '@/lib/auth';

export const metadata = { title: 'Platform analytics' };

export default async function AdminAnalyticsPage() {
  const { supabase } = await requireProfile(['admin']);

  const [{ data: profiles }, { data: opps }, { data: apps }, { count: orgCount }, { count: verifiedOrgs }, { count: posts }, { count: regs }] = await Promise.all([
    supabase.from('profiles').select('role, created_at').limit(10000),
    supabase.from('opportunities').select('kind, status').limit(10000),
    supabase.from('applications').select('status, created_at').limit(20000),
    supabase.from('organizations').select('id', { count: 'exact', head: true }),
    supabase.from('organizations').select('id', { count: 'exact', head: true }).eq('verified', true),
    supabase.from('forum_posts').select('id', { count: 'exact', head: true }),
    supabase.from('class_registrations').select('class_id', { count: 'exact', head: true }),
  ]);

  const P = profiles ?? [];
  const O = opps ?? [];
  const A = apps ?? [];
  const by = <T,>(rows: T[], key: (r: T) => string) => rows.reduce<Record<string, number>>((m, r) => ((m[key(r)] = (m[key(r)] ?? 0) + 1), m), {});
  const roles = by(P, (r) => r.role as string);
  const kinds = by(O, (r) => r.kind as string);
  const oStatus = by(O, (r) => r.status as string);
  const aStatus = by(A, (r) => r.status as string);

  // Sign-ups per month, last 6 months.
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - (5 - i));
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    return { key, label: d.toLocaleDateString('en-IN', { month: 'short' }) };
  });
  const signups = months.map((m) => ({
    ...m,
    value: P.filter((p) => { const d = new Date(p.created_at as string); return `${d.getFullYear()}-${d.getMonth()}` === m.key; }).length,
  }));
  const sMax = Math.max(1, ...signups.map((s) => s.value));

  return (
    <>
      <PageHeader handwrittenBadge="Overview" title="Platform analytics" subtitle="Live counts straight from the database." />

      <div data-stagger className="mb-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <StatTile label="Members" value={P.length} icon={<Users className="h-4 w-4 text-blue" />} />
        <StatTile label="Orgs" value={orgCount ?? 0} icon={<Building2 className="h-4 w-4 text-[#b45309]" />} trend={`${verifiedOrgs ?? 0} verified`} />
        <StatTile label="Listings" value={O.length} icon={<Briefcase className="h-4 w-4 text-mint-dark" />} trend={`${oStatus.published ?? 0} live`} />
        <StatTile label="Applications" value={A.length} icon={<Send className="h-4 w-4 text-lilac" />} />
        <StatTile label="Forum posts" value={posts ?? 0} icon={<MessageCircle className="h-4 w-4 text-blue" />} />
        <StatTile label="Class seats" value={regs ?? 0} icon={<Video className="h-4 w-4 text-coral" />} />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section data-reveal className="doodle-card p-5">
          <h2 className="mb-4 text-[16px] font-black text-navy">New members per month</h2>
          <div className="flex h-40 items-end gap-3">
            {signups.map((s) => (
              <div key={s.key} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[11.5px] font-black tabular-nums text-navy">{s.value}</span>
                <div className="w-full rounded-t-lg border border-b-0 border-navy bg-blue" style={{ height: `${Math.max(4, (s.value / sMax) * 120)}px` }} />
                <span className="text-[11px] font-bold text-navy-subtle">{s.label}</span>
              </div>
            ))}
          </div>
        </section>
        <section data-reveal className="doodle-card p-5">
          <h2 className="mb-4 text-[16px] font-black text-navy">Members by role</h2>
          <BarList bars={[
            { label: 'Students', value: roles.student ?? 0, tone: 'bg-blue' },
            { label: 'Employers', value: roles.employer ?? 0, tone: 'bg-yellow' },
            { label: 'Admins', value: roles.admin ?? 0, tone: 'bg-mint' },
          ]} />
        </section>
        <section data-reveal className="doodle-card p-5">
          <h2 className="mb-4 text-[16px] font-black text-navy">Listings by type</h2>
          <BarList bars={[
            { label: 'Internships', value: kinds.internship ?? 0, tone: 'bg-blue' },
            { label: 'Jobs', value: kinds.job ?? 0, tone: 'bg-mint' },
            { label: 'Competitions', value: kinds.competition ?? 0, tone: 'bg-lilac' },
            { label: 'Hackathons', value: kinds.hackathon ?? 0, tone: 'bg-yellow' },
          ]} />
        </section>
        <section data-reveal className="doodle-card p-5">
          <h2 className="mb-4 text-[16px] font-black text-navy">Application outcomes</h2>
          <BarList empty="No applications yet." bars={[
            { label: 'Applied', value: aStatus.applied ?? 0, tone: 'bg-blue' },
            { label: 'Shortlisted', value: aStatus.shortlisted ?? 0, tone: 'bg-lilac' },
            { label: 'Hired', value: aStatus.hired ?? 0, tone: 'bg-mint' },
            { label: 'Not selected', value: aStatus.rejected ?? 0, tone: 'bg-navy/30' },
            { label: 'Withdrawn', value: aStatus.withdrawn ?? 0, tone: 'bg-navy/15' },
          ]} />
        </section>
        <section data-reveal className="doodle-card p-5 lg:col-span-2">
          <h2 className="mb-4 text-[16px] font-black text-navy">Listing moderation</h2>
          <BarList bars={[
            { label: 'Published', value: oStatus.published ?? 0, tone: 'bg-mint' },
            { label: 'Pending review', value: oStatus.pending ?? 0, tone: 'bg-yellow' },
            { label: 'Draft', value: oStatus.draft ?? 0, tone: 'bg-navy/20' },
            { label: 'Rejected', value: oStatus.rejected ?? 0, tone: 'bg-coral' },
            { label: 'Closed', value: oStatus.closed ?? 0, tone: 'bg-navy/30' },
          ]} />
        </section>
      </div>
    </>
  );
}
