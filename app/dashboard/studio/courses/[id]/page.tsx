import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDown, ArrowUp, Code2, ExternalLink, Eye, FileText, ListChecks, PlayCircle, Plus, Send, Trash2, Undo2, Archive } from 'lucide-react';
import { ActionForm, ConfirmButton, SubmitButton } from '@/components/forms';
import { Card, Field, Input, Notice, PageHeader, Select, StatusBadge, Textarea } from '@/components/ui';
import ClearErrorParam from '@/components/learn/ClearErrorParam';
import { requireProfile } from '@/lib/auth';
import {
  addLesson, addModule, deleteCourse, deleteLesson, deleteModule, moveLesson, moveModule, renameModule,
  setCourseStatus, updateCourseDetails,
} from '@/lib/course-actions';
import { LESSON_KIND_LABEL, formatPaise } from '@/lib/courses';
import { LEVELS, type Course, type CourseModule, type Lesson, type PriceBand, type Topic } from '@/lib/types';

export const metadata = { title: 'Edit course' };

const iconBtn = 'grid h-8 w-8 place-items-center rounded-lg border border-navy-border bg-white text-navy-soft hover:border-navy/30 hover:text-navy disabled:opacity-30';

export default async function CourseBuilderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string; error?: string }>;
}) {
  const { id } = await params;
  const { tab: rawTab, error } = await searchParams;
  const tab = rawTab === 'details' ? 'details' : 'curriculum';
  const { supabase, profile } = await requireProfile(['instructor', 'admin']);

  const { data: course } = await supabase.from('courses').select('*').eq('id', id).maybeSingle<Course>();
  if (!course || (profile.role !== 'admin' && course.instructor_id !== profile.id)) notFound();

  const [{ data: modules }, { data: lessons }, { data: topics }, { data: bands }, { data: quizQs }, { data: codeProblems }] = await Promise.all([
    supabase.from('course_modules').select('id, course_id, title, position').eq('course_id', id).order('position'),
    supabase.from('lessons').select('id, course_id, module_id, title, kind, position, required, est_minutes, video_url, body_md').eq('course_id', id).order('position'),
    supabase.from('topics').select('id, name').order('position'),
    supabase.from('price_bands').select('level, min_paise, max_paise'),
    supabase.from('quiz_questions').select('quiz:quizzes(lesson_id)').eq('course_id', id),
    supabase.from('code_problems').select('lesson_id, tests, lesson:lessons!inner(course_id)').eq('lesson.course_id', id),
  ]);
  // Quiz lessons count as empty until they have a question.
  const quizLessonsWithQuestions = new Set(
    ((quizQs ?? []) as unknown as { quiz: { lesson_id: string } | null }[]).map((q) => q.quiz?.lesson_id).filter(Boolean),
  );
  const codeWithTests = new Set(((codeProblems ?? []) as { lesson_id: string; tests: unknown[] }[]).filter((c) => c.tests?.length).map((c) => c.lesson_id));
  const isEmpty = (l: Lesson) =>
    l.kind === 'video' ? !l.video_url : l.kind === 'quiz' ? !quizLessonsWithQuestions.has(l.id) : l.kind === 'code' ? !codeWithTests.has(l.id) : !l.body_md;
  const mods = (modules ?? []) as CourseModule[];
  const allLessons = (lessons ?? []) as Lesson[];
  const band = ((bands ?? []) as PriceBand[]).find((b) => b.level === course.level);
  const isLive = course.status === 'published' || course.status === 'archived';
  const emptyLessons = allLessons.filter(isEmpty);

  const statusActions = (
    <>
      <Link href={`/courses/${course.slug}`} className="doodle-btn doodle-btn-sm"><ExternalLink className="h-3.5 w-3.5" /> Course page</Link>
      {allLessons.length > 0 && <Link href={`/learn/${course.slug}`} className="doodle-btn doodle-btn-sm"><Eye className="h-3.5 w-3.5" /> Preview</Link>}
      {['draft', 'rejected', 'archived'].includes(course.status) && (
        <form action={setCourseStatus}>
          <input type="hidden" name="id" value={course.id} />
          <input type="hidden" name="to" value="pending" />
          <ConfirmButton variant="primary" confirm="Send this course to the ASCI team for review?">
            <Send className="h-3.5 w-3.5" /> Submit for review
          </ConfirmButton>
        </form>
      )}
      {course.status === 'pending' && (
        <form action={setCourseStatus}>
          <input type="hidden" name="id" value={course.id} />
          <input type="hidden" name="to" value="draft" />
          <ConfirmButton><Undo2 className="h-3.5 w-3.5" /> Withdraw</ConfirmButton>
        </form>
      )}
      {course.status === 'published' && (
        <form action={setCourseStatus}>
          <input type="hidden" name="id" value={course.id} />
          <input type="hidden" name="to" value="archived" />
          <ConfirmButton confirm="Hide this course from the catalog? Enrolled students keep access.">
            <Archive className="h-3.5 w-3.5" /> Archive
          </ConfirmButton>
        </form>
      )}
    </>
  );

  return (
    <>
      <PageHeader
        title={<span className="flex flex-wrap items-center gap-3">{course.title} <StatusBadge status={course.status} /></span>}
        subtitle={<Link href="/dashboard/studio" className="hover:text-navy">← All my courses</Link>}
        action={statusActions}
      />

      {error && <><ClearErrorParam /><Notice tone="error" className="mb-5">{error}</Notice></>}
      {course.status === 'rejected' && course.review_note && (
        <Notice tone="error" className="mb-5"><strong>Changes requested:</strong> {course.review_note}</Notice>
      )}
      {course.status === 'pending' && <Notice tone="info" className="mb-5">In review. You can keep editing; the team sees your latest version.</Notice>}
      {course.status === 'published' && <Notice tone="success" className="mb-5">Live. Lesson edits go live straight away.</Notice>}

      <nav aria-label="Course editor" className="mb-6 flex gap-2 border-b border-navy-border pb-3">
        {(['curriculum', 'details'] as const).map((t) => (
          <Link key={t} href={t === 'curriculum' ? '?' : '?tab=details'} aria-current={tab === t ? 'page' : undefined}
            className={`rounded-lg px-3.5 py-1.5 text-[13.5px] font-bold capitalize ${tab === t ? 'bg-navy text-white' : 'text-navy-soft hover:bg-paper-2'}`}>
            {t}
          </Link>
        ))}
      </nav>

      {tab === 'curriculum' ? (
        <div className="max-w-[880px] space-y-4">
          {emptyLessons.length > 0 && (
            <Notice tone="info">{emptyLessons.length} lesson{emptyLessons.length === 1 ? ' has' : 's have'} no content yet.</Notice>
          )}
          {mods.map((m, mi) => {
            const items = allLessons.filter((l) => l.module_id === m.id);
            return (
              <Card key={m.id} className="bg-white p-0">
                <div className="flex flex-wrap items-center gap-2 border-b border-navy-border p-4">
                  <span className="text-[13px] font-bold text-navy-muted">Module {mi + 1}</span>
                  <form action={renameModule} className="flex min-w-[200px] flex-1 items-center gap-2">
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="course_id" value={course.id} />
                    <label htmlFor={`mod-${m.id}`} className="sr-only">Module title</label>
                    <input id={`mod-${m.id}`} name="title" defaultValue={m.title} maxLength={120} required className="doodle-input flex-1 py-1.5 text-[14.5px] font-bold" />
                    <button type="submit" className="doodle-btn doodle-btn-sm">Save</button>
                  </form>
                  <div className="flex gap-1">
                    {(['up', 'down'] as const).map((dir) => (
                      <form key={dir} action={moveModule}>
                        <input type="hidden" name="id" value={m.id} />
                        <input type="hidden" name="course_id" value={course.id} />
                        <input type="hidden" name="dir" value={dir} />
                        <button type="submit" className={iconBtn} disabled={dir === 'up' ? mi === 0 : mi === mods.length - 1} aria-label={`Move module ${dir}`}>
                          {dir === 'up' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                        </button>
                      </form>
                    ))}
                  </div>
                  <form action={deleteModule}>
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="course_id" value={course.id} />
                    <ConfirmButton variant="danger" confirm={`Delete "${m.title}" and its ${items.length} lessons?`}><Trash2 className="h-4 w-4" /><span className="sr-only">Delete module</span></ConfirmButton>
                  </form>
                </div>

                <ul className="divide-y divide-navy-border">
                  {items.map((l, li) => {
                    const empty = isEmpty(l);
                    return (
                      <li key={l.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                        {l.kind === 'video' ? <PlayCircle className="h-4 w-4 shrink-0 text-blue" aria-hidden /> : l.kind === 'quiz' ? <ListChecks className="h-4 w-4 shrink-0 text-blue" aria-hidden /> : l.kind === 'code' ? <Code2 className="h-4 w-4 shrink-0 text-blue" aria-hidden /> : <FileText className="h-4 w-4 shrink-0 text-blue" aria-hidden />}
                        <Link href={`/dashboard/studio/courses/${course.id}/lessons/${l.id}`} className="min-w-0 flex-1 truncate text-[14.5px] font-semibold text-navy hover:text-blue">
                          {l.title}
                        </Link>
                        <span className="text-[12.5px] text-navy-muted">
                          {LESSON_KIND_LABEL[l.kind]}{l.est_minutes ? ` · ${l.est_minutes} min` : ''}{!l.required ? ' · optional' : ''}
                        </span>
                        {empty && <span className="rounded-full bg-yellow-soft px-2 py-0.5 text-[11.5px] font-bold text-navy">Empty</span>}
                        <div className="flex gap-1">
                          {(['up', 'down'] as const).map((dir) => (
                            <form key={dir} action={moveLesson}>
                              <input type="hidden" name="id" value={l.id} />
                              <input type="hidden" name="course_id" value={course.id} />
                              <input type="hidden" name="dir" value={dir} />
                              <button type="submit" className={iconBtn} disabled={dir === 'up' ? li === 0 : li === items.length - 1} aria-label={`Move lesson ${dir}`}>
                                {dir === 'up' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                              </button>
                            </form>
                          ))}
                        </div>
                        <Link href={`/dashboard/studio/courses/${course.id}/lessons/${l.id}`} className="doodle-btn doodle-btn-sm">Edit</Link>
                        <form action={deleteLesson}>
                          <input type="hidden" name="id" value={l.id} />
                          <input type="hidden" name="course_id" value={course.id} />
                          <ConfirmButton variant="danger" confirm={`Delete lesson "${l.title}"?`}><Trash2 className="h-4 w-4" /><span className="sr-only">Delete lesson</span></ConfirmButton>
                        </form>
                      </li>
                    );
                  })}
                </ul>

                <form action={addLesson} className="flex flex-wrap items-center gap-2 border-t border-navy-border bg-paper-2/50 p-3">
                  <input type="hidden" name="module_id" value={m.id} />
                  <input type="hidden" name="course_id" value={course.id} />
                  <input type="hidden" name="open" value="1" />
                  <label htmlFor={`new-lesson-${m.id}`} className="sr-only">New lesson title</label>
                  <input id={`new-lesson-${m.id}`} name="title" maxLength={160} placeholder="New lesson title" className="doodle-input min-w-[200px] flex-1 py-1.5 text-[14px]" />
                  <label htmlFor={`kind-${m.id}`} className="sr-only">Lesson type</label>
                  <select id={`kind-${m.id}`} name="kind" defaultValue="reading" className="doodle-input w-auto py-1.5 text-[14px]">
                    <option value="reading">Reading</option>
                    <option value="video">Video</option>
                    <option value="quiz">Quiz</option>
                    <option value="code">Coding</option>
                  </select>
                  <button type="submit" className="doodle-btn doodle-btn-sm"><Plus className="h-4 w-4" /> Add lesson</button>
                </form>
              </Card>
            );
          })}

          <form action={addModule} className="flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-navy/25 bg-white p-4">
            <input type="hidden" name="course_id" value={course.id} />
            <label htmlFor="new-module" className="sr-only">New module title</label>
            <input id="new-module" name="title" maxLength={120} placeholder={mods.length ? 'Next module title' : 'First module title, e.g. Getting started'} className="doodle-input min-w-[220px] flex-1 py-2" />
            <button type="submit" className="doodle-btn doodle-btn-primary doodle-btn-sm"><Plus className="h-4 w-4" /> Add module</button>
          </form>
          <p className="text-[12.5px] text-navy-muted">Coding lessons run in the learner&apos;s browser (JavaScript or Python).</p>
        </div>
      ) : (
        <Card className="max-w-[760px] bg-white p-6">
          <ActionForm action={updateCourseDetails} className="space-y-5">
            <input type="hidden" name="id" value={course.id} />
            <Field label="Title" htmlFor="title" required>
              <Input id="title" name="title" required minLength={3} maxLength={120} defaultValue={course.title} />
            </Field>
            <Field label="One-line summary" htmlFor="subtitle">
              <Input id="subtitle" name="subtitle" maxLength={200} defaultValue={course.subtitle ?? ''} />
            </Field>
            <Field label="Description" htmlFor="description" hint="Markdown supported">
              <Textarea id="description" name="description" rows={7} maxLength={8000} defaultValue={course.description ?? ''} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Level" htmlFor="level">
                <Select id="level" name="level" defaultValue={course.level}>
                  {LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
                </Select>
              </Field>
              <Field label="Topic" htmlFor="topic_id">
                <Select id="topic_id" name="topic_id" defaultValue={course.topic_id ?? ''}>
                  <option value="">No topic</option>
                  {((topics ?? []) as Pick<Topic, 'id' | 'name'>[]).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </Select>
              </Field>
            </div>
            <Field label="What learners will be able to do" htmlFor="outcomes" hint="One per line, up to 12">
              <Textarea id="outcomes" name="outcomes" rows={5} defaultValue={course.outcomes.join('\n')} />
            </Field>
            <Field label="Prerequisites" htmlFor="prerequisites" hint="One per line">
              <Textarea id="prerequisites" name="prerequisites" rows={3} defaultValue={course.prerequisites.join('\n')} />
            </Field>
            <Field label="Cover image link" htmlFor="cover_url" hint="Optional, https://">
              <Input id="cover_url" name="cover_url" type="url" defaultValue={course.cover_url ?? ''} placeholder="https://…/cover.jpg" />
            </Field>
            {!isLive && (
              <Field label="Course link" htmlFor="slug" hint={`/courses/${course.slug}`}>
                <Input id="slug" name="slug" maxLength={80} defaultValue={course.slug} pattern="[a-z0-9\-]+" />
              </Field>
            )}
            <Field
              label="Course Pass price (₹)"
              htmlFor="price"
              hint={band ? `Allowed for this level: ${formatPaise(band.min_paise)}–${formatPaise(band.max_paise)}` : 'No range set for this level yet'}
            >
              <Input
                id="price" name="price" inputMode="numeric"
                defaultValue={course.price_paise != null ? String(course.price_paise / 100) : ''}
                disabled={isLive && profile.role !== 'admin'}
                placeholder={band ? String(band.min_paise / 100) : 'Leave empty for now'}
              />
            </Field>
            {isLive && profile.role !== 'admin' && (
              <>
                <input type="hidden" name="price" value={course.price_paise != null ? String(course.price_paise / 100) : ''} />
                <p className="-mt-3 text-[12.5px] text-navy-muted">The ASCI team changes prices of live courses.</p>
              </>
            )}
            <SubmitButton>Save details</SubmitButton>
          </ActionForm>

          {['draft', 'rejected'].includes(course.status) && (
            <form action={deleteCourse} className="mt-8 border-t border-navy-border pt-5">
              <input type="hidden" name="id" value={course.id} />
              <ConfirmButton variant="danger" confirm="Delete this course and all its lessons? This can't be undone.">
                <Trash2 className="h-4 w-4" /> Delete course
              </ConfirmButton>
            </form>
          )}
        </Card>
      )}
    </>
  );
}
