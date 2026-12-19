import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import PublicShell from '@/components/learn/PublicShell';
import PathCard from '@/components/learn/PathCard';
import { PageHeader } from '@/components/ui/page-header';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { getCachedCoursesCatalog, getCachedPathsCatalog } from '@/lib/catalog';
import { CAREER_PATHWAYS } from '@/lib/career-paths-data';
import { LEARNING_PATHS } from '@/lib/learning-paths-data';

export const metadata = {
  title: 'Learning Paths',
  description: 'Follow ordered Computer Science learning paths and earn verifiable completion certificates.',
  alternates: { canonical: '/paths' },
};

export default async function PathsPage() {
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
    <PublicShell>
      <div className="space-y-12">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-semibold text-[var(--ds-heading)]">
                Learning Paths
              </span>
            </nav>
          }
          title="CS Learning Paths"
          description="Follow a curated sequence of Computer Science courses in recommended order instead of piecing together random playlists."
          actions={
            <span className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] px-3.5 py-1.5 text-xs font-semibold tabular-nums text-[var(--ds-primary-text)]">
              {list.length} {list.length === 1 ? 'curated path' : 'curated paths'}
            </span>
          }
        />

        {list.length === 0 ? (
          <EmptyState
            title="Published paths appear here"
            description="Browse individual Computer Science courses or start with one of the structured role roadmaps below."
            action={{ label: 'Browse courses', href: '/courses' }}
          />
        ) : (
          <section aria-labelledby="curated-paths-heading" className="space-y-5">
            <h2 id="curated-paths-heading" className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-2xl">
              Curated Course Sequences
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <PathCard key={p.slug} path={p} />
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="role-roadmaps-heading" className="space-y-5 border-t border-[var(--ds-border)] pt-10">
          <div className="space-y-1">
            <h2 id="role-roadmaps-heading" className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-2xl">
              Specialization Roadmaps
            </h2>
            <p className="text-sm text-[var(--ds-text-muted)]">
              Recommended skills, topics, and milestones mapped to core Computer Science domains.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAREER_PATHWAYS.map((track, idx) => (
              <Link
                key={track.slug}
                href={`/courses?topic=${track.topicSlug}`}
                className="us-card us-card-hover group flex flex-col p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#063992] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white dark:bg-[#006DFF]">
                    TRACK 0{idx + 1}
                  </span>
                  <Badge variant="outline">{track.estimatedWeeks}</Badge>
                </div>
                <h3 className="mt-3 font-display text-[17px] font-bold leading-snug text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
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
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {LEARNING_PATHS.length > 0 && (
          <section aria-labelledby="deep-tracks-heading" className="space-y-5 border-t border-[var(--ds-border)] pt-10">
            <div className="space-y-1">
              <h2 id="deep-tracks-heading" className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--ds-heading)] sm:text-2xl">
                Deep-Dive Engineering Tracks
              </h2>
              <p className="text-sm text-[var(--ds-text-muted)]">
                End-to-end curricula with milestone breakdowns, project builds, and skill matrices.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {LEARNING_PATHS.map((lp) => (
                <Link
                  key={lp.id}
                  href={`/paths/${lp.slug}`}
                  className="us-card us-card-hover group flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-[var(--ds-text-muted)]">
                      <Badge variant="default">{lp.difficulty}</Badge>
                      <span className="font-mono">{lp.duration}</span>
                    </div>
                    <h3 className="mt-3 font-display text-[17px] font-bold text-[var(--ds-heading)] group-hover:text-[var(--ds-primary)]">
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
                        className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ds-primary-text)]"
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
    </PublicShell>
  );
}
