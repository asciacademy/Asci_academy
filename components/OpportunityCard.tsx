import Link from 'next/link';
import {
  MapPin,
  Globe,
  Building2,
  Clock,
  Sparkles,
  Trophy,
  Briefcase,
  GraduationCap,
  Zap,
  Banknote,
} from 'lucide-react';
import { StatusBadge, daysLeft, daysUntil } from './ui';
import { CompanyLogoBadge, VerifiedOrgIcon } from './CompanyLogoBadge';
import SaveButton from './SaveButton';
import type { ApplicationStatus, Opportunity, OpportunityKind } from '@/lib/types';

export const KIND_CONFIG: Record<
  OpportunityKind,
  { chip: string; text: string; icon: React.ReactNode; payLabel: string }
> = {
  internship: {
    chip: 'bg-[#DEF7EB] text-[#049A51]',
    text: 'Internship',
    icon: <GraduationCap className="h-3.5 w-3.5" aria-hidden />,
    payLabel: 'Stipend',
  },
  job: {
    chip: 'bg-[#F2F8FE] text-[#0073E6]',
    text: 'Full-Time',
    icon: <Briefcase className="h-3.5 w-3.5" aria-hidden />,
    payLabel: 'CTC',
  },
  competition: {
    chip: 'bg-[#EBE7FD] text-[#6548EE]',
    text: 'Competition',
    icon: <Trophy className="h-3.5 w-3.5" aria-hidden />,
    payLabel: 'Prizes',
  },
  hackathon: {
    chip: 'bg-[#FFF8DE] text-[#B45309]',
    text: 'Hackathon',
    icon: <Zap className="h-3.5 w-3.5" aria-hidden />,
    payLabel: 'Prizes',
  },
};

function ModeIcon({ mode }: { mode: string }) {
  const m = mode.toLowerCase();
  if (m.includes('remote') || m.includes('home')) return <Globe className="h-3 w-3 text-[#0073E6]" aria-hidden />;
  if (m.includes('hybrid')) return <Building2 className="h-3 w-3 text-[#6548EE]" aria-hidden />;
  return <MapPin className="h-3 w-3 text-[#B45309]" aria-hidden />;
}

