'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import Markdown from '@/components/Markdown';
import { submitQuiz, type QuizResult } from '@/lib/course-actions';

export type RunnerQuestion = {
  id: string;
  kind: 'single' | 'multi' | 'short';
  prompt_md: string;
  options: { id: string; text: string }[];
};

type Answers = Record<string, string | string[]>;

export default function QuizRunner({
  quizId,
  questions,
  passMark,
  maxAttempts,
  attemptsUsed,
  bestScore,
  alreadyPassed,
  canSubmit,
  nextHref,
}: {
  quizId: string;
  questions: RunnerQuestion[];
  passMark: number;
  maxAttempts: number | null;
  attemptsUsed: number;
  bestScore: { score: number; max: number } | null;
  alreadyPassed: boolean;
  canSubmit: boolean;
  nextHref: string | null;
}) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const used = result?.attempts_used ?? attemptsUsed;
  const left = maxAttempts == null ? null : Math.max(0, maxAttempts - used);
  const outOfAttempts = left === 0;
  const answered = (q: RunnerQuestion) => {
    const a = answers[q.id];
    return Array.isArray(a) ? a.length > 0 : typeof a === 'string' && a.trim() !== '';
  };
  const allAnswered = questions.every(answered);
  const byId = new Map(result?.results.map((r) => [r.question_id, r]));

  const submit = () =>
    start(async () => {
      setError(null);
      const res = await submitQuiz(quizId, answers);
      if (res.error) setError(res.error);
      else if (res.result) {
        setResult(res.result);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        router.refresh(); // updates the syllabus checkmarks and progress bar
      }
    });

  const retry = () => {
    setAnswers({});
    setResult(null);
    setError(null);
  };

  if (!questions.length) {
    return <p className="mt-6 rounded-2xl border border-navy-border bg-white p-6 text-[15px] text-navy-muted">This quiz has no questions yet.</p>;
  }

  const set = (id: string, v: string | string[]) => setAnswers((a) => ({ ...a, [id]: v }));
  const locked = Boolean(result) || pending;

  return (
    <div className="mt-6 space-y-5">
      <div className="glass-card flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 text-[14px] text-navy-soft">
        <span><strong className="text-navy">{questions.length}</strong> question{questions.length === 1 ? '' : 's'}</span>
        <span>Pass mark <strong className="text-navy">{passMark}%</strong></span>
        <span>Attempts {maxAttempts == null ? <strong className="text-navy">unlimited</strong> : <><strong className="text-navy">{used}</strong> of {maxAttempts}</>}</span>
        {bestScore && <span>Best <strong className="text-navy">{bestScore.score}/{bestScore.max}</strong></span>}
        {alreadyPassed && <span className="inline-flex items-center gap-1 font-bold text-mint-dark"><CheckCircle2 className="h-4 w-4" /> Passed</span>}
      </div>

      {result && (
        <div role="status" className={`rounded-2xl border p-5 ${result.passed ? 'border-mint/40 bg-mint-soft' : 'border-coral/30 bg-coral-soft'}`}>
          <p className={`text-[18px] font-extrabold ${result.passed ? 'text-mint-dark' : 'text-[#b91c1c]'}`}>
            {result.passed ? 'Passed' : 'Not passed yet'} — {result.score} of {result.max_score} correct
            ({Math.round((result.score / result.max_score) * 100)}%)
          </p>
          <p className="mt-1 text-[14px] text-navy-soft">
            {result.passed
              ? 'This lesson is now complete.'
              : `You need ${result.pass_mark}% to pass.${left === 0 ? ' You have no attempts left.' : ' Review the explanations below and try again.'}`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {!outOfAttempts && (
              <button type="button" onClick={retry} className="doodle-btn doodle-btn-sm"><RotateCcw className="h-3.5 w-3.5" /> {result.passed ? 'Retake' : 'Try again'}</button>
            )}
            {result.passed && nextHref && (
              <Link href={nextHref} className="doodle-btn doodle-btn-primary doodle-btn-sm">Next lesson <ArrowRight className="h-3.5 w-3.5" /></Link>
            )}
          </div>
        </div>
      )}

      <ol className="space-y-4">
        {questions.map((q, i) => {
          const r = byId.get(q.id);
          const key = r?.answer as { choice?: string; choices?: string[]; accepted?: string[] } | undefined;
          const isRight = (optId: string) => key?.choice === optId || key?.choices?.includes(optId);
          return (
            <li key={q.id} className={`glass-card p-5 sm:p-6 ${r ? (r.correct ? 'border-mint/45' : 'border-coral/45') : ''}`}>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 text-[14px] font-bold text-navy-muted">{i + 1}.</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[15.5px] font-semibold text-navy [&_p]:mt-0"><Markdown>{q.prompt_md}</Markdown></div>
                  {q.kind === 'multi' && <p className="mt-1 text-[12.5px] text-navy-muted">Select every correct answer.</p>}

                  {q.kind === 'short' ? (
                    <input
                      aria-label={`Answer to question ${i + 1}`}
                      value={(answers[q.id] as string) ?? ''}
                      onChange={(e) => set(q.id, e.target.value)}
                      disabled={locked}
                      maxLength={200}
                      className="doodle-input mt-3 font-mono text-[14px]"
                      placeholder="Type your answer"
                    />
                  ) : (
                    <fieldset className="mt-3 space-y-2" disabled={locked}>
                      <legend className="sr-only">Options for question {i + 1}</legend>
                      {q.options.map((o) => {
                        const chosen = q.kind === 'single' ? answers[q.id] === o.id : ((answers[q.id] as string[]) ?? []).includes(o.id);
                        const right = r && key && isRight(o.id);
                        return (
                          <label
                            key={o.id}
                            className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[14.5px] transition-colors ${right ? 'border-mint bg-mint-soft' : chosen ? 'border-blue bg-blue-soft' : 'border-navy-border hover:border-navy/30'
                              } ${locked ? 'cursor-default' : ''}`}
                          >
                            <input
                              type={q.kind === 'single' ? 'radio' : 'checkbox'}
                              name={`q-${q.id}`}
                              checked={chosen}
                              onChange={(e) => {
                                if (q.kind === 'single') set(q.id, o.id);
                                else {
                                  const cur = new Set((answers[q.id] as string[]) ?? []);
                                  if (e.target.checked) cur.add(o.id);
                                  else cur.delete(o.id);
                                  set(q.id, [...cur]);
                                }
                              }}
                              className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-blue)]"
                            />
                            <span className="text-navy">{o.text}</span>
                          </label>
                        );
                      })}
                    </fieldset>
                  )}

                  {r && (
                    <div className="mt-3 space-y-1.5 text-[14px]">
                      <p className={`flex items-center gap-1.5 font-bold ${r.correct ? 'text-mint-dark' : 'text-[#b91c1c]'}`}>
                        {r.correct ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />} {r.correct ? 'Correct' : 'Incorrect'}
                      </p>
                      {q.kind === 'short' && key?.accepted && (
                        <p className="text-navy-soft">Accepted: <span className="font-mono">{key.accepted.join(' · ')}</span></p>
                      )}
                      {r.explanation && <div className="text-navy-soft"><Markdown>{r.explanation}</Markdown></div>}
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {!result && (
        <div className="flex flex-wrap items-center gap-3">
          {canSubmit && !outOfAttempts ? (
            <button
              type="button"
              onClick={submit}
              disabled={!allAnswered || pending}
              className="inline-flex items-center gap-2 rounded-xl bg-blue px-6 py-3 text-[15px] font-bold text-white hover:bg-blue-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              {pending ? 'Checking…' : 'Submit answers'}
            </button>
          ) : (
            <p className="text-[14px] text-navy-muted">
              {outOfAttempts ? 'You have used all your attempts for this quiz.' : 'Start the course to take this quiz.'}
            </p>
          )}
          {!allAnswered && canSubmit && !outOfAttempts && <span className="text-[13px] text-navy-muted">Answer every question to submit.</span>}
          {error && <p role="alert" className="text-[14px] font-semibold text-[#b91c1c]">{error}</p>}
        </div>
      )}
    </div>
  );
}
