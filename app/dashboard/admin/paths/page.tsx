import Link from 'next/link';
import { Route } from 'lucide-react';
import { ActionForm, SubmitButton } from '@/components/forms';
import { Card, EmptyState, Field, Input, PageHeader, StatusBadge, formatDate } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { createPath } from '@/lib/path-actions';
import type { LearningPath } from '@/lib/types';

export const metadata = { title: 'Learning paths' };

export default async function AdminPathsPage() {
  const { supabase } = await requireProfile(['admin']);
  const [{ data }, { data: links }, { data: joins }] = await Promise.all([
    supabase.from('paths').select('*').order('updated_at', { ascending: false }),
    supabase.from('path_courses').select('path_id'),
    supabase.from('path_enrollments').select('path_id'),
  ]);
  const paths = (data ?? []) as LearningPath[];
  const count = (rows: { path_id: string }[] | null, id: string) => (rows ?? []).filter((r) => r.path_id === id).length;

  return (
    <>
      <PageHeader title="Learning paths" subtitle="Chain published courses into a track. Learners who finish every course in a path with a Course Pass get a path certificate." />

      <Card className="mb-8 max-w-[640px] bg-white p-6">
        <h2 className="mb-4 text-[16px] font-extrabold text-navy">New path</h2>
        <ActionForm action={createPath} className="space-y-4">
          <Field label="Title" htmlFor="title" required>
            <Input id="title" name="title" required minLength={3} maxLength={120} placeholder="e.g. Become a web developer" />
          </Field>
          <Field label="One-line summary" htmlFor="subtitle" hint="Optional">
            <Input id="subtitle" name="subtitle" maxLength={200} />
          </Field>
          <SubmitButton size="sm">Create path</SubmitButton>
        </ActionForm>
      </Card>

      {paths.length === 0 ? (
        <EmptyState title="No paths yet" icon={<Route className="h-6 w-6" />}>Create a path, add courses in order, then publish it.</EmptyState>
      ) : (
        <ul className="space-y-3">
          {paths.map((p) => (
            <li key={p.id}>
              <Link href={`/dashboard/admin/paths/${p.id}`} className="flex flex-wrap items-center gap-3 rounded-2xl border border-navy-border bg-white p-4 hover:shadow-[0_6px_20px_rgba(16,29,58,0.08)]">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-[16px] font-extrabold text-navy">{p.title}</p>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="mt-0.5 text-[13px] text-navy-muted">
                    {count(links, p.id)} courses · {count(joins, p.id)} learners · Updated {formatDate(p.updated_at)}
                  </p>
                </div>
                <span className="text-[13.5px] font-bold text-blue">Edit →</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