export default function OpportunityCard({
  opp,
  saved,
  applied,
  showKind = true,
  layout = 'grid',
  matchScore,
}: {
  opp: Opportunity;
  saved?: boolean;
  applied?: ApplicationStatus;
  showKind?: boolean;
  layout?: 'grid' | 'list';
  matchScore?: string;
}) {
  const left = daysLeft(opp.deadline);
  const days = opp.deadline ? daysUntil(opp.deadline) : null;
  const urgent = days !== null && days >= 0 && days <= 3;
  const closed = left === 'Closed';
  const kind = KIND_CONFIG[opp.kind] ?? KIND_CONFIG.internship;
  const org = opp.organization;
  const orgName = org?.name || org?.logo_text || 'ASCI Partner';

  const deadline = left && (
    <span
      className={`inline-flex items-center gap-1 text-[11.5px] font-semibold tabular-nums ${
        urgent ? 'text-[#DC2626]' : closed ? 'text-[#94A3B8]' : 'text-[#1C4980]'
      }`}
    >
      <Clock className="h-3.5 w-3.5" aria-hidden />
      {left}
    </span>
  );

  const titleLink = (
    <Link
      href={`/dashboard/opportunities/${opp.id}`}
      className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
    >
      {opp.title}
    </Link>
  );

  const metaParts = [
    opp.mode,
    opp.location && opp.location !== opp.mode ? opp.location : null,
    opp.commitment,
  ].filter(Boolean) as string[];

  if (layout === 'list') {
    return (
      <article className="tl-card-interactive group relative flex flex-col gap-4 rounded-2xl border border-[#E2E2E2] bg-white p-4 focus-within:border-[#0073E6] sm:flex-row sm:items-center sm:p-5">
        <div className="flex min-w-0 flex-1 items-start gap-3.5">
          <CompanyLogoBadge company={orgName} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {showKind && (
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${kind.chip}`}>
                  {kind.icon}
                  {kind.text}
                </span>
              )}
              <span className="inline-flex min-w-0 items-center gap-1 text-[12.5px] font-semibold text-[#475569]">
                <span className="truncate">{orgName}</span>
                <VerifiedOrgIcon verified={org?.verified} />
              </span>
            </div>

            <h3 className="mt-1.5 text-[16px] font-bold leading-snug text-[#1C4980] transition-colors group-hover:text-[#0073E6]">
              {titleLink}
            </h3>

            {metaParts.length > 0 && (
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#64748B]">
                {opp.mode && (
                  <span className="inline-flex items-center gap-1">
                    <ModeIcon mode={opp.mode} />
                    {opp.mode}
                  </span>
                )}
                {opp.location && opp.location !== opp.mode && (
                  <>
                    {opp.mode && <span aria-hidden className="text-[#CBD5E1]">|</span>}
                    <span className="max-w-[160px] truncate">{opp.location}</span>
                  </>
                )}
                {opp.commitment && (
                  <>
                    {(opp.mode || opp.location) && <span aria-hidden className="text-[#CBD5E1]">|</span>}
                    <span>{opp.commitment}</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#F1F5F9] pt-3 sm:border-0 sm:pt-0">
          <div className="text-left sm:text-right">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DEF7EB] px-2.5 py-0.5 text-[12px] font-bold text-[#049A51]">
              <Banknote className="h-3.5 w-3.5" aria-hidden />
              {opp.compensation || 'Open'}
            </span>
            <div className="mt-1 flex sm:justify-end">{deadline}</div>
          </div>
          {applied && <StatusBadge status={applied} />}
          <SaveButton id={opp.id} title={opp.title} saved={Boolean(saved)} />
        </div>
      </article>
    );
  }

  return (
    <article className="tl-card-interactive group relative flex h-full flex-col rounded-2xl border border-[#E2E2E2] bg-white p-5 focus-within:border-[#0073E6]">
      {/* Top Row: Category Badge + Save */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {showKind && (
            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${kind.chip}`}>
              {kind.icon}
              {kind.text}
            </span>
          )}
          {matchScore && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DEF7EB] px-2 py-0.5 text-[11px] font-bold text-[#049A51]">
              <Sparkles className="h-3 w-3" aria-hidden />
              {matchScore}
            </span>
          )}
        </div>
        <SaveButton id={opp.id} title={opp.title} saved={Boolean(saved)} />
      </div>

      {/* Main Row: Company Logo + Title + Org */}
      <div className="mt-3.5 flex items-start gap-3">
        <CompanyLogoBadge company={orgName} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[15.5px] font-bold leading-snug text-[#1C4980] transition-colors group-hover:text-[#0073E6]">
            {titleLink}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-[12.5px] font-semibold text-[#475569]">
            <span className="truncate">{orgName}</span>
            <VerifiedOrgIcon verified={org?.verified} />
          </p>
        </div>
      </div>

      {/* Clean Meta & Tags */}
      {metaParts.length > 0 && (
        <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium text-[#64748B]">
          {metaParts.map((part, idx) => (
            <span key={`${part}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden className="text-[#CBD5E1]">|</span>}
              <span className="max-w-[160px] truncate">{part}</span>
            </span>
          ))}
        </div>
      )}

      {/* Clean Unstop Footer */}
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3.5">
        <span className="inline-flex max-w-[60%] items-center truncate rounded-full bg-[#DEF7EB] px-2.5 py-0.5 text-[11.5px] font-bold text-[#049A51]">
          {opp.compensation || kind.payLabel}
        </span>
        {applied ? <StatusBadge status={applied} /> : deadline}
      </div>
    </article>
  );
}
