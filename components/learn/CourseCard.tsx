import Link from 'next/link';
import { BookOpen, Clock, BarChart3, ArrowRight } from 'lucide-react';
import { LEVEL_LABEL, formatMinutes } from '@/lib/courses';
import type { Course } from '@/lib/types';
import CourseCoverArt from './CourseCoverArt';

type CoverInput = Pick<Course, 'title' | 'cover_url' | 'slug'> & {
  topic?: { slug?: string; name?: string } | null;
};

/** Course cover: instructor image, or bespoke topic-matched vector illustration. */
export function CourseCover({ course, className = '' }: { course: CoverInput; className?: string }) {
  if (course.cover_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={course.cover_url} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />
    );
  }
  return (
    <div aria-hidden className={`h-full w-full ${className}`}>
      <CourseCoverArt
        slug={course.slug}
        topicSlug={course.topic?.slug}
        title={course.title}
        topicName={course.topic?.name}
      />
    </div>
  );
}

export function LearnProgress({ value, className = '' }: { value: number; className?: string }) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div className={className}>
      <div className="flex items-center justify-between text-[12px] font-semibold text-[var(--ds-text-muted)]">
        <span>{pct === 100 ? 'Completed' : `${pct}% complete`}</span>
      </div>
      <div
        className="mt-1.5 h-2 w-full overflow-hidden rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface-muted)]"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full ${pct === 100 ? 'bg-[#059669]' : 'bg-[var(--ds-primary)]'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export type CourseCardData = Pick<Course, 'slug' | 'title' | 'subtitle' | 'cover_url' | 'level' | 'instructor_name'> & {
  topic?: { slug?: string; name: string } | null;
  lessonCount?: number;
  minutes?: number;
  progress?: number;
};

export default function CourseCard({ course, href }: { course: CourseCardData; href?: string }) {
  return (
    <Link
      href={href ?? `/courses/${course.slug}`}
      className="us-card us-card-hover group flex flex-col overflow-hidden focus-visible:outline-2 focus-visible:outline-[var(--ds-focus-ring)]"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--ds-border)] bg-[var(--ds-surface-muted)]">
        <CourseCover course={course} />
        {course.cover_url && (
          <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#063992] dark:bg-black/85 dark:text-[#29BFFB]">
            Free lessons
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {course.topic?.name && (
          <span className="inline-block w-fit rounded-full bg-[var(--ds-primary-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ds-primary-text)]">
            {course.topic.name}
          </span>
        )}
        <h3 className="mt-2.5 line-clamp-2 font-display text-[16.5px] font-semibold leading-snug tracking-[-0.015em] text-[var(--ds-heading)] transition-colors group-hover:text-[var(--ds-primary-text)]">
          {course.title}
        </h3>
        {course.subtitle && (
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--ds-text-muted)]">{course.subtitle}</p>
        )}
        {course.instructor_name && (
          <p className="mb-4 mt-2.5 text-[12px] font-medium text-[var(--ds-text-muted)]">{course.instructor_name}</p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ds-border)] pt-3.5 text-[12px] font-medium tabular-nums text-[var(--ds-text-muted)]">
          <div className="flex flex-wrap items-center gap-2.5 font-mono">
            <span className="inline-flex items-center gap-1">
              <BarChart3 className="h-3.5 w-3.5 text-[var(--ds-primary-text)]" aria-hidden="true" />
              {LEVEL_LABEL[course.level]}
            </span>
            {course.lessonCount != null && course.lessonCount > 0 && (
              <span className="inline-flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {course.lessonCount} lessons
              </span>
            )}
            {!!course.minutes && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatMinutes(course.minutes)}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--ds-primary-text)]">
            {course.progress != null && course.progress > 0 ? 'Resume' : 'View'}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
        {course.progress != null && <LearnProgress value={course.progress} className="mt-3" />}
      </div>
    </Link>
  );
}
