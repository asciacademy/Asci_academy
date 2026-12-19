import Link from 'next/link';
import { Archive, Check, ExternalLink, X } from 'lucide-react';
import { ConfirmButton } from '@/components/forms';
import { Card, EmptyState, PageHeader, StatusBadge, formatDate } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { reviewCourse } from '@/lib/course-actions';
import { LEVEL_LABEL, formatPaise } from '@/lib/courses';
import type { Course, CourseStatus } from '@/lib/types';

export const metadata = { title: 'Review courses' };

const TABS: { status: CourseStatus; label: string }[] = [
  { status: 'pending', label: 'In review' },
  { status: 'published', label: 'Live' },
  { status: 'rejected', label: 'Needs changes' },
  { status: 'archived', label: 'Archived' },
  { status: 'draft', label: 'Drafts' },
];

export default async function AdminCoursesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { supabase } = await requireProfile(['admin']);
  const requested = (await searchParams).status;
  const status = TABS.find((t) => t.status === requested)?.status ?? 'pending';

  const { data } = await supabase
    .from('courses')
    .select('*, topic:topics(id, slug, name)')
    .eq('status', status)
    .order(status === 'pending' ? 'submitted_at' : 'updated_at', { ascending: status === 'pending' })
    .limit(100);
  const courses = (data ?? []) as Course[];

  const counts = new Map<string, { lessons: number; modules: number }>();
  if (courses.length) {
    const ids = courses.map((c) => c.id);
    const [{ data: lessons }, { data: modules }] = await Promise.all([
      supabase.from('lessons').select('course_id').in('course_id', ids),
      supabase.from('course_modules').select('course_id').in('course_id', ids),
    ]);
    for (const c of ids) {
      counts.set(c, {
        lessons: (lessons ?? []).filter((l) => l.course_id === c).length,
        modules: (modules ?? []).filter((m) => m.course_id === c).length,
      });
    }
  }

  return (
    <>
      <PageHeader title="Course review" subtitle="Check each course for accuracy, clear structure and honest claims before it goes live." />
      <nav aria-label="Course status" className="mb-6 flex flex-wrap gap-2 border-b border-ink/10 pb-4">
        {TABS.map((t) => (
          <Link key={t.status} href={`?status=${t.status}`} aria-current={t.status === status ? 'page' : undefined}
            className={`rounded-lg px-3.5 py-1.5 text-[13px] font-bold ${t.status === status ? 'bg-blue text-white' : 'border border-ink/15 bg-white text-ink-soft hover:bg-paper-2'}`}>
            {t.label}
          </Link>
        ))}
      </nav>

      {courses.length === 0 ? (
        <EmptyState title={status === 'pending' ? 'No courses waiting for review' : 'Nothing here'} />
      ) : (
        <div className="space-y-4">
          {courses.map((c) => {
            const n = counts.get(c.id);
            return (
              <Card key={c.id} className="space-y-3 bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={c.status} />
                      <span className="pill-tag">{LEVEL_LABEL[c.level]}</span>
                      {c.topic && <span className="pill-tag">{c.topic.name}</span>}
                      {c.price_paise != null && <span className="pill-tag">Course Pass {formatPaise(c.price_paise)}</span>}
                    </div>
                    <h2 className="mt-1.5 text-[19px] font-extrabold leading-tight text-ink">{c.title}</h2>
                    <p className="mt-0.5 text-[13px] text-muted">
                      {c.instructor_name ?? 'Unknown instructor'} · {n?.modules ?? 0} modules · {n?.lessons ?? 0} lessons
                      {c.submitted_at && ` · Submitted ${formatDate(c.submitted_at)}`}
                      {c.enrolled_count > 0 && ` · ${c.enrolled_count} enrolled`}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Link href={`/courses/${c.slug}`} className="doodle-btn doodle-btn-sm"><ExternalLink className="h-3.5 w-3.5" /> Course page</Link>
                    <Link href={`/learn/${c.slug}`} className="doodle-btn doodle-btn-sm">Lessons</Link>
                  </div>
                </div>
                {c.subtitle && <p className="text-[14px] text-ink-soft">{c.subtitle}</p>}
                {c.review_note && <p className="rounded-xl bg-coral-soft p-3 text-[13px] text-coral">Last note: {c.review_note}</p>}

                <div className="flex flex-wrap items-end gap-3 border-t border-ink/10 pt-3">
                  {c.status !== 'published' && (
                    <form action={reviewCourse}>
                      <input type="hidden" name="id" value={c.id} />
                      <input type="hidden" name="decision" value="publish" />
                      <ConfirmButton variant="primary" confirm="Publish this course to everyone?">
                        <Check className="h-4 w-4" /> Publish
                      </ConfirmButton>
                    </form>
                  )}
                  {c.status === 'published' && (
                    <form action={reviewCourse}>
                      <input type="hidden" name="id" value={c.id} />
                      <input type="hidden" name="decision" value="archive" />
                      <ConfirmButton confirm="Hide this course from the catalog? Enrolled students keep access.">
                        <Archive className="h-4 w-4" /> Archive
                      </ConfirmButton>
                    </form>
                  )}
                  {c.status !== 'rejected' && c.status !== 'draft' && (
                    <form action={reviewCourse} className="flex flex-1 flex-wrap items-center gap-2">
                      <input type="hidden" name="id" value={c.id} />
                      <input name="note" placeholder="What should the instructor change?" maxLength={1000} className="doodle-input min-w-[220px] flex-1 py-2 text-[13px]" />
                      <input type="hidden" name="decision" value="reject" />
                      <ConfirmButton variant="danger"><X className="h-4 w-4" /> Send back</ConfirmButton>
                    </form>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
