'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { SubmitButton } from '@/components/forms';
import { Notice } from '@/components/ui';
import { saveQuestion } from '@/lib/course-actions';

export type EditableQuestion = {
  id: string;
  kind: 'single' | 'multi' | 'short';
  prompt_md: string;
  options: { id: string; text: string }[];
  answer: { choice?: string; choices?: string[]; accepted?: string[] } | null;
  explanation_md: string | null;
};

const SLOTS = 6;
const KINDS = [
  { value: 'single', label: 'One correct answer' },
  { value: 'multi', label: 'Several correct answers' },
  { value: 'short', label: 'Typed answer' },
] as const;

/** Add or edit one quiz question. The answer key is saved separately from what students can read. */
export default function QuestionForm({ quizId, courseId, question }: { quizId: string; courseId: string; question?: EditableQuestion }) {
  const [state, action] = useActionState(saveQuestion, null);
  const [kind, setKind] = useState<EditableQuestion['kind']>(question?.kind ?? 'single');
  const formRef = useRef<HTMLFormElement>(null);

  // A new question's form clears after it is added.
  useEffect(() => {
    if (!question && state?.message) {
      formRef.current?.reset();
      queueMicrotask(() => setKind('single'));
    }
  }, [state, question]);

  const correct = new Set(question?.answer?.choices ?? (question?.answer?.choice ? [question.answer.choice] : []));
  const p = question?.id ?? 'new';

  return (
    <form ref={formRef} action={action} className="space-y-4">
      <input type="hidden" name="quiz_id" value={quizId} />
      <input type="hidden" name="course_id" value={courseId} />
      {question && <input type="hidden" name="question_id" value={question.id} />}

      <fieldset>
        <legend className="mb-1.5 text-[13.5px] font-bold text-ink">Question type</legend>
        <div className="flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <label
              key={k.value}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-[13px] font-semibold ${
                kind === k.value ? 'border-blue bg-blue-soft text-navy' : 'border-navy-border text-navy-soft hover:border-navy/30'
              }`}
            >
              <input type="radio" name="kind" value={k.value} checked={kind === k.value} onChange={() => setKind(k.value)} className="sr-only" />
              {k.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-1.5">
        <label htmlFor={`prompt-${p}`} className="block text-[13.5px] font-bold text-ink">Question <span className="text-coral">*</span></label>
        <textarea id={`prompt-${p}`} name="prompt_md" required rows={3} maxLength={4000} defaultValue={question?.prompt_md ?? ''}
          placeholder="e.g. Which command shows staged changes?" className="doodle-input font-mono text-[13.5px]" />
      </div>

      {kind === 'short' ? (
        <div className="space-y-1.5">
          <label htmlFor={`accepted-${p}`} className="block text-[13.5px] font-bold text-ink">Accepted answers <span className="text-coral">*</span></label>
          <textarea id={`accepted-${p}`} name="accepted" rows={3} defaultValue={(question?.answer?.accepted ?? []).join('\n')}
            placeholder={'One per line, e.g.\ngit diff --staged\ngit diff --cached'} className="doodle-input font-mono text-[13.5px]" />
          <p className="text-[12px] text-navy-muted">Matching ignores capital letters and extra spaces.</p>
        </div>
      ) : (
        <fieldset className="space-y-2">
          <legend className="mb-1 text-[13.5px] font-bold text-ink">
            Options <span className="font-medium text-navy-muted">— mark {kind === 'single' ? 'the correct one' : 'every correct one'}</span>
          </legend>
          {Array.from({ length: SLOTS }, (_, i) => {
            const opt = question?.options[i];
            return (
              <div key={i} className="flex items-center gap-2.5">
                {kind === 'single' ? (
                  <input key="radio" type="radio" name="correct" value={String(i)} defaultChecked={!!opt && correct.has(opt.id)}
                    aria-label={`Option ${i + 1} is correct`} className="h-4 w-4 shrink-0 accent-[var(--color-mint)]" />
                ) : (
                  <input key="checkbox" type="checkbox" name={`correct_${i}`} defaultChecked={!!opt && correct.has(opt.id)}
                    aria-label={`Option ${i + 1} is correct`} className="h-4 w-4 shrink-0 accent-[var(--color-mint)]" />
                )}
                <input name={`option_${i}`} defaultValue={opt?.text ?? ''} maxLength={500}
                  placeholder={i < 2 ? `Option ${i + 1}` : `Option ${i + 1} (optional)`} aria-label={`Option ${i + 1}`}
                  className="doodle-input py-2 text-[14px]" />
              </div>
            );
          })}
        </fieldset>
      )}

      <div className="space-y-1.5">
        <label htmlFor={`explain-${p}`} className="block text-[13.5px] font-bold text-ink">Explanation <span className="font-medium text-navy-muted">(shown after answering)</span></label>
        <textarea id={`explain-${p}`} name="explanation_md" rows={2} maxLength={4000} defaultValue={question?.explanation_md ?? ''}
          className="doodle-input text-[14px]" />
      </div>

      {state?.error && <Notice tone="error">{state.error}</Notice>}
      {state?.message && <Notice tone="success">{state.message}</Notice>}
      <SubmitButton size="sm">{question ? 'Save question' : 'Add question'}</SubmitButton>
    </form>
  );
}
