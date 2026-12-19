'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { setLessonComplete } from '@/lib/course-actions';

export default function MarkCompleteButton({
  lessonId,
  courseId,
  isDone,
  nextHref,
}: {
  lessonId: string;
  courseId: string;
  isDone: boolean;
  nextHref: string | null;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const toggle = () =>
    start(async () => {
      setError(null);
      const res = await setLessonComplete(lessonId, courseId, !isDone);
      if (res.error) return setError(res.error);
      if (!isDone && nextHref) router.push(nextHref);
      else router.refresh();
    });

  return (
    <div className="sm:ml-auto">
      {isDone ? (
        <button type="button" onClick={toggle} disabled={pending}
          className="inline-flex items-center gap-2 rounded-xl border border-mint/40 bg-mint-soft px-4 py-2.5 text-[14px] font-bold text-mint-dark hover:bg-mint-soft/70 disabled:opacity-60">
          <CheckCircle2 className="h-4 w-4" /> {pending ? 'Saving…' : 'Completed · undo'}
        </button>
      ) : (
        <button type="button" onClick={toggle} disabled={pending}
          className="inline-flex items-center gap-2 rounded-xl bg-blue px-5 py-2.5 text-[14px] font-bold text-white hover:bg-blue-dark disabled:opacity-60">
          <CheckCircle2 className="h-4 w-4" /> {pending ? 'Saving…' : nextHref ? 'Mark complete & continue' : 'Mark complete'}
        </button>
      )}
      {error && <p role="alert" className="mt-1 text-[13px] font-semibold text-[#b91c1c]">{error}</p>}
    </div>
  );
}
