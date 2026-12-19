import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  MapPin, Calendar, Clock, CheckCircle2, ExternalLink, ArrowLeft, Send, Sparkles, ShieldCheck, Check, ArrowRight,
  Banknote, Laptop, BadgeCheck,
} from 'lucide-react';
import { OrgMark, StatusBadge, daysLeft, daysUntil, formatDate } from '@/components/ui';
import { withdrawApplication } from '@/app/dashboard/actions';
import { requireProfile } from '@/lib/auth';
import { KIND_META, type Application, type Opportunity, type Organization } from '@/lib/types';
import OpportunityCard, { KIND_CONFIG } from '@/components/OpportunityCard';
import SaveButton from '@/components/SaveButton';
import CopyLinkButton from '@/components/CopyLinkButton';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireProfile();
  const { data } = await supabase.from('opportunities').select('title').eq('id', id).maybeSingle();
  return { title: data?.title ?? 'Opportunity' };
}

export default async function OpportunityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireProfile();

  const { data } = await supabase.from('opportunities').select('*, organization:organizations(*)').eq('id', id).maybeSingle();
  const opp = data as (Opportunity & { organization: Organization | null }) | null;
  if (!opp) notFound();

  const [{ data: app }, { data: savedRow }, { data: similarRows }] = await Promise.all([
    supabase.from('applications').select('*').eq('opportunity_id', id).eq('applicant_id', profile.id).maybeSingle(),
    supabase.from('saved_opportunities').select('opportunity_id').eq('opportunity_id', id).eq('user_id', profile.id).maybeSingle(),
    supabase.from('opportunities').select('*, organization:organizations(id, name, logo_text, verified)')
      .eq('status', 'published').eq('kind', opp.kind).neq('id', id).order('created_at', { ascending: false }).limit(3),
  ]);

  const application = app as Application | null;
  const similar = (similarRows ?? []) as Opportunity[];
  const meta = KIND_META[opp.kind] ?? { label: 'Opportunity', plural: 'Opportunities', path: '/dashboard/opportunities' };
  const kind = KIND_CONFIG[opp.kind] ?? KIND_CONFIG.internship;

  const left = daysLeft(opp.deadline);
  const closed = opp.status !== 'published' || left === 'Closed';
  const days = opp.deadline ? daysUntil(opp.deadline) : null;
  const urgent = days !== null && days >= 0 && days <= 3;

  const studentSkills = new Set((profile.skills || []).map((s) => s.toLowerCase()));
  const matching = (opp.tags || []).filter((t) => studentSkills.has(t.toLowerCase()));
  const org = opp.organization;

  const facts = [
    { label: kind.payLabel, value: opp.compensation || 'Not disclosed', icon: <Banknote className="h-4 w-4 text-mint-dark" /> },
    { label: 'Mode', value: opp.mode || '—', icon: <Laptop className="h-4 w-4 text-blue" /> },
    { label: 'Duration', value: opp.commitment || '—', icon: <Calendar className="h-4 w-4 text-lilac" /> },
    { label: 'Apply by', value: opp.deadline ? formatDate(opp.deadline) : 'Rolling', icon: <Clock className="h-4 w-4 text-coral" /> },
  ];

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] font-bold text-navy-muted">
        <Link href={meta.path} className="inline-flex items-center gap-1 transition-colors hover:text-navy">
          <ArrowLeft className="h-4 w-4" /> {meta.plural}
        </Link>
        <span aria-hidden>/</span>
        <span className="max-w-[340px] truncate text-navy">{opp.title}</span>
      </nav>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-5">
          <section data-reveal className="relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-glass-xs sm:p-8">
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <OrgMark text={org?.name || org?.logo_text} className="h-16 w-16 rounded-2xl" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11.5px] font-extrabold ${kind.chip}`}>{kind.icon}{kind.text}</span>
                    {opp.category && <span className="rounded-md border border-navy/10 bg-paper-2/60 px-2 py-0.5 text-[11.5px] font-bold text-navy-soft">{opp.category}</span>}
                  </div>
                  <h1 className="mt-2 text-balance text-[26px] font-black leading-[1.12] tracking-[-0.025em] text-navy sm:text-[32px]">{opp.title}</h1>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] font-bold text-navy-muted">
                    <span className="inline-flex items-center gap-1 text-navy">
                      {org?.name}
                      {org?.verified && <BadgeCheck aria-label="Verified organisation" className="h-4 w-4 text-blue" />}
                    </span>
                    {opp.location && <span className="inline-flex items-center gap-1 font-medium"><MapPin className="h-3.5 w-3.5" />{opp.location}</span>}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <CopyLinkButton />
                <SaveButton id={opp.id} title={opp.title} saved={Boolean(savedRow)} />
              </div>
            </div>

            <dl data-stagger className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-navy/10 bg-canvas p-3.5">
                  <dt className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-navy-subtle">{f.icon}{f.label}</dt>
                  <dd className="mt-1 truncate text-[15px] font-black text-navy">{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section data-reveal className="doodle-card p-6 sm:p-8">
            <h2 className="text-[19px] font-black text-navy">About the {meta.label.toLowerCase()}</h2>
            {opp.description ? (
              <div className="mt-3 whitespace-pre-line text-[14.5px] leading-[1.7] text-navy-soft">{opp.description}</div>
            ) : (
              <p className="mt-3 text-[14px] italic text-navy-muted">The organisation hasn’t added a description yet.</p>
            )}
          </section>

          {(opp.eligibility || (opp.tags?.length ?? 0) > 0) && (
            <section data-reveal className="doodle-card space-y-6 p-6 sm:p-8">
              {opp.eligibility && (
                <div>
                  <h2 className="text-[19px] font-black text-navy">Who can apply</h2>
                  <p className="mt-2 whitespace-pre-line text-[14.5px] leading-relaxed text-navy-soft">{opp.eligibility}</p>
                </div>
              )}
              {(opp.tags?.length ?? 0) > 0 && (
                <div className={opp.eligibility ? 'border-t border-dashed border-navy/15 pt-5' : ''}>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[16px] font-black text-navy">Skills & tags</h3>
                    {matching.length > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-mint-soft px-2.5 py-0.5 text-[11.5px] font-extrabold text-mint-dark">
                        <Sparkles className="h-3 w-3" /> {matching.length} match your profile
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {opp.tags.map((t) => {
                      const hit = studentSkills.has(t.toLowerCase());
                      return (
                        <span key={t} className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-[13px] font-bold ${hit ? 'border-navy bg-yellow text-navy' : 'border-navy/12 bg-white text-navy-soft'}`}>
                          {hit && <Check className="h-3.5 w-3.5 stroke-[3]" />}{t}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          )}

          {org && (
            <section data-reveal className="doodle-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-[19px] font-black text-navy">About {org.name}</h2>
                {org.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-mint-soft px-3 py-1 text-[12px] font-extrabold text-mint-dark">
                    <ShieldCheck className="h-4 w-4" /> Verified by ASCI
                  </span>
                )}
              </div>
              {org.description && <p className="mt-3 whitespace-pre-line text-[14.5px] leading-relaxed text-navy-soft">{org.description}</p>}
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold text-navy-muted">
                {org.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{org.location}</span>}
                {org.website && (
                  <a href={org.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-extrabold text-blue hover:underline">
                    Website <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div data-reveal className="doodle-card space-y-4 p-5">
            {left && (
              <div className={`flex items-center justify-between rounded-xl border px-3.5 py-3 ${
                closed ? 'border-navy/10 bg-paper-2 text-navy-muted' : urgent ? 'border-coral/40 bg-coral-soft text-[#b91c1c]' : 'border-navy/10 bg-yellow-soft text-navy'}`}>
                <span className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider"><Clock className="h-4 w-4" /> Deadline</span>
                <span className="text-[13.5px] font-black">{left}</span>
              </div>
            )}

            {application ? (
              <div className="space-y-3">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-navy-subtle">Your application</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <StatusBadge status={application.status} />
                    <span className="text-[12px] text-navy-muted">{formatDate(application.created_at)}</span>
                  </div>
                </div>
                <Link href={`/dashboard/applications/${application.id}`} className="doodle-btn doodle-btn-primary w-full">
                  Track application <ArrowRight className="h-4 w-4" />
                </Link>
                {!['withdrawn', 'hired', 'rejected'].includes(application.status) && (
                  <form action={withdrawApplication}>
                    <input type="hidden" name="id" value={application.id} />
                    <button type="submit" className="w-full text-center text-[12.5px] font-bold text-coral hover:underline">Withdraw application</button>
                  </form>
                )}
              </div>
            ) : profile.role !== 'student' ? (
              <p className="rounded-xl bg-paper-2 p-4 text-[13px] text-navy-muted">
                <span className="block font-extrabold text-navy">Preview mode</span>
                Only student accounts can apply. You’re signed in as {profile.role === 'admin' ? 'an admin' : 'an employer'}.
              </p>
            ) : closed ? (
              <div className="space-y-2 rounded-xl bg-paper-2 p-4 text-center">
                <p className="text-[14px] font-black text-navy">Applications closed</p>
                <Link href={meta.path} className="inline-flex items-center gap-1 text-[13px] font-extrabold text-blue hover:underline">
                  See open {meta.plural.toLowerCase()} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <h3 className="text-[18px] font-black text-navy">Ready to apply?</h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-navy-muted">
                    Your ASCI profile is shared with {org?.name ?? 'the organisation'}. Add a short note on the next step.
                  </p>
                </div>
                <Link href={`/dashboard/opportunities/${opp.id}/apply`} className="doodle-btn doodle-btn-primary w-full !py-3 text-[15px]">
                  <Send className="h-4 w-4" /> Start application
                </Link>
                <p className="text-center text-[13px] text-navy-muted">Free · takes about 2 minutes</p>
              </div>
            )}
          </div>

          {profile.role === 'student' && (
            <Link href="/dashboard/profile" className="doodle-card group flex items-center gap-3 p-4">
              <span className="icon-sticker h-9 w-9 bg-blue-soft"><CheckCircle2 className="h-4 w-4 text-blue" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-extrabold text-navy">Polish your profile</span>
                <span className="block text-[12px] text-navy-muted">It’s what the employer sees first.</span>
              </span>
              <ArrowRight className="h-4 w-4 text-navy-subtle transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="pt-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-navy-muted">You might also like</p>
          <h2 className="mb-4 text-[20px] font-black text-navy">More {meta.plural.toLowerCase()}</h2>
          <div data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => <OpportunityCard key={s.id} opp={s} showKind={false} />)}
          </div>
        </section>
      )}
    </div>
  );
}
