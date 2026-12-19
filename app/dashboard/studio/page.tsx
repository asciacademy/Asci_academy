import Link from 'next/link';
import { BookOpen, PenTool, PlusCircle, Users } from 'lucide-react';
import { CourseCover } from '@/components/learn/CourseCard';
import { ButtonLink, EmptyState, PageHeader, StatusBadge, formatDate } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { LEVEL_LABEL } from '@/lib/courses';
import type { Course } from '@/lib/types';

export const metadata = { title: 'Course studio' };

const HINT: Record<Course['status'], string> = {
  draft: 'Draft — only you can see it.',
  pending: 'Waiting for the ASCI team to review.',
  published: 'Live in the catalog.',
  rejected: 'Sent back with notes — update and resubmit.',
  archived: 'Hidden from the catalog. Enrolled students keep access.',
};

export default async function StudioPage() {
  const { supabase, profile } = await requireProfile(['instructor', 'admin']);
  const { data } = await supabase
    .from('courses')
    .select('*')
    .eq('instructor_id', profile.id)
    .order('updated_at', { ascending: false });
  const courses = (data ?? []) as Course[];

  const lessonCounts = new Map<string, number>();
  if (courses.length) {
    const { data: lessons } = await supabase.from('lessons').select('course_id').in('course_id', courses.map((c) => c.id));
    for (const l of lessons ?? []) lessonCounts.set(l.course_id, (lessonCounts.get(l.course_id) ?? 0) + 1);
  }
  const live = courses.filter((c) => c.status === 'published');
  const learners = courses.reduce((n, c) => n + c.enrolled_count, 0);

  return (
    <>
      <PageHeader
        title="Course studio"
        subtitle="Build courses as modules and lessons. Submit a course when it's ready; the ASCI team reviews it before it goes live."
        action={<ButtonLink href="/dashboard/studio/courses/new" variant="primary"><PlusCircle className="h-4 w-4" /> New course</ButtonLink>}
      />

      {courses.length > 0 && (
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Courses', value: courses.length, icon: PenTool },
            { label: 'Live', value: live.length, icon: BookOpen },
            { label: 'Enrolled learners', value: learners, icon: Users },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-navy-border bg-white p-5">
              <s.icon className="h-5 w-5 text-blue" aria-hidden />
              <p className="mt-3 text-[28px] font-black leading-none text-navy">{s.value}</p>
              <p className="mt-1 text-[13px] font-semibold text-navy-muted">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {courses.length === 0 ? (
        <EmptyState
          title="Create your first course"
          icon={<PenTool className="h-6 w-6 text-blue" />}
          action={<ButtonLink href="/dashboard/studio/courses/new" variant="primary">Start a course</ButtonLink>}
        >
          Give it a title, add modules, then fill them with video and reading lessons.
        </EmptyState>
      ) : (
        <ul className="space-y-3">
          {courses.map((c) => (
            <li key={c.id}>
              <Link
                href={`/dashboard/studio/courses/${c.id}`}
                className="flex items-center gap-4 rounded-2xl border border-navy-border bg-white p-3 pr-5 transition-shadow hover:shadow-[0_6px_20px_rgba(16,29,58,0.08)]"
              >
                <div className="hidden h-[72px] w-[128px] shrink-0 overflow-hidden rounded-xl bg-paper-2 sm:block"><CourseCover course={c} /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-[16px] font-extrabold text-navy">{c.title}</p>
                    <StatusBadge status={c.status} />
                  </div>
                  <p className="mt-0.5 text-[13px] text-navy-muted">
                    {LEVEL_LABEL[c.level]} · {lessonCounts.get(c.id) ?? 0} lessons · {c.enrolled_count} enrolled · Updated {formatDate(c.updated_at)}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-navy-subtle">{HINT[c.status]}</p>
                </div>
                <span className="hidden text-[13.5px] font-bold text-blue sm:inline">Edit →</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
