'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Route } from 'lucide-react';
import {
  AnimatedTabPill,
  CourseCard,
  PaperCard,
  ScrollAnimation,
  SectionHeading,
  type TactileCourseItem,
} from '@/components/tactile';
import type { HomeTopic } from '@/components/home/types';
import type { PathCardData } from '@/components/learn/PathCard';
import type { CourseLevel } from '@/lib/types';

const LEVEL_TABS: { id: 'all' | CourseLevel; label: string }[] = [
  { id: 'all', label: 'All Levels' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
];

const ROLE_QUICK_LINKS = [
  { label: 'Python & Fundamentals', href: '/courses?topic=programming' },
  { label: 'Frontend & Web Dev', href: '/courses?topic=web-development' },
  { label: 'SQL & Data Thinking', href: '/courses?topic=data-ai' },
  { label: 'Linux & Containers', href: '/courses?topic=cloud-devops' },
  { label: 'Git & Team Workflow', href: '/courses?topic=tools-workflow' },
  { label: 'Interview Readiness', href: '/courses?topic=career-skills' },
];

/**
 * BAND 2 — Interactive Course Catalog Showcase (Asymmetric Flagship + Crisp Grid + Sliding Tab Motion)
 */
export function CourseCatalogShowcase({
  courses,
  inProgress,
  topics,
}: {
  courses: TactileCourseItem[];
  inProgress: TactileCourseItem[];
  topics: HomeTopic[];
}) {
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<'all' | CourseLevel>('all');

  const visibleCourses = useMemo(() => {
    const filtered = courses.filter((c) => {
      if (selectedTopic !== 'all' && c.topic?.slug !== selectedTopic) return false;
      if (selectedLevel !== 'all' && c.level !== selectedLevel) return false;
      return true;
    });
    return filtered.slice(0, 6);
  }, [courses, selectedTopic, selectedLevel]);

  const showAsymmetricLead = visibleCourses.length >= 4 && selectedTopic === 'all' && selectedLevel === 'all';
  const leadCourse = showAsymmetricLead ? visibleCourses[0] : null;
  const gridCourses = showAsymmetricLead ? visibleCourses.slice(1) : visibleCourses;

  return (
    <section id="courses" className="scroll-mt-20 py-16 sm:py-20">
      <div className="tl-container">
        <ScrollAnimation>
          <SectionHeading
            note="Curriculum directory"
            title="Explore Our Course Catalog."
            subtitle="Choose any software discipline below. Every course pairs crisp engineering explanations with hands-on exercises and quizzes."
            underlineColor="#1C49C2"
            action={
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--tl-blue)] hover:underline"
              >
                <span>View full catalog</span>
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
        </ScrollAnimation>

        {/* Signed-in In-Progress Shelf */}
        {inProgress.length > 0 && (
          <div className="mt-7 rounded-2xl border border-[#1C49C2]/20 bg-[#E9EFFC]/55 p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="text-[14px] font-bold text-[var(--tl-blue)]">
                Continue where you left off ({inProgress.length})
              </p>
              <Link
                href="/dashboard/learning"
                className="text-[13px] font-bold text-[var(--tl-blue)] hover:underline"
              >
                My learning →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {inProgress.slice(0, 3).map((course) => (
                <CourseCard key={course.id} course={course} tag="In progress" />
              ))}
            </div>
          </div>
        )}

        {/* Topic & Level Filter Controls with Sliding Animated Indicators */}
        <div className="mt-8 flex flex-col gap-3 border-b border-[var(--tl-rule)] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Course topics">
            {[
              { slug: 'all', name: 'All Topics' },
              ...topics.map((t) => ({ slug: t.slug, name: t.name })),
            ].map((topic) => {
              const active = selectedTopic === topic.slug;
              return (
                <button
                  key={topic.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTopic(topic.slug)}
                  className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'border border-[var(--tl-rule)] bg-white text-[var(--tl-ink-soft)] hover:border-[var(--tl-ink)] hover:text-[var(--tl-ink)]'
                  }`}
                >
                  {active && (
                    <AnimatedTabPill
                      layoutId="home-topic-active"
                      className="absolute inset-0 rounded-full bg-[var(--tl-ink)]"
                    />
                  )}
                  <span className="relative z-10">{topic.name}</span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex shrink-0 flex-wrap items-center gap-0.5 self-start rounded-full border border-[var(--tl-rule)] bg-white p-1 lg:self-auto">
            {LEVEL_TABS.map((lvl) => {
              const active = selectedLevel === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSelectedLevel(lvl.id)}
                  className={`relative whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--tl-blue)]'
                      : 'text-[var(--tl-ink-muted)] hover:text-[var(--tl-ink)]'
                  }`}
                >
                  {active && (
                    <AnimatedTabPill
                      layoutId="home-level-active"
                      className="absolute inset-0 rounded-full bg-[var(--tl-blue-soft)]"
                    />
                  )}
                  <span className="relative z-10">{lvl.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Flagship + Clean Course Grid */}
        {visibleCourses.length > 0 ? (
          <div className="mt-7 space-y-6">
            {leadCourse && (
              <ScrollAnimation>
                <CourseCard course={leadCourse} featured tag="Start Here" />
              </ScrollAnimation>
            )}
            <ScrollAnimation stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gridCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </ScrollAnimation>
          </div>
        ) : (
          <PaperCard className="mt-7 p-10 text-center">
            <BookOpen className="mx-auto h-7 w-7 text-[var(--tl-blue)]" aria-hidden />
            <p className="mt-3 text-[16px] font-bold text-[var(--tl-ink)]">
              No courses match this topic &amp; level combination
            </p>
            <p className="mt-1 text-[13.5px] text-[var(--tl-ink-muted)]">
              Reset filters or browse all courses in our catalog.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTopic('all');
                setSelectedLevel('all');
              }}
              className="tl-btn tl-btn-secondary mt-4 !rounded-full !text-[13px]"
            >
              Show All Courses
            </button>
          </PaperCard>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--tl-rule)] pt-5">
          <p className="text-[13.5px] text-[var(--tl-ink-muted)]">
            Showing <strong className="text-[var(--tl-ink)]">{visibleCourses.length}</strong> of{' '}
            <strong className="text-[var(--tl-ink)]">{courses.length}</strong> published courses
          </p>
          <Link href="/courses" className="tl-btn tl-btn-secondary !rounded-full !text-[13.5px]">
            <span>Open Full Course Catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * BAND 4 — Structured Learning Paths (Coursera Specializations)
 */
export function LearningPathsShowcase({ paths }: { paths: PathCardData[] }) {
  return (
    <section
      id="paths"
      className="scroll-mt-20 py-16 sm:py-20"
    >
      <div className="tl-container">
        <ScrollAnimation>
          <SectionHeading
            note="Guided sequences"
            title="Follow a Learning Path."
            subtitle="Combine individual courses into an ordered specialization track—complete every course on the sequence to earn a path certificate."
            underlineColor="#FFD43B"
            action={
              <Link
                href="/paths"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--tl-blue)] hover:underline"
              >
                <span>All learning paths</span>
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
        </ScrollAnimation>

        {paths.length > 0 && (
          <ScrollAnimation stagger className="mt-8 grid gap-5 md:grid-cols-2">
            {paths.map((p, idx) => (
              <Link
                key={p.slug}
                href={`/paths/${p.slug}`}
                className="tl-card tl-card-interactive group flex flex-col justify-between bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--tl-blue-soft)] px-3 py-0.5 text-[11.5px] font-bold text-[var(--tl-blue)]">
                      <Route className="h-3.5 w-3.5" aria-hidden />
                      Track 0{idx + 1}
                    </span>
                    <span className="tl-mono text-[12px] font-semibold text-[var(--tl-ink-muted)]">
                      {p.courseCount ?? 0} {p.courseCount === 1 ? 'course' : 'courses'}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[19px] font-bold text-[var(--tl-ink)] transition-colors group-hover:text-[var(--tl-blue)]">
                    {p.title}
                  </h3>
                  {p.subtitle && (
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--tl-ink-soft)]">
                      {p.subtitle}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--tl-rule)] pt-4 text-[13px] font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#166B3E]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden />
                    Includes path certificate
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--tl-blue)]">
                    Open roadmap <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </ScrollAnimation>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-[12.5px] font-semibold text-[var(--tl-ink-muted)]">
            Filter by track focus:
          </span>
          {ROLE_QUICK_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-[var(--tl-rule)] bg-white px-3 py-1 text-[12.5px] font-medium text-[var(--tl-ink-soft)] transition-colors hover:border-[var(--tl-blue)] hover:text-[var(--tl-blue)]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
