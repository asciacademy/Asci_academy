import Link from 'next/link';
import { CheckCircle2, Code2 } from 'lucide-react';
import { ButtonLink, EmptyState, PageHeader } from '@/components/ui';
import { requireProfile } from '@/lib/auth';

export const metadata = { title: 'Practice' };

type Row = {
  id: string;
  title: string;
  course: { slug: string; title: string; status: string } | null;
  problem: { language: string } | null;
};

/** Every coding exercise in published courses, with what this learner has solved. */
export default async function PracticePage() {
  const { supabase, profile } = await requireProfile();
  const [{ data }, { data: done }] = await Promise.all([
    supabase
      .from('lessons')
      .select('id, title, course:courses!inner(slug, title, status), problem:code_problems(language)')
      .eq('kind', 'code')
      .eq('course.status', 'published')
      .order('title'),
    supabase.from('lesson_progress').select('lesson_id').eq('user_id', profile.id),
  ]);
  const rows = ((data ?? []) as unknown as Row[]).filter((r) => r.course && r.problem);
  const solved = new Set((done ?? []).map((d) => d.lesson_id));

  return (
    <>
      <PageHeader title="Practice" subtitle="Coding exercises from every course. They run in your browser in JavaScript or Python." />
      <div className="us-navy-band mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:px-6">
        <div>
          <p className="font-mono text-[11.5px] font-bold uppercase tracking-wider text-[#FFC700]">
            Open Coding Sandbox
          </p>
          <p className="font-display mt-1 text-[16px] font-bold text-white">
            Want instant standalone DSA &amp; language drills with live browser tests?
          </p>
        </div>
        <Link
          href="/dashboard/practice/arena"
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FFC700] px-5 text-xs font-bold text-[#1C4980] transition-opacity hover:opacity-95"
        >
          Open Practice Workbench →
        </Link>
      </div>
      {rows.length === 0 ? (
        <EmptyState title="No coding exercises yet" icon={<Code2 className="h-6 w-6" />} action={<ButtonLink href="/dashboard/courses" variant="primary">Browse courses</ButtonLink>}>
          Exercises appear here as instructors add them to their courses.
        </EmptyState>
      ) : (
        <>
          <p className="mb-3 text-[13.5px] font-semibold text-[var(--ds-text-muted)]">{rows.filter((r) => solved.has(r.id)).length} of {rows.length} solved</p>
          <ul className="us-card divide-y divide-[var(--ds-border)] overflow-hidden">
            {rows.map((r) => (
              <li key={r.id}>
                <Link href={`/learn/${r.course!.slug}/${r.id}`} className="flex items-center gap-3 px-5 py-4 transition-colors hover:bg-[var(--ds-primary-soft)]/50">
                  {solved.has(r.id) ? <CheckCircle2 className="h-5 w-5 shrink-0 text-[#059669]" aria-label="Solved" /> : <Code2 className="h-5 w-5 shrink-0 text-[var(--ds-text-muted)]" aria-hidden />}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-bold text-[var(--ds-heading)]">{r.title}</span>
                    <span className="block truncate text-[13px] text-[var(--ds-text-muted)]">{r.course!.title}</span>
                  </span>
                  <span className="shrink-0 rounded-full border border-[#FDE68A] bg-[var(--us-tint-amber)] px-2.5 py-0.5 text-[12px] font-bold text-[#B45309] dark:text-[#FCD34D]">
                    {r.problem!.language === 'python' ? 'Python' : 'JavaScript'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
