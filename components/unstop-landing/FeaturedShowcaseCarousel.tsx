'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Database,
  Globe,
  Layers,
  Terminal,
} from 'lucide-react';
import { CourseCover, LearnProgress } from '@/components/learn/CourseCard';
import { AnimatedTabPill } from '@/components/tactile';
import { EMIL_EASE_OUT } from '@/components/motion/EmilMotion';
import { LEVEL_LABEL, formatMinutes } from '@/lib/courses';
import type { HomeCourse, HomeTopic } from '@/components/home/types';

const TRACK_PREVIEWS = [
  {
    id: 'track-python',
    Icon: Terminal,
    title: 'Python Systems & Algorithms',
    subtitle: 'Data structures, problem solving, and browser-tested coding labs.',
    topic: 'Programming',
    href: '/courses?topic=programming',
    meta: 'Browser runner',
  },
  {
    id: 'track-web',
    Icon: Globe,
    title: 'Full-Stack Web & SQL',
    subtitle: 'Relational queries, REST APIs, and modern frontend architecture.',
    topic: 'Web & SQL',
    href: '/courses?topic=web-development',
    meta: 'Hands-on SQL',
  },
  {
    id: 'track-cloud',
    Icon: Cloud,
    title: 'Git, Linux & Docker Essentials',
    subtitle: 'Version control workflows, containers, and shipping production code.',
    topic: 'Cloud & DevOps',
    href: '/courses?topic=cloud-devops',
    meta: 'Real tooling',
  },
  {
    id: 'track-paths',
    Icon: Layers,
    title: 'Guided Engineering Paths',
    subtitle: 'Step-by-step course sequences leading to verifiable certificates.',
    topic: 'Learning Paths',
    href: '/paths',
    meta: 'Public proof',
  },
] as const;

