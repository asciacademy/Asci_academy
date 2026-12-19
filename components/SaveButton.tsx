'use client';

import { useOptimistic, useTransition } from 'react';
import { Bookmark } from 'lucide-react';
import { toggleSave } from '@/app/dashboard/actions';

/** Optimistic bookmark toggle: flips instantly, server action syncs in the background. */
export default function SaveButton({ id, title, saved, className = '' }: { id: string; title: string; saved: boolean; className?: string }) {
  const [optimistic, setOptimistic] = useOptimistic(saved);
  const [, start] = useTransition();
  return (
    <form
      action={(fd) => {
        start(async () => {
          setOptimistic(!optimistic);
          await toggleSave(fd);
        });
      }}
      className={`relative z-10 shrink-0 ${className}`}
    >
      <input type="hidden" name="opportunity_id" value={id} />
      <input type="hidden" name="saved" value={optimistic ? '1' : '0'} />
      <button
        type="submit"
        aria-pressed={optimistic}
        aria-label={optimistic ? `Remove ${title} from saved` : `Save ${title}`}
        title={optimistic ? 'Saved' : 'Save'}
        className={`press grid h-9 w-9 place-items-center rounded-xl border transition-[transform,background-color,border-color,color] duration-150 active:scale-90 ${
          optimistic
            ? 'border-navy bg-yellow text-navy shadow-glass-xs'
            : 'border-navy/15 bg-white text-navy-muted hover:border-navy hover:text-navy'
        }`}
      >
        <Bookmark className={`h-4 w-4 transition-transform duration-150 ${optimistic ? 'scale-105 fill-navy' : ''}`} />
      </button>
    </form>
  );
}
