import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Eye, Trash2 } from 'lucide-react';
import { ActionForm, ConfirmButton, SubmitButton } from '@/components/forms';
import { Card, Field, Input, PageHeader, Textarea } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { deleteLesson, updateLesson } from '@/lib/course-actions';
import type { Course, Lesson } from '@/lib/types';
import LessonKindFields from './LessonKindFields';
import QuizEditor from './QuizEditor';
import CodeProblemEditor, { type CodeProblem } from './CodeProblemEditor';
import LessonFiles from './LessonFiles';
import type { EditableQuestion } from './QuestionForm';

export const metadata = { title: 'Edit lesson' };

export default async function LessonEditorPage({ params }: { params: Promise<{ id: string; lessonId: string }> }) {
  const { id, lessonId } = await params;
  const { supabase, profile } = await requireProfile(['instructor', 'admin']);

  const [{ data: course }, { data: lesson }] = await Promise.all([
    supabase.from('courses').select('id, slug, title, instructor_id, pass_mark').eq('id', id).maybeSingle<Pick<Course, 'id' | 'slug' | 'title' | 'instructor_id' | 'pass_mark'>>(),
    supabase.from('lessons').select('*').eq('id', lessonId).eq('course_id', id).maybeSingle<Lesson>(),
  ]);
  if (!course || !lesson || (profile.role !== 'admin' && course.instructor_id !== profile.id)) notFound();

  const { data: files } = await supabase.from('lesson_files').select('id, label').eq('lesson_id', lesson.id).order('created_at');
  const { data: codeProblem } = lesson.kind === 'code'
    ? await supabase.from('code_problems').select('language, function_name, starter_code, tests').eq('lesson_id', lesson.id).maybeSingle<CodeProblem>()
    : { data: null };

  let quiz: { id: string; max_attempts: number | null; shuffle: boolean } | null = null;
  let questions: EditableQuestion[] = [];
  if (lesson.kind === 'quiz') {
    const { data } = await supabase.from('quizzes').select('id, max_attempts, shuffle').eq('lesson_id', lesson.id).maybeSingle();
    quiz = data;
    if (quiz) {
      const { data: qs } = await supabase
        .from('quiz_questions')
        .select('id, kind, prompt_md, options, position, key:quiz_answer_keys(answer, explanation_md)')
        .eq('quiz_id', quiz.id)
        .order('position');
      questions = ((qs ?? []) as unknown as (Omit<EditableQuestion, 'answer' | 'explanation_md'> & {
        key: { answer: EditableQuestion['answer']; explanation_md: string | null } | null;
      })[]).map(({ key, ...q }) => ({ ...q, answer: key?.answer ?? null, explanation_md: key?.explanation_md ?? null }));
    }
  }

  return (
    <>
      <PageHeader
        title="Edit lesson"
        subtitle={<Link href={`/dashboard/studio/courses/${course.id}`} className="hover:text-navy">← {course.title}</Link>}
        action={<Link href={`/learn/${course.slug}/${lesson.id}`} className="doodle-btn doodle-btn-sm"><Eye className="h-3.5 w-3.5" /> Preview</Link>}
      />
      <Card className="max-w-[880px] bg-white p-6">
        <ActionForm action={updateLesson} className="space-y-5">
          <input type="hidden" name="id" value={lesson.id} />
          <input type="hidden" name="course_id" value={course.id} />
          <Field label="Lesson title" htmlFor="title" required>
            <Input id="title" name="title" required maxLength={160} defaultValue={lesson.title} />
          </Field>
          <LessonKindFields kind={lesson.kind} videoUrl={lesson.video_url ?? ''} />
          <Field label={lesson.kind === 'video' ? 'Notes under the video' : lesson.kind === 'quiz' ? 'Intro above the quiz (optional)' : lesson.kind === 'code' ? 'Task description' : 'Lesson content'} htmlFor="body_md" hint="Markdown: # headings, **bold**, `code`, ``` code blocks ```, lists, links">
            <Textarea id="body_md" name="body_md" rows={lesson.kind === 'quiz' ? 4 : lesson.kind === 'code' ? 8 : 18} maxLength={50000} defaultValue={lesson.body_md ?? ''} className="font-mono text-[13.5px] leading-relaxed" />
          </Field>
          <div className="flex flex-wrap items-end gap-6">
            <Field label="Estimated minutes" htmlFor="est_minutes">
              <Input id="est_minutes" name="est_minutes" type="number" min={1} max={600} defaultValue={lesson.est_minutes ?? ''} className="w-32" />
            </Field>
            <label className="flex items-center gap-2 pb-3 text-[14px] font-semibold text-navy">
              <input type="checkbox" name="required" defaultChecked={lesson.required} className="h-4 w-4 accent-[var(--color-blue)]" />
              Required to complete the course
            </label>
          </div>
          <SubmitButton>Save lesson</SubmitButton>
        </ActionForm>

        <form action={deleteLesson} className="mt-8 border-t border-navy-border pt-5">
          <input type="hidden" name="id" value={lesson.id} />
          <input type="hidden" name="course_id" value={course.id} />
          <input type="hidden" name="back" value="1" />
          <ConfirmButton variant="danger" confirm="Delete this lesson? Learners lose their progress on it."><Trash2 className="h-4 w-4" /> Delete lesson</ConfirmButton>
        </form>
      </Card>
      <LessonFiles courseId={course.id} lessonId={lesson.id} files={files ?? []} />
      {lesson.kind === 'code' && codeProblem && <CodeProblemEditor lessonId={lesson.id} courseId={course.id} problem={codeProblem} />}
      {lesson.kind === 'code' && !codeProblem && <p className="mt-6 text-[14px] text-navy-muted">Save the lesson once to create its exercise.</p>}
      {lesson.kind === 'quiz' && quiz && <QuizEditor quiz={quiz} courseId={course.id} passMark={course.pass_mark} questions={questions} />}
      {lesson.kind === 'quiz' && !quiz && (
        <p className="mt-6 text-[14px] text-navy-muted">Save the lesson once to create its quiz.</p>
      )}
    </>
  );
}
