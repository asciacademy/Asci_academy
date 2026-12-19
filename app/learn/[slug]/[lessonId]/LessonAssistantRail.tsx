'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Code2, NotebookPen, Sparkles } from 'lucide-react';
import { AxelMascot } from '@/components/design-system/mascot/AxelMascot';
import { LearnProgress } from '@/components/learn/CourseCard';

export default function LessonAssistantRail({
  lessonId,
  lessonTitle,
  lessonKind,
  courseTitle,
  enrolled,
  progressPct,
  completedCount,
  totalCount,
}: {
  lessonId: string;
  lessonTitle: string;
  lessonKind: string;
  courseTitle: string;
  enrolled: boolean;
  progressPct: number;
  completedCount: number;
  totalCount: number;
}) {
  const storageKey = `asci:lesson-notes:${lessonId}`;
  const [notes, setNotes] = useState('');
  const [savedState, setSavedState] = useState<'idle' | 'saved'>('idle');

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const existing = localStorage.getItem(storageKey);
        if (existing != null) setNotes(existing);
      } catch {
        // ignore
      }
    });
    return () => { active = false; };
  }, [storageKey]);

  const handleChange = (val: string) => {
    setNotes(val);
    setSavedState('saved');
    try {
      localStorage.setItem(storageKey, val);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-4">
      {/* Progress Card */}
      <section aria-label="Lesson progress" className="rounded-2xl border border-[#E5E9F0] bg-white p-4 shadow-[var(--tl-shadow-xs)]">
        <div className="flex items-center justify-between gap-2">
          <p className="tl-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            Course Progress
          </p>
          <span className="tl-mono text-[12px] font-bold text-[#0D6EFD]">
            {completedCount}/{totalCount}
          </span>
        </div>
        {enrolled ? (
          <LearnProgress value={progressPct} className="mt-2.5" />
        ) : (
          <p className="mt-2 text-[12.5px] text-[#64748B]">
            Preview mode · Enroll on the course page to save completion progress.
          </p>
        )}
      </section>

      {/* Personal Notebook Notes */}
      <section aria-label="Lesson scratchpad notes" className="rounded-2xl border border-[#E5E9F0] bg-white p-4 shadow-[var(--tl-shadow-xs)]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-1.5 text-[14px] font-bold text-[#0A192D]">
            <NotebookPen className="h-4 w-4 text-[#0D6EFD]" aria-hidden />
            Notebook Notes
          </h2>
          {savedState === 'saved' && (
            <span className="tl-mono text-[11px] font-semibold text-[#03743D]">Saved locally</span>
          )}
        </div>
        <label htmlFor={`notes-${lessonId}`} className="sr-only">
          Notes for {lessonTitle}
        </label>
        <textarea
          id={`notes-${lessonId}`}
          value={notes}
          onChange={(e) => handleChange(e.target.value)}
          rows={6}
          placeholder="Jot down key syntax, commands, or edge cases from this lesson..."
          className="mt-2.5 w-full resize-y rounded-xl border border-[#C2D0E3] bg-[#F6F8FA] p-3 text-[13px] leading-relaxed text-[#0A192D] outline-none placeholder:text-[#64748B] focus:border-[#0D6EFD] focus:bg-white"
        />
      </section>

      <section aria-label="Axel companion" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
        <div className="flex items-center gap-3">
          <div className="shrink-0 rounded-lg border border-[#E2E8F0] bg-white p-1.5">
            <AxelMascot size={44} pose={lessonKind === 'code' ? 'typing' : 'thinking'} expression="curious" />
          </div>
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-[#0F172A]">
              <Sparkles className="h-3.5 w-3.5 text-[#0D6EFD]" aria-hidden />
              Axel companion
            </p>
            <p className="truncate text-[12px] text-[#475569]">{courseTitle}</p>
          </div>
        </div>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#475569]">
          Need to test an idea or inspect a Python/JS snippet while reading? Open Axel’s live code checker or Practice Arena.
        </p>
        <div className="mt-3 flex flex-col gap-1.5">
          <Link
            href="/axel"
            className="inline-flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
          >
            <span>Open Axel workbench</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          <Link
            href="/practice"
            className="inline-flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-[12.5px] font-semibold text-[#0D6EFD] transition-colors hover:border-[#CBD5E1] hover:bg-[#F1F5F9]"
          >
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="h-3.5 w-3.5" aria-hidden /> Practice sandbox
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
