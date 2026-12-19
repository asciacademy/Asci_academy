import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Archive, ArrowDown, ArrowUp, ExternalLink, Plus, Send, Trash2, Undo2 } from 'lucide-react';
import { ActionForm, ConfirmButton, SubmitButton } from '@/components/forms';
import ClearErrorParam from '@/components/learn/ClearErrorParam';
import { Card, Field, Input, Notice, PageHeader, StatusBadge, Textarea } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { LEVEL_LABEL } from '@/lib/courses';
import { addPathCourse, deletePath, movePathCourse, removePathCourse, setPathStatus, updatePath } from '@/lib/path-actions';
import type { Course, LearningPath } from '@/lib/types';

export const metadata = { title: 'Edit path' };

const iconBtn = 'grid h-8 w-8 place-items-center rounded-lg border border-navy-border bg-white text-navy-soft hover:border-navy/30 hover:text-navy disabled:opacity-30';
type C = Pick<Course, 'id' | 'slug' | 'title' | 'level' | 'status' | 'instructor_name'>;

export default async function EditPathPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { id } = await params;
  const { error } = await searchParams;
  const { supabase } = await requireProfile(['admin']);

  const [{ data: path }, { data: links }, { data: published }] = await Promise.all([
    supabase.from('paths').select('*').eq('id', id).maybeSingle<LearningPath>(),
    supabase.from('path_courses').select('position, course:courses(id, slug, title, level, status, instructor_name)').eq('path_id', id).order('position'),
    supabase.from('courses').select('id, slug, title, level, status, instructor_name').eq('status', 'published').order('title'),
  ]);
  if (!path) notFound();
  const courses = ((links ?? []) as unknown as { course: C | null }[]).map((l) => l.course).filter((c): c is C => Boolean(c));
  const inPath = new Set(courses.map((c) => c.id));
  const addable = ((published ?? []) as C[]).filter((c) => !inPath.has(c.id));

  const statusForm = (to: string, label: React.ReactNode, variant?: 'primary' | 'danger', confirm?: string) => (
    <form action={setPathStatus}>
      <input type="hidden" name="id" value={path.id} />
      <input type="hidden" name="to" value={to} />
      <ConfirmButton variant={variant} confirm={confirm}>{label}</ConfirmButton>
    </form>
  );

  return (
    <>
      <PageHeader
        title={<span className="flex flex-wrap items-center gap-3">{path.title} <StatusBadge status={path.status} /></span>}
        subtitle={<Link href="/dashboard/admin/paths" className="hover:text-navy">← All paths</Link>}
        action={
          <>
            {path.status !== 'draft' && <Link href={`/paths/${path.slug}`} className="doodle-btn doodle-btn-sm"><ExternalLink className="h-3.5 w-3.5" /> Path page</Link>}
            {path.status !== 'published' && statusForm('published', <><Send className="h-3.5 w-3.5" /> Publish</>, 'primary', 'Publish this path to everyone?')}
            {path.status === 'published' && statusForm('archived', <><Archive className="h-3.5 w-3.5" /> Archive</>, undefined, 'Hide this path? Learners who joined keep their progress.')}
            {path.status === 'archived' && statusForm('draft', <><Undo2 className="h-3.5 w-3.5" /> Back to draft</>)}
          </>
        }
      />
      {error && <><ClearErrorParam /><Notice tone="error" className="mb-5">{error}</Notice></>}

      <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
        <Card className="bg-white p-0">
          <div className="border-b border-navy-border p-5">
            <h2 className="text-[17px] font-extrabold text-navy">Courses in order ({courses.length})</h2>
            <p className="mt-1 text-[13px] text-navy-muted">Only published courses can be added.</p>
          </div>
          {courses.length === 0 ? (
            <p className="p-5 text-[14px] text-navy-muted">No courses yet.</p>
          ) : (
            <ol className="divide-y divide-navy-border">
              {courses.map((c, i) => (
                <li key={c.id} className="flex flex-wrap items-center gap-3 p-4">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-soft text-[13px] font-bold text-blue">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14.5px] font-bold text-navy">{c.title}</p>
                    <p className="text-[12.5px] text-navy-muted">
                      {LEVEL_LABEL[c.level]}{c.instructor_name ? ` · ${c.instructor_name}` : ''}
                      {c.status !== 'published' && <span className="font-bold text-coral"> · {c.status}</span>}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    {(['up', 'down'] as const).map((dir) => (
                      <form key={dir} action={movePathCourse}>
                        <input type="hidden" name="path_id" value={path.id} />
                        <input type="hidden" name="course_id" value={c.id} />
                        <input type="hidden" name="dir" value={dir} />
                        <button type="submit" className={iconBtn} disabled={dir === 'up' ? i === 0 : i === courses.length - 1} aria-label={`Move ${c.title} ${dir}`}>
                          {dir === 'up' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                        </button>
                      </form>
                    ))}
                    <form action={removePathCourse}>
                      <input type="hidden" name="path_id" value={path.id} />
                      <input type="hidden" name="course_id" value={c.id} />
                      <ConfirmButton variant="danger" confirm={`Remove ${c.title} from this path?`}><Trash2 className="h-4 w-4" /><span className="sr-only">Remove</span></ConfirmButton>
                    </form>
                  </div>
                </li>
              ))}
            </ol>
          )}
          <form action={addPathCourse} className="flex flex-wrap items-center gap-2 border-t border-navy-border bg-canvas p-4">
            <input type="hidden" name="path_id" value={path.id} />
            <label htmlFor="add-course" className="sr-only">Course to add</label>
            <select id="add-course" name="course_id" className="doodle-input min-w-[220px] flex-1 py-2 text-[14px]" disabled={!addable.length} defaultValue="">
              <option value="" disabled>{addable.length ? 'Choose a published course' : 'All published courses are in this path'}</option>
              {addable.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
            <button type="submit" className="doodle-btn doodle-btn-primary doodle-btn-sm" disabled={!addable.length}><Plus className="h-4 w-4" /> Add course</button>
          </form>
        </Card>

        <Card className="bg-white p-6">
          <h2 className="mb-4 text-[17px] font-extrabold text-navy">Details</h2>
          <ActionForm action={updatePath} className="space-y-4">
            <input type="hidden" name="id" value={path.id} />
            <Field label="Title" htmlFor="title" required>
              <Input id="title" name="title" required minLength={3} maxLength={120} defaultValue={path.title} />
            </Field>
            <Field label="One-line summary" htmlFor="subtitle">
              <Input id="subtitle" name="subtitle" maxLength={200} defaultValue={path.subtitle ?? ''} />
            </Field>
            <Field label="Description" htmlFor="description" hint="Markdown supported">
              <Textarea id="description" name="description" rows={5} maxLength={8000} defaultValue={path.description ?? ''} />
            </Field>
            <Field label="Link" htmlFor="slug" hint={`/paths/${path.slug}`}>
              <Input id="slug" name="slug" maxLength={80} defaultValue={path.slug} pattern="[a-z0-9\-]+" />
            </Field>
            <Field label="Cover image link" htmlFor="cover_url" hint="Optional, https://">
              <Input id="cover_url" name="cover_url" type="url" defaultValue={path.cover_url ?? ''} />
            </Field>
            <label className="flex items-start gap-2 text-[14px] text-navy">
              <input type="checkbox" name="sequential" defaultChecked={path.sequential} className="mt-1 h-4 w-4 accent-[var(--color-blue)]" />
              <span><strong>Take courses in order.</strong> <span className="text-navy-muted">Later courses show as locked on the path page until the one before is finished.</span></span>
            </label>
            <SubmitButton size="sm">Save details</SubmitButton>
          </ActionForm>
          {path.status === 'draft' && (
            <form action={deletePath} className="mt-6 border-t border-navy-border pt-4">
              <input type="hidden" name="id" value={path.id} />
              <ConfirmButton variant="danger" confirm="Delete this draft path?"><Trash2 className="h-4 w-4" /> Delete path</ConfirmButton>
            </form>
          )}
        </Card>
      </div>
    </>
  );
}
