import { ArrowDown, ArrowUp, CheckCircle2, Trash2 } from 'lucide-react';
import { ActionForm, ConfirmButton, SubmitButton } from '@/components/forms';
import { Card, Field, Input } from '@/components/ui';
import { deleteQuestion, moveQuestion, saveQuizSettings } from '@/lib/course-actions';
import QuestionForm, { type EditableQuestion } from './QuestionForm';

const iconBtn = 'grid h-8 w-8 place-items-center rounded-lg border border-navy-border bg-white text-navy-soft hover:border-navy/30 hover:text-navy disabled:opacity-30';
const KIND_LABEL = { single: 'One answer', multi: 'Several answers', short: 'Typed answer' } as const;

export default function QuizEditor({
  quiz,
  courseId,
  passMark,
  questions,
}: {
  quiz: { id: string; max_attempts: number | null; shuffle: boolean };
  courseId: string;
  passMark: number;
  questions: EditableQuestion[];
}) {
  return (
    <div className="mt-6 max-w-[880px] space-y-5">
      <Card className="bg-white p-6">
        <h2 className="text-[17px] font-extrabold text-navy">Quiz settings</h2>
        <p className="mt-1 text-[13.5px] text-navy-muted">
          Learners pass with {passMark}% or more. Passing completes this lesson. Correct answers are shown only after a learner passes or runs out of attempts.
        </p>
        <ActionForm action={saveQuizSettings} className="mt-4 flex flex-wrap items-end gap-5">
          <input type="hidden" name="quiz_id" value={quiz.id} />
          <input type="hidden" name="course_id" value={courseId} />
          <Field label="Attempts allowed" htmlFor="max_attempts" hint="Empty = unlimited">
            <Input id="max_attempts" name="max_attempts" type="number" min={1} max={50} defaultValue={quiz.max_attempts ?? ''} className="w-36" />
          </Field>
          <label className="flex items-center gap-2 pb-3 text-[14px] font-semibold text-navy">
            <input type="checkbox" name="shuffle" defaultChecked={quiz.shuffle} className="h-4 w-4 accent-[var(--color-blue)]" />
            Shuffle questions and options
          </label>
          <SubmitButton size="sm">Save settings</SubmitButton>
        </ActionForm>
      </Card>

      <Card className="bg-white p-0">
        <div className="border-b border-navy-border p-5">
          <h2 className="text-[17px] font-extrabold text-navy">Questions ({questions.length})</h2>
          {questions.length === 0 && <p className="mt-1 text-[13.5px] text-navy-muted">Add at least one question before submitting the course.</p>}
        </div>
        <ol className="divide-y divide-navy-border">
          {questions.map((q, i) => (
            <li key={q.id} className="p-5">
              <div className="flex flex-wrap items-start gap-3">
                <span className="mt-0.5 text-[13px] font-bold text-navy-muted">{i + 1}.</span>
                <div className="min-w-0 flex-1">
                  <p className="whitespace-pre-line text-[14.5px] font-semibold text-navy">{q.prompt_md}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-navy-muted">
                    {KIND_LABEL[q.kind]}
                    {!q.answer && <span className="font-bold text-coral">· no answer key</span>}
                  </p>
                  {q.kind !== 'short' && (
                    <ul className="mt-2 space-y-1 text-[13.5px] text-navy-soft">
                      {q.options.map((o) => {
                        const right = q.answer?.choice === o.id || q.answer?.choices?.includes(o.id);
                        return (
                          <li key={o.id} className={`flex items-center gap-1.5 ${right ? 'font-semibold text-mint-dark' : ''}`}>
                            {right ? <CheckCircle2 className="h-3.5 w-3.5" /> : <span className="inline-block h-3.5 w-3.5" />}
                            {o.text}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {q.kind === 'short' && q.answer?.accepted && (
                    <p className="mt-2 font-mono text-[13px] text-mint-dark">{q.answer.accepted.join('  ·  ')}</p>
                  )}
                </div>
                <div className="flex gap-1">
                  {(['up', 'down'] as const).map((dir) => (
                    <form key={dir} action={moveQuestion}>
                      <input type="hidden" name="id" value={q.id} />
                      <input type="hidden" name="course_id" value={courseId} />
                      <input type="hidden" name="dir" value={dir} />
                      <button type="submit" className={iconBtn} disabled={dir === 'up' ? i === 0 : i === questions.length - 1} aria-label={`Move question ${dir}`}>
                        {dir === 'up' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                      </button>
                    </form>
                  ))}
                  <form action={deleteQuestion}>
                    <input type="hidden" name="id" value={q.id} />
                    <input type="hidden" name="course_id" value={courseId} />
                    <ConfirmButton variant="danger" confirm="Delete this question?"><Trash2 className="h-4 w-4" /><span className="sr-only">Delete question</span></ConfirmButton>
                  </form>
                </div>
              </div>
              <details className="mt-3">
                <summary className="cursor-pointer text-[13px] font-bold text-blue">Edit</summary>
                <div className="mt-3 rounded-xl border border-navy-border bg-canvas p-4">
                  <QuestionForm quizId={quiz.id} courseId={courseId} question={q} />
                </div>
              </details>
            </li>
          ))}
        </ol>
        <div className="border-t border-navy-border bg-canvas p-5">
          <h3 className="mb-3 text-[15px] font-extrabold text-navy">Add a question</h3>
          <QuestionForm quizId={quiz.id} courseId={courseId} />
        </div>
      </Card>
    </div>
  );
}
