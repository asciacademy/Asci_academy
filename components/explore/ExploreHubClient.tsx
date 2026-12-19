'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Code2, Compass, FolderGit2, Route, Search, Sparkles, X } from 'lucide-react';
import {
  Breadcrumbs,
  CareerPathCard,
  CourseCard,
  FilterControl,
  InlineCodeText,
  OpportunityCard,
  PaperCard,
  ProjectCard,
  SectionHeading,
  Select,
  Tabs,
  type TactileCourseItem,
  type TactileOpportunityItem,
} from '@/components/tactile';
import type { PathCardData } from '@/components/learn/PathCard';
import type { ProjectBlueprint } from '@/lib/craft-projects-data';
import type { PracticeProblemItem } from '@/lib/practice-problems';
import type { Topic } from '@/lib/types';

const SUGGESTIONS = ['Python', 'SQL', 'JavaScript', 'Docker', 'Hackathon', 'Remote', 'Git'] as const;

type ExploreCategory =
  | 'all'
  | 'courses'
  | 'paths'
  | 'challenges'
  | 'projects'
  | 'competitions'
  | 'hackathons'
  | 'internships'
  | 'jobs';

export default function ExploreHubClient({
  initialQuery = '',
  initialCategory = 'all',
  courses,
  topics,
  paths,
  projects,
  problems,
  opportunities,
}: {
  initialQuery?: string;
  initialCategory?: string;
  courses: TactileCourseItem[];
  topics: Topic[];
  paths: PathCardData[];
  projects: ProjectBlueprint[];
  problems: PracticeProblemItem[];
  opportunities: TactileOpportunityItem[];
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<ExploreCategory>(
    (['all', 'courses', 'paths', 'challenges', 'projects', 'competitions', 'hackathons', 'internships', 'jobs'].includes(
      initialCategory,
    )
      ? initialCategory
      : 'all') as ExploreCategory,
  );
  const [topicFilter, setTopicFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'relevance' | 'latest' | 'popular' | 'deadline'>('relevance');

  const needle = query.trim().toLowerCase();

  const filteredCourses = useMemo(() => {
    const list = courses.filter((c) => {
      if (topicFilter !== 'all' && c.topic?.slug !== topicFilter) return false;
      if (levelFilter !== 'all' && c.level !== levelFilter) return false;
      if (needle) {
        const hay = `${c.title} ${c.subtitle ?? ''} ${c.topic?.name ?? ''} ${c.instructor_name ?? ''}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
    if (sortBy === 'popular') {
      return [...list].sort((a, b) => (b.lessonCount ?? 0) - (a.lessonCount ?? 0));
    }
    return list;
  }, [courses, topicFilter, levelFilter, needle, sortBy]);

  const filteredPaths = useMemo(() => {
    return paths.filter((p) => {
      if (!needle) return true;
      return `${p.title} ${p.subtitle ?? ''}`.toLowerCase().includes(needle);
    });
  }, [paths, needle]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (levelFilter !== 'all' && p.difficulty.toLowerCase() !== levelFilter) return false;
      if (!needle) return true;
      return `${p.title} ${p.description} ${p.technologies.join(' ')} ${p.category}`.toLowerCase().includes(needle);
    });
  }, [projects, levelFilter, needle]);

  const filteredProblems = useMemo(() => {
    return problems.filter((p) => {
      if (levelFilter !== 'all' && p.difficulty.toLowerCase() !== levelFilter) return false;
      if (!needle) return true;
      return `${p.title} ${p.topic} ${p.language} ${p.statement}`.toLowerCase().includes(needle);
    });
  }, [problems, levelFilter, needle]);

  const filteredOpportunities = useMemo(() => {
    const mapKind: Partial<Record<ExploreCategory, string>> = {
      competitions: 'competition',
      hackathons: 'hackathon',
      internships: 'internship',
      jobs: 'job',
    };
    const targetKind = mapKind[category];

    const list = opportunities.filter((o) => {
      if (targetKind && o.kind !== targetKind) return false;
      if (remoteOnly && !(o.location ?? '').toLowerCase().includes('remote') && !(o.location ?? '').toLowerCase().includes('online')) {
        return false;
      }
      if (!needle) return true;
      return `${o.title} ${o.company} ${o.tags.join(' ')} ${o.location ?? ''} ${o.kind}`.toLowerCase().includes(needle);
    });

    if (sortBy === 'deadline') {
      return [...list].sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999'));
    }
    if (sortBy === 'latest') {
      return [...list].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
    }
    return list;
  }, [opportunities, category, remoteOnly, needle, sortBy]);

  const counts = {
    all:
      filteredCourses.length +
      filteredPaths.length +
      filteredProblems.length +
      filteredProjects.length +
      filteredOpportunities.length,
    courses: filteredCourses.length,
    paths: filteredPaths.length,
    challenges: filteredProblems.length,
    projects: filteredProjects.length,
    competitions: opportunities.filter((o) => o.kind === 'competition').length,
    hackathons: opportunities.filter((o) => o.kind === 'hackathon').length,
    internships: opportunities.filter((o) => o.kind === 'internship').length,
    jobs: opportunities.filter((o) => o.kind === 'job').length,
  };

  const tabs = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'courses', label: 'Courses', count: counts.courses },
    { id: 'paths', label: 'Paths', count: counts.paths },
    { id: 'challenges', label: 'Challenges', count: counts.challenges },
    { id: 'projects', label: 'Projects', count: counts.projects },
    { id: 'hackathons', label: 'Hackathons', count: counts.hackathons },
    { id: 'competitions', label: 'Competitions', count: counts.competitions },
    { id: 'internships', label: 'Internships', count: counts.internships },
    { id: 'jobs', label: 'Jobs', count: counts.jobs },
  ] as const;

  const showSection = (key: ExploreCategory) => category === 'all' || category === key;
  const isOppTab = ['competitions', 'hackathons', 'internships', 'jobs'].includes(category);
  const totalShown =
    (showSection('courses') ? filteredCourses.length : 0) +
    (showSection('paths') ? filteredPaths.length : 0) +
    (showSection('challenges') ? filteredProblems.length : 0) +
    (showSection('projects') ? filteredProjects.length : 0) +
    (category === 'all' || isOppTab ? filteredOpportunities.length : 0);

  const resetAll = () => {
    setQuery('');
    setCategory('all');
    setTopicFilter('all');
    setLevelFilter('all');
    setRemoteOnly(false);
    setSortBy('relevance');
  };

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Explore' }]} />
      <header className="space-y-4">
        <SectionHeading
          note="Central discovery ecosystem"
          title="Explore Everything on ASCI."
          subtitle="Search across self-paced engineering courses, learning paths, coding challenges, project blueprints, hackathons, competitions, internships, and jobs."
          underlineColor="#0D6EFD"
        />

        {/* Search & Sort Controls */}
        <PaperCard className="p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="tl-search-pill flex flex-1 items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F5F9FF] px-3.5 focus-within:border-[#0D6EFD] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0D6EFD]/15">
              <Search className="h-4 w-4 shrink-0 text-[var(--tl-ink-muted)]" aria-hidden />
              <label htmlFor="explore-search" className="sr-only">
                Search ASCI Academy
              </label>
              <input
                id="explore-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Python, SQL, React, Remote internships, Hackathons..."
                className="h-11 min-w-0 flex-1 bg-transparent text-[16px] text-[var(--tl-ink)] outline-none placeholder:text-[var(--tl-ink-subtle)] sm:text-[15px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--tl-ink-muted)] hover:bg-[var(--tl-paper-2)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label htmlFor="explore-sort" className="sr-only">
                Sort results
              </label>
              <Select
                id="explore-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="relevance">Sort: Relevance</option>
                <option value="latest">Sort: Latest</option>
                <option value="popular">Sort: Popular</option>
                <option value="deadline">Sort: Deadline</option>
              </Select>

              <button
                type="button"
                onClick={() => setRemoteOnly((v) => !v)}
                aria-pressed={remoteOnly}
                className={`tl-chip cursor-pointer ${
                  remoteOnly ? '!border-[var(--tl-ink)] !bg-[var(--tl-ink)] !text-white' : ''
                }`}
              >
                Remote / Online only
              </button>
            </div>
          </div>

          <div className="us-no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto border-t border-[var(--tl-rule)] pt-3 text-[12.5px] sm:flex-wrap sm:overflow-visible">
            <span className="shrink-0 font-semibold text-[var(--tl-ink-muted)]">Try searching:</span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="min-h-[34px] shrink-0 cursor-pointer rounded-full border border-[var(--tl-rule)] bg-[var(--tl-paper)] px-3 py-1 font-medium text-[var(--tl-ink-soft)] transition-colors hover:border-[var(--tl-blue)] hover:text-[var(--tl-blue)]"
              >
                {s}
              </button>
            ))}
          </div>
        </PaperCard>

        {/* Category Navigation Tabs */}
        <div className="overflow-x-auto pb-1">
          <Tabs
            items={tabs}
            activeId={category}
            onChange={(id) => setCategory(id as ExploreCategory)}
            ariaLabel="Explore categories"
          />
        </div>

        {/* Contextual Topic & Difficulty Filters */}
        {(showSection('courses') || showSection('projects') || showSection('challenges')) && (
          <div className="flex flex-col gap-3 rounded-2xl border border-[#DBEAFE] bg-[#F5F9FF] p-4">
            {topics.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="tl-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--tl-ink-muted)]">
                  Topic:
                </span>
                <FilterControl
                  label="Filter by topic"
                  options={[
                    { id: 'all', label: 'All topics' },
                    ...topics.map((t) => ({ id: t.slug, label: t.name })),
                  ]}
                  activeId={topicFilter}
                  onChange={setTopicFilter}
                />
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--tl-rule)] pt-3">
              <span className="tl-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--tl-ink-muted)]">
                Level:
              </span>
              <FilterControl
                label="Filter by difficulty"
                options={[
                  { id: 'all', label: 'Any level' },
                  { id: 'beginner', label: 'Beginner' },
                  { id: 'intermediate', label: 'Intermediate' },
                  { id: 'advanced', label: 'Advanced' },
                ]}
                activeId={levelFilter}
                onChange={setLevelFilter}
              />
            </div>
          </div>
        )}
      </header>

      {totalShown === 0 ? (
        <PaperCard className="p-10 text-center">
          <Compass className="mx-auto h-8 w-8 text-[var(--tl-blue)]" aria-hidden />
          <h2 className="mt-3 text-[18px] font-bold text-[var(--tl-ink)]">
            No matching results found
          </h2>
          <p className="mx-auto mt-1 max-w-[46ch] text-[14px] text-[var(--tl-ink-soft)]">
            Try clearing one of your active filters or searching a broader engineering topic.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="tl-btn tl-btn-primary mt-5 !text-[13.5px]"
          >
            Reset All Filters
          </button>
        </PaperCard>
      ) : (
        <div className="space-y-12">
          {showSection('courses') && filteredCourses.length > 0 && (
            <section aria-label="Courses">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="tl-display text-[22px]">Courses ({filteredCourses.length})</h2>
                <Link href="/courses" className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--tl-blue)] hover:underline">
                  Full Course Catalog <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCourses.slice(0, category === 'courses' ? 24 : 6).map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            </section>
          )}

          {showSection('challenges') && filteredProblems.length > 0 && (
            <section aria-label="Coding challenges">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="tl-display text-[22px]">Coding Challenges ({filteredProblems.length})</h2>
                <Link href="/practice" className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--tl-blue)] hover:underline">
                  Open Practice Arena <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProblems.map((p) => (
                  <PaperCard key={p.id} interactive accentCorner="blue" className="group flex flex-col p-5">
                    <Link href={`/practice?problem=${encodeURIComponent(p.id)}`} className="flex flex-1 flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <span className="tl-mono rounded-md bg-[var(--tl-blue-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--tl-blue)]">
                          {p.language === 'python' ? 'Python' : 'JavaScript'}
                        </span>
                        <span className="tl-mono text-[11.5px] font-semibold text-[var(--tl-ink-muted)]">
                          {p.difficulty}
                        </span>
                      </div>
                      <h3 className="mt-3 text-[16.5px] font-bold text-[var(--tl-ink)] group-hover:text-[var(--tl-blue)]">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13.5px] text-[var(--tl-ink-soft)]">
                        <InlineCodeText text={p.statement} />
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-bold text-[var(--tl-blue)]">
                        <Code2 className="h-4 w-4" aria-hidden /> Solve Challenge
                      </span>
                    </Link>
                  </PaperCard>
                ))}
              </div>
            </section>
          )}

          {showSection('projects') && filteredProjects.length > 0 && (
            <section aria-label="Projects">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="tl-display text-[22px]">Projects ({filteredProjects.length})</h2>
                <Link href="/projects" className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--tl-blue)] hover:underline">
                  All Projects <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
              <div className="grid gap-5 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={{
                      ...project,
                      href: `/projects/${project.slug}`,
                      actionLabel: 'Start Project',
                    }}
                  />
                ))}
              </div>
            </section>
          )}

          {showSection('paths') && filteredPaths.length > 0 && (
            <section aria-label="Learning paths">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="tl-display text-[22px]">Learning Paths ({filteredPaths.length})</h2>
                <Link href="/paths" className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--tl-blue)] hover:underline">
                  View All Paths <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredPaths.map((p, idx) => (
                  <CareerPathCard
                    key={p.slug}
                    title={p.title}
                    subtitle={p.subtitle ?? 'Curated course track leading to a path certificate.'}
                    href={`/paths/${p.slug}`}
                    courseCount={p.courseCount}
                    stepIndex={idx}
                  />
                ))}
              </div>
            </section>
          )}

          {(category === 'all' || isOppTab) && filteredOpportunities.length > 0 && (
            <section aria-label="Opportunities">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="tl-display text-[22px]">
                  Opportunities ({filteredOpportunities.length})
                </h2>
                <div className="flex gap-4">
                  <Link href="/compete" className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--tl-blue)] hover:underline">
                    Compete Hub <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                  <Link href="/career" className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--tl-blue)] hover:underline">
                    Career Portal <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredOpportunities
                  .slice(0, category === 'all' ? 9 : 36)
                  .map((item) => (
                    <OpportunityCard key={item.id} item={item} />
                  ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Helpful quick strip to Axel & Build */}
      <PaperCard className="bg-graph-paper flex flex-wrap items-center justify-between gap-4 border-[#DBEAFE] p-5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#FACC15] bg-[#FEF9C3] text-[#0F172A]">
            <Sparkles className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="text-[15px] font-bold text-[var(--tl-ink)]">
              Not sure where to start?
            </p>
            <p className="text-[13.5px] text-[var(--tl-ink-soft)]">
              Try interactive Python &amp; JS walkthroughs with Axel or follow a structured Learning Path.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/axel" className="tl-btn tl-btn-secondary !min-h-[38px] !text-[13px]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Meet Axel
          </Link>
          <Link href="/paths" className="tl-btn tl-btn-primary !min-h-[38px] !text-[13px]">
            <Route className="h-3.5 w-3.5" aria-hidden /> Explore Paths
          </Link>
          <Link href="/projects" className="tl-btn tl-btn-secondary !min-h-[38px] !text-[13px]">
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden /> Projects
          </Link>
        </div>
      </PaperCard>
    </div>
  );
}