export default function FeaturedShowcaseCarousel({
  courses,
  inProgress = [],
  topics,
}: {
  courses: HomeCourse[];
  inProgress?: HomeCourse[];
  topics: HomeTopic[];
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [activeTopic, setActiveTopic] = useState<string>('all');

  const scrollByCards = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const filtered =
    activeTopic === 'all'
      ? courses
      : courses.filter((c) => c.topic?.slug === activeTopic);

  const supplemental =
    activeTopic === 'all' && filtered.length < 3
      ? TRACK_PREVIEWS.slice(0, 3 - filtered.length)
      : [];

  return (
    <section id="courses" className="scroll-mt-20 border-b border-[#E2E8F0] bg-[#F6F8FA] py-16 sm:py-20">
      <div className="us-container space-y-10">
        {/* Signed-in In-Progress Shelf */}
        {inProgress.length > 0 && (
          <div className="rounded-2xl border border-[#DBEAFE] bg-[#F5F9FF] p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[14.5px] font-semibold text-[#0F172A]">
                Continue learning ({inProgress.length})
              </span>
              <Link
                href="/dashboard/learning"
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0D6EFD] hover:underline"
              >
                My learning
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {inProgress.slice(0, 3).map((c) => (
                <Link
                  key={c.id}
                  href={`/learn/${c.slug}`}
                  className="tl-card-interactive group flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-4"
                >
                  <p className="text-[12px] font-semibold text-[#0D6EFD]">
                    {c.topic?.name ?? 'In progress'}
                  </p>
                  <h3 className="mt-1 line-clamp-1 text-[15px] font-semibold text-[#0F172A] group-hover:text-[#0D6EFD]">
                    {c.title}
                  </h3>
                  {c.progress != null && <LearnProgress value={c.progress} className="mt-3" />}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Featured Courses */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-[24px] font-bold tracking-[-0.028em] text-[#0F172A] sm:text-[30px]">
                Featured courses
              </h2>
              <p className="mt-1.5 text-[15px] text-[#475569]">
                Self-paced courses with quizzes and browser coding exercises
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCards(-1)}
                aria-label="Scroll courses left"
                className="hidden h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-[border-color,background-color,color,transform] duration-150 hover:border-[#93C5FD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD] active:scale-[0.95] sm:grid"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCards(1)}
                aria-label="Scroll courses right"
                className="hidden h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-[border-color,background-color,color,transform] duration-150 hover:border-[#93C5FD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD] active:scale-[0.95] sm:grid"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Link
                href="/courses"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-4 text-[13px] font-semibold text-[#0D6EFD] transition-[background-color,border-color,transform] duration-150 hover:bg-[#DBEAFE]/70 active:scale-[0.97]"
              >
                <span>View all courses</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>

          {topics.length > 0 && (
            <div className="us-no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-[#E2E8F0] bg-white p-1">
              {[
                { slug: 'all', name: 'All topics', count: undefined as number | undefined },
                ...topics.map((t) => ({ slug: t.slug, name: t.name, count: t.count })),
              ].map((t) => {
                const active = activeTopic === t.slug;
                return (
                  <button
                    key={t.slug}
                    type="button"
                    onClick={() => setActiveTopic(t.slug)}
                    aria-pressed={active}
                    className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors duration-150 ${
                      active ? 'text-white' : 'text-[#475569] hover:text-[#1C4980]'
                    }`}
                  >
                    {active && (
                      <AnimatedTabPill
                        layoutId="featured-topic-pill"
                        className="absolute inset-0 rounded-full bg-[#0D6EFD]"
                      />
                    )}
                    <span className="relative z-10">{t.name}</span>
                    {t.count != null && (
                      <span className="relative z-10 font-mono text-[11px] tabular-nums opacity-80">
                        {t.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Balanced 3-Card Desktop Grid */}
          <motion.div
            key={activeTopic}
            ref={railRef}
            initial={reduce ? false : { opacity: 0, y: 6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2, ease: EMIL_EASE_OUT }}
            className="us-no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
          >
            {filtered.slice(0, 6).map((c) => (
              <Link
                key={c.id}
                href={`/courses/${c.slug}`}
                className="group tl-card-interactive flex w-[min(84vw,320px)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white lg:w-auto"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <CourseCover course={c} />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 text-[16px] font-bold leading-snug text-[#1C4980] transition-colors duration-150 group-hover:text-[#0D6EFD]">
                    {c.title}
                  </h3>

                  {c.subtitle && (
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[#475569]">
                      {c.subtitle}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3.5 text-[12px]">
                    <div className="flex min-w-0 items-center gap-2 whitespace-nowrap font-mono font-medium tabular-nums text-[#64748B]">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#0D6EFD]" aria-hidden />
                        {c.lessonCount ?? 0} lessons
                      </span>
                      <span aria-hidden className="text-[#CBD5E1]">|</span>
                      <span>
                        {c.minutes ? formatMinutes(c.minutes) : LEVEL_LABEL[c.level]}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 font-bold text-[#0D6EFD]">
                      Free
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </div>
                </div>
              </Link>
            ))}

            {supplemental.map((t) => {
              const Icon = t.Icon ?? Database;
              return (
                <Link
                  key={t.id}
                  href={t.href}
                  className="group tl-card-interactive flex w-[min(84vw,300px)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E2E2E2] bg-white lg:w-auto"
                >
                  <div className="flex aspect-[16/10] items-center justify-between border-b border-[#E2E2E2] bg-[#F6F8FA] p-4">
                    <span className="rounded-full bg-[#F2F8FE] px-2.5 py-0.5 text-[11px] font-bold text-[#0073E6]">
                      {t.topic}
                    </span>
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#DEEDFC] bg-white text-[#0073E6]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-2 text-[15px] font-bold leading-[1.35] text-[#1C4980] transition-colors duration-150 group-hover:text-[#0073E6]">
                      {t.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#475569]">
                      {t.subtitle}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-[#F1F5F9] pt-3.5 text-[12.5px] font-bold text-[#0073E6]">
                      <span className="font-mono text-[11.5px] font-medium text-[#64748B]">{t.meta}</span>
                      <span className="inline-flex items-center gap-1">
                        Explore
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
