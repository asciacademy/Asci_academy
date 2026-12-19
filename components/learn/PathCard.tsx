import Link from 'next/link';
import { ArrowRight, Award, BookOpen, Route } from 'lucide-react';
import { LearnProgress } from './CourseCard';

export type PathCardData = {
  slug: string;
  title: string;
  subtitle: string | null;
  cover_url: string | null;
  courseCount: number;
  progress?: number;
};

export default function PathCard({ path, href }: { path: PathCardData; href?: string }) {
  return (
    <Link
      href={href ?? `/paths/${path.slug}`}
      className="us-card us-card-hover group flex flex-col overflow-hidden focus-visible:outline-2 focus-visible:outline-[var(--ds-focus-ring)]"
    >
      <div className="us-navy-band relative aspect-[16/7] overflow-hidden border-b border-[var(--ds-border)]">
        {path.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={path.cover_url}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-between px-5">
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11.5px] font-semibold text-white">
              Learning path
            </span>
            <Route aria-hidden="true" className="h-10 w-10 text-[#29BFFB] transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>
        )}
        {path.cover_url && (
          <span className="absolute left-3.5 top-3 rounded-full bg-[#063992]/90 px-3 py-1 text-[11.5px] font-semibold text-white">
            Learning path
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[17px] font-semibold leading-snug tracking-[-0.015em] text-[var(--ds-heading)] transition-colors duration-150 group-hover:text-[var(--ds-primary-text)]">
          {path.title}
        </h3>
        {path.subtitle && (
          <p className="mb-4 mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--ds-text-muted)]">{path.subtitle}</p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ds-border)] pt-3.5 text-[12.5px] font-medium tabular-nums text-[var(--ds-text-muted)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-[var(--ds-primary-text)]" aria-hidden="true" />{path.courseCount} courses</span>
            <span className="inline-flex items-center gap-1.5"><Award className="h-4 w-4 text-[var(--ds-success)]" aria-hidden="true" />Certificate</span>
          </div>
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--ds-primary-text)]">
            Explore <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
        {path.progress != null && <LearnProgress value={path.progress} className="mt-3" />}
      </div>
    </Link>
  );
}
