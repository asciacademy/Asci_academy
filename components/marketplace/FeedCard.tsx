import { ArrowUpRight, MapPin } from 'lucide-react';
import type { FeedListing } from '@/lib/feeds';
import { KIND_META, type OpportunityKind } from '@/lib/types';
import { CompanyLogoBadge, VerifiedOrgIcon } from '@/components/CompanyLogoBadge';

const KIND_STYLE: Record<OpportunityKind, string> = {
  hackathon: 'bg-[#FFF8DE] text-[#B45309]',
  competition: 'bg-[#EBE7FD] text-[#6548EE]',
  internship: 'bg-[#DEF7EB] text-[#049A51]',
  job: 'bg-[#F2F8FE] text-[#0073E6]',
};

const fmt = (iso: string | null, kind: OpportunityKind) => {
  if (!iso) return null;
  const d = new Date(iso);
  const day = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' });
  return kind === 'competition'
    ? `Starts ${day}, ${d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })}`
    : `Posted ${day}`;
};

export default function FeedCard({ l, showKind }: { l: FeedListing; showKind: boolean }) {
  return (
    <a
      href={l.url}
      target="_blank"
      rel="noopener noreferrer"
      className="tl-card-interactive group flex h-full flex-col rounded-2xl border border-[#E2E2E2] bg-white p-5"
    >
      {/* Top Row */}
      <div className="flex items-center justify-between gap-2">
        {showKind ? (
          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${KIND_STYLE[l.kind]}`}>
            {KIND_META[l.kind].label}
          </span>
        ) : (
          <span className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-semibold text-[#64748B]">
            via {l.source}
          </span>
        )}
        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0073E6]" />
      </div>

      {/* Company Logo + Title */}
      <div className="mt-3.5 flex items-start gap-3">
        <CompanyLogoBadge company={l.company} logoUrl={l.logoUrl} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[15.5px] font-bold leading-snug text-[#1C4980] transition-colors group-hover:text-[#0073E6]">
            {l.title}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-[12.5px] font-semibold text-[#475569]">
            <span className="truncate">{l.company}</span>
            <VerifiedOrgIcon verified={l.verified} />
          </p>
        </div>
      </div>

      {/* Clean Pill Tags (max 2) */}
      {l.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {l.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded-full bg-[#F6F6F6] px-2.5 py-0.5 text-[11px] font-medium text-[#475569]"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3.5 text-[12px]">
        <span className="inline-flex min-w-0 items-center gap-1 truncate font-medium text-[#64748B]">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="truncate">{l.location || fmt(l.date, l.kind) || 'Online'}</span>
        </span>
        <span className="shrink-0 rounded-full bg-[#DEF7EB] px-2.5 py-0.5 text-[11px] font-bold text-[#049A51]">
          {l.meta ? l.meta.slice(0, 20) : `Open · ${l.source}`}
        </span>
      </div>
    </a>
  );
}
