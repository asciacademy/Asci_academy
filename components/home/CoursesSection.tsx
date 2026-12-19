import Link from 'next/link';
import { ArrowRight, BarChart3, BookOpen, Clock } from 'lucide-react';
import CourseCard, { CourseCover } from '@/components/learn/CourseCard';
import { LEVEL_LABEL, formatMinutes } from '@/lib/courses';
import type { HomeCourse, HomeTopic } from './types';

/** Topics that have courses, spotlight course, and newest courses. Renders nothing until published. */
export default function CoursesSection({ courses, topics }: { courses: HomeCourse[]; topics: HomeTopic[] }) {
  if (!courses.length) return null;
  const [spotlight, ...rest] = courses;

  return (
    <section id="courses" className="scroll-mt-20 py-16 sm:py-24">
      <div className="hm-container">
        {/* Split Head Block */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="hm-display text-[clamp(2rem,2.8vw+0.8rem,3.25rem)] text-[var(--hm-ink)]">
              Courses to start today
            </h2>
            <p className="mt-3 max-w-[54ch] text-[16px] leading-relaxed text-[var(--hm-ink-2)]">
              Practical, self-paced courses across software engineering. Open any lesson free once you sign in.
            </p>
          </div>
          <Link href="/courses" className="hm-btn hm-btn-outline shrink-0">
            All courses
          </Link>
        </div>

        {/* Ruled Topic Tabs */}
        {topics.length > 0 && (
          <nav
            aria-label="Topics"
            className="mt-8 flex flex-wrap gap-2 border-y-2 border-[var(--hm-ink)] py-3"
          >
            <Link
              href="/courses"
              aria-current="page"
              className="border-2 border-[var(--hm-ink)] bg-[var(--hm-ink)] px-3.5 py-1.5 text-[13.5px] font-bold text-[var(--hm-paper-3)]"
            >
              All topics
            </Link>
            {topics.map((t) => (
              <Link
                key={t.slug}
                href={`/courses?topic=${t.slug}`}
                className="inline-flex items-center gap-2 border-2 border-[var(--hm-ink)] bg-[var(--hm-paper-3)] px-3.5 py-1.5 text-[13px] font-bold text-[var(--hm-ink)] transition-colors hover:bg-[var(--hm-yellow)]"
              >
                <span>{t.name}</span>
                <span className="hm-num text-[12px] text-[var(--hm-muted)]">{t.count}</span>
              </Link>
            ))}
          </nav>
        )}

        {/* Spotlight Featured Course */}
        {spotlight && (
          <Link
            href={`/courses/${spotlight.slug}`}
            className="hm-box-heavy group mt-8 grid overflow-hidden transition-colors hover:bg-white lg:grid-cols-[1.08fr_1fr]"
          >
            <div className="hm-mono-photo relative aspect-[16/9] border-b-[3px] border-[var(--hm-ink)] bg-[var(--hm-ink)] lg:aspect-auto lg:min-h-[300px] lg:border-b-0 lg:border-r-[3px]">
              <CourseCover course={spotlight} />
              <span className="hm-fill-yellow absolute left-0 top-0 border-b-2 border-r-2 border-[var(--hm-ink)] px-3 py-1 text-[12.5px] font-bold">
                Featured, free
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-[13px] font-bold text-[var(--hm-blue)]">
                  {spotlight.topic?.name ?? 'Software engineering'}
                </p>

                <h3 className="hm-display mt-2 text-[24px] leading-[1.08] text-[var(--hm-ink)] group-hover:text-[var(--hm-blue)] sm:text-[28px]">
                  {spotlight.title}
                </h3>

                {spotlight.subtitle && (
                  <p className="mt-3 max-w-[50ch] text-[15.5px] leading-relaxed text-[var(--hm-ink-2)]">
                    {spotlight.subtitle}
                  </p>
                )}

                {spotlight.instructor_name && (
                  <p className="mt-4 text-[13.5px] text-[var(--hm-muted)]">
                    Instructor: <strong className="font-semibold text-[var(--hm-ink)]">{spotlight.instructor_name}</strong>
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--hm-ink)] pt-4">
                <div className="flex flex-wrap items-center gap-4 text-[13px] font-semibold tabular-nums text-[var(--hm-ink-2)]">
                  <span className="inline-flex items-center gap-1.5">
                    <BarChart3 className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                    {LEVEL_LABEL[spotlight.level]}
                  </span>
                  {spotlight.lessonCount != null && (
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                      {spotlight.lessonCount} lessons
                    </span>
                  )}
                  {!!spotlight.minutes && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                      {formatMinutes(spotlight.minutes)}
                    </span>
                  )}
                </div>
                <span className="hm-btn hm-btn-ink min-h-[40px] px-4 text-[12.5px]">
                  Start learning
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Course Grid */}
        {rest.length > 0 && (
          <div
            data-stagger
            className={`mt-6 grid gap-6 sm:grid-cols-2 ${rest.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}
          >
            {rest.map((c) => (
              <div key={c.id} className="hm-mono-photo flex [&>a]:w-full">
                <CourseCard course={c} />
              </div>
            ))}
            {rest.length % 3 === 2 && rest.length > 2 && (
              <Link
                href="/courses"
                className="flex flex-col justify-between border-2 border-[var(--hm-ink)] bg-[var(--hm-paper-2)] p-6 transition-colors hover:bg-[var(--hm-paper-3)]"
              >
                <div>
                  <p className="text-[13px] font-bold text-[var(--hm-blue)]">Full catalog</p>
                  <h3 className="hm-display mt-2 text-[22px] text-[var(--hm-ink)]">
                    Explore every free course on ASCI
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--hm-ink-2)]">
                    Filter by topic, difficulty level, or keyword to find your next skill.
                  </p>
                </div>
                <span className="hm-link mt-6 inline-block w-fit text-[14px] font-bold text-[var(--hm-ink)]">
                  Browse all courses
                </span>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
