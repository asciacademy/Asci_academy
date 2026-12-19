'use client';

import { useActionState, useOptimistic, useRef, useState, useTransition, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, PenLine, Send, X } from 'lucide-react';
import { createForumPost, replyToForumPost, toggleForumLike } from '../actions';
import { Notice } from '@/components/ui';
import { FORUM_TAGS } from './forum';


function Submit({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="doodle-btn doodle-btn-primary doodle-btn-sm">
      {pending ? <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Send className="h-3.5 w-3.5" />}
      {children}
    </button>
  );
}

export function LikeButton({ postId, liked, count }: { postId: string; liked: boolean; count: number }) {
  const [state, setState] = useOptimistic({ liked, count });
  const [, start] = useTransition();
  return (
    <form
      action={(fd) =>
        start(async () => {
          setState({ liked: !state.liked, count: state.count + (state.liked ? -1 : 1) });
          await toggleForumLike(fd);
        })
      }
      className="relative z-10"
    >
      <input type="hidden" name="post_id" value={postId} />
      <input type="hidden" name="liked" value={state.liked ? '1' : '0'} />
      <motion.button whileTap={{ scale: 0.85 }} type="submit" aria-pressed={state.liked} aria-label={state.liked ? 'Unlike' : 'Like'}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[12.5px] font-extrabold transition-colors ${state.liked ? 'text-coral' : 'text-navy-muted hover:text-coral'}`}>
        <motion.span key={String(state.liked)} initial={{ scale: 0.85 }} animate={{ scale: 1 }} transition={{ duration: 0.15 }}>
          <Heart className={`h-4 w-4 ${state.liked ? 'fill-coral' : ''}`} />
        </motion.span>
        <span className="tabular-nums">{state.count}</span>
      </motion.button>
    </form>
  );
}

export function Composer() {
  const [open, setOpen] = useState(false);
  const [state, action] = useActionState(createForumPost, null);
  const [tag, setTag] = useState('general');
  return (
    <div className="doodle-card overflow-hidden">
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className="flex w-full items-center gap-3 p-4 text-left">
          <span className="icon-sticker h-9 w-9 bg-blue-soft"><PenLine className="h-4 w-4 text-blue" /></span>
          <span className="flex-1 text-[14px] font-medium text-navy-subtle">Ask a question or share something useful</span>
          <span className="doodle-btn doodle-btn-sm">New post</span>
        </button>
      ) : (
        <motion.form initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} action={action} className="space-y-3 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[15px] font-black text-navy">New post</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close composer" className="grid h-8 w-8 place-items-center rounded-lg text-navy-muted hover:bg-paper-2"><X className="h-4 w-4" /></button>
          </div>
          <input name="title" required minLength={4} maxLength={140} placeholder="Title — what’s it about?" className="doodle-input font-bold" autoFocus />
          <textarea name="body" required maxLength={5000} rows={5} placeholder="Add details, context, links…" className="doodle-textarea" />
          <input type="hidden" name="tag" value={tag} />
          <div className="flex flex-wrap items-center gap-1.5">
            {FORUM_TAGS.map((t) => (
              <button key={t.id} type="button" onClick={() => setTag(t.id)} aria-pressed={tag === t.id}
                className={`rounded-full border px-3 py-1 text-[12px] font-extrabold transition-colors ${tag === t.id ? 'border-navy bg-navy text-white' : 'border-navy/15 text-navy-soft hover:border-navy'}`}>
                {t.label}
              </button>
            ))}
            <span className="ml-auto"><Submit>Post</Submit></span>
          </div>
          {state?.error && <Notice tone="error">{state.error}</Notice>}
        </motion.form>
      )}
    </div>
  );
}

export function ReplyForm({ postId }: { postId: string }) {
  const [state, action] = useActionState(replyToForumPost, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.message) ref.current?.reset();
  }, [state]);
  return (
    <form ref={ref} action={action} className="doodle-card space-y-3 p-4">
      <input type="hidden" name="post_id" value={postId} />
      <label htmlFor="reply" className="text-[13.5px] font-extrabold text-navy">Add a reply</label>
      <textarea id="reply" name="body" required maxLength={3000} rows={3} placeholder="Be kind and specific." className="doodle-textarea" />
      <div className="flex items-center justify-between gap-3">
        <AnimatePresence>
          {state?.error && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[12.5px] font-bold text-coral">{state.error}</motion.span>}
        </AnimatePresence>
        <span className="ml-auto"><Submit>Reply</Submit></span>
      </div>
    </form>
  );
}
