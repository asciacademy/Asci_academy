import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { requireProfile } from '@/lib/auth';
import type { Opportunity } from '@/lib/types';
import { OrgMark, daysLeft } from '@/components/ui';
import ApplyWizard from './ApplyWizard';

export const metadata = { title: 'Apply' };

export default async function ApplyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireProfile(['student']);

  const [{ data }, { data: existing }] = await Promise.all([
    supabase.from('opportunities').select('id, title, status, deadline, kind, organization:organizations(id, name, logo_text, verified)').eq('id', id).maybeSingle(),
    supabase.from('applications').select('id').eq('opportunity_id', id).eq('applicant_id', profile.id).maybeSingle(),
  ]);
  const opp = data as unknown as Opportunity | null;
  if (!opp) notFound();
  if (existing) redirect(`/dashboard/applications/${existing.id}`);
  if (opp.status !== 'published' || daysLeft(opp.deadline) === 'Closed') redirect(`/dashboard/opportunities/${id}`);

  return (
    <div className="mx-auto max-w-[760px] space-y-6">
      <Link href={`/dashboard/opportunities/${id}`} className="inline-flex items-center gap-1 text-[13px] font-bold text-navy-muted hover:text-navy">
        <ArrowLeft className="h-4 w-4" /> Back to listing
      </Link>
      <div data-reveal className="flex items-center gap-4">
        <OrgMark text={opp.organization?.name} className="h-14 w-14 rounded-2xl" />
        <div className="min-w-0">
          <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-blue">Applying to</p>
          <h1 className="truncate text-[24px] font-black leading-tight text-navy sm:text-[28px]">{opp.title}</h1>
          <p className="text-[13.5px] font-bold text-navy-muted">{opp.organization?.name}{opp.deadline ? ` · ${daysLeft(opp.deadline)}` : ''}</p>
        </div>
      </div>
      <ApplyWizard
        oppId={opp.id}
        oppTitle={opp.title}
        orgName={opp.organization?.name ?? 'the organisation'}
        profile={{
          full_name: profile.full_name,
          email: profile.email,
          headline: profile.headline,
          college: profile.college,
          skills: profile.skills ?? [],
          resume_url: profile.resume_url,
          github_url: profile.github_url,
          portfolio_url: profile.portfolio_url,
        }}
      />
    </div>
  );
}
