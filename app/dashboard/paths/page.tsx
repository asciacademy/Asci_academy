import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PathCard from '@/components/learn/PathCard';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { getCachedCoursesCatalog, getCachedPathsCatalog } from '@/lib/catalog';
import { CAREER_PATHWAYS } from '@/lib/career-paths-data';
import { LEARNING_PATHS } from '@/lib/learning-paths-data';

export const metadata = {
  title: 'Learning Paths',
  description: 'Follow ordered Computer Science learning paths inside your ASCI dashboard.',
};

export default async function DashboardPathsPage() {
  const [list, { courses }] = await Promise.all([
    getCachedPathsCatalog(),
    getCachedCoursesCatalog(),
  ]);

  const courseCountByTopic: Record<string, number> = {};
  for (const c of courses) {
    if (c.topic?.slug) {
      courseCountByTopic[c.topic.slug] = (courseCountByTopic[c.topic.slug] ?? 0) + 1;
    }
  }

  return (
    <div className="space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--ds-border)] pb-5">
        <div className="space-y-1">
          <h1 className="us-section-accent font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-3xl">
            CS Learning Paths
          </h1>
          <p className="max-w-[64ch] pl-3.5 text-sm text-[var(--ds-text-muted)]">
            Curated sequences of Computer Science courses in recommended order. Complete them to unlock verifiable path certificates.
          </p>
        </div>
        <span className="rounded-full border border-[#BFDBFE] bg-[var(--ds-primary-soft)] px-3.5 py-1.5 text-xs font-semibold tabular-nums text-[var(--ds-heading)] dark:border-[#3B82F6]/30">
          {list.length} {list.length === 1 ? 'curated path' : 'curated paths'}
        </span>
      </header>

      {list.length === 0 ? (
        <EmptyState
          title="Published paths appear here"
          description="Explore individual courses or follow one of the Computer Science specialization roadmaps below."
          action={{ label: 'Browse courses', href: '/dashboard/courses' }}
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <PathCard key={p.slug} path={p} href={`/dashboard/paths/${p.slug}`} />
          ))}
        </div>
      )}

      <section className="space-y-5 border-t border-[var(--ds-border)] pt-8">
        <div>
          <h2 className="us-section-accent font-display text-xl font-bold text-[var(--ds-heading)]">
            Specialization Roadmaps
          </h2>
          <p className="mt-1 pl-3.5 text-sm text-[var(--ds-text-muted)]">
            Recommended skills, topics, and milestones mapped to core CS domains.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAREER_PATHWAYS.map((track, idx) => (
            <Link
              key={track.slug}
              href={`/dashboard/courses?topic=${track.topicSlug}`}
              className="us-card us-card-hover group flex flex-col p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#1C4980] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FFC700]">
                  TRACK 0{idx + 1}
                </span>
                <Badge variant="outline">{track.estimatedWeeks}</Badge>
              </div>
              <h3 className="font-display mt-3 text-[16.5px] font-bold text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
                {track.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-[var(--ds-text-muted)]">
                {track.subtitle}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {track.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-canvas)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ds-text-muted)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-[var(--ds-border)]/70 pt-3.5 text-xs font-semibold text-[var(--ds-primary)]">
                <span className="text-[var(--ds-text-muted)]">
                  {courseCountByTopic[track.topicSlug] ?? 0} linked courses · {track.difficulty}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {LEARNING_PATHS.length > 0 && (
        <section className="space-y-5 border-t border-[var(--ds-border)] pt-8">
          <div>
            <h2 className="us-section-accent font-display text-xl font-bold text-[var(--ds-heading)]">
              Deep-Dive Engineering Tracks
            </h2>
            <p className="mt-1 pl-3.5 text-sm text-[var(--ds-text-muted)]">
              End-to-end curricula with milestone breakdowns, project builds, and skill matrices.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNING_PATHS.map((lp) => (
              <Link
                key={lp.id}
                href={`/dashboard/paths/${lp.slug}`}
                className="us-card us-card-hover group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--ds-text-muted)]">
                    <Badge variant="default">{lp.difficulty}</Badge>
                    <span className="font-mono">{lp.duration}</span>
                  </div>
                  <h3 className="font-display mt-3 text-[17px] font-bold text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
                    {lp.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[var(--ds-text-muted)]">{lp.role}</p>
                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--ds-text-muted)]">
                    {lp.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--ds-border)]/70 pt-3">
                  {lp.skills.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[#BFDBFE] bg-[var(--ds-primary-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ds-heading)] dark:border-[#3B82F6]/30"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
