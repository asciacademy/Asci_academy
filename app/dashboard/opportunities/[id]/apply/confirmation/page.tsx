import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Bell, CheckCircle2, Compass, UserCheck } from 'lucide-react';
import { requireProfile } from '@/lib/auth';
import type { Application, Opportunity } from '@/lib/types';
import { OrgMark, StatusBadge, formatDate } from '@/components/ui';

export const metadata = { title: 'Application sent' };

export default async function ApplicationConfirmationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ appId?: string }>;
}) {
  const { id } = await params;
  const { appId } = await searchParams;
  const { supabase, profile } = await requireProfile(['student']);

  const [{ data: oppData }, { data: appData }] = await Promise.all([
    supabase.from('opportunities').select('id, title, kind, organization:organizations(id, name, logo_text, verified)').eq('id', id).maybeSingle(),
    appId
      ? supabase.from('applications').select('*').eq('id', appId).eq('applicant_id', profile.id).maybeSingle()
      : supabase.from('applications').select('*').eq('opportunity_id', id).eq('applicant_id', profile.id).maybeSingle(),
  ]);
  const opp = oppData as unknown as Opportunity | null;
  const app = appData as Application | null;
  if (!opp || !app) notFound();

  const next = [
    { icon: <Bell className="h-4 w-4 text-blue" />, title: 'Watch your notifications', body: 'You’ll get one the moment the status changes.' },
    { icon: <UserCheck className="h-4 w-4 text-lilac" />, title: 'Keep your profile fresh', body: 'Employers open it when they review you.' },
    { icon: <Compass className="h-4 w-4 text-mint-dark" />, title: 'Keep exploring', body: 'Applying to a few roles in parallel is normal.' },
  ];

  return (
    <div className="relative mx-auto max-w-[680px] space-y-6 py-4">
      <section data-reveal className="relative overflow-hidden rounded-2xl border border-line bg-white p-8 text-center shadow-glass-sm sm:p-10">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl border border-mint-dark/20 bg-mint-soft text-mint-dark">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <p className="mt-4 font-mono text-[12px] font-medium text-mint-dark">Submitted</p>
        <h1 className="mt-1 text-[26px] font-bold tracking-tight text-navy sm:text-[30px]">Application sent</h1>
        <div className="mx-auto mt-5 flex max-w-[440px] items-center gap-3 rounded-xl border border-line bg-canvas p-3.5 text-left">
          <OrgMark text={opp.organization?.name} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold text-navy">{opp.title}</p>
            <p className="truncate text-[12.5px] text-navy-muted">{opp.organization?.name} · {formatDate(app.created_at)}</p>
          </div>
          <StatusBadge status={app.status} />
        </div>
        <p className="mt-3 font-mono text-[11.5px] text-navy-subtle">Ref {app.id.slice(0, 8).toUpperCase()}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link href={`/dashboard/applications/${app.id}`} className="doodle-btn doodle-btn-primary">Track application <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/dashboard/opportunities" className="doodle-btn">Find more</Link>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-[16px] font-semibold text-navy">What happens next</h2>
        <ol data-stagger className="grid gap-3 sm:grid-cols-3">
          {next.map((n, i) => (
            <li key={n.title} className="doodle-card p-4">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-paper-2 font-mono text-[11.5px] font-semibold text-navy">{i + 1}</span>
                {n.icon}
              </div>
              <p className="mt-2.5 text-[13.5px] font-semibold text-navy">{n.title}</p>
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-navy-muted">{n.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
