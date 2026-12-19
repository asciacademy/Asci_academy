import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { requireProfile } from '@/lib/auth';
import { ConfirmButton } from '@/components/forms';
import { deleteForumPost, deleteForumReply } from '../../actions';
import { LikeButton, ReplyForm } from '../ForumBits';
import { ago, roleChip, type ForumPost } from '../forum';

export const metadata = { title: 'Community post' };

type Reply = { id: string; author_id: string; author_name: string; author_role: string; body: string; created_at: string };

function Avatar({ name }: { name: string }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-navy/15 bg-paper-2 text-[12px] font-black text-navy">
      {name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()}
    </span>
  );
}

export default async function ForumPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireProfile();
  const [{ data: post }, { data: replies }, { data: like }] = await Promise.all([
    supabase.from('forum_posts').select('*').eq('id', id).maybeSingle(),
    supabase.from('forum_replies').select('id, author_id, author_name, author_role, body, created_at').eq('post_id', id).order('created_at'),
    supabase.from('forum_likes').select('post_id').eq('post_id', id).eq('user_id', profile.id).maybeSingle(),
  ]);
  if (!post) notFound();
  const p = post as ForumPost;
  const canDelete = (authorId: string) => authorId === profile.id || profile.role === 'admin';

  return (
    <div className="mx-auto max-w-[760px] space-y-5">
      <Link href="/dashboard/community" className="inline-flex items-center gap-1 text-[13px] font-bold text-navy-muted hover:text-navy">
        <ArrowLeft className="h-4 w-4" /> Community
      </Link>

      <article data-reveal className="rounded-[22px] border border-navy-border bg-white p-6 shadow-[0_8px_24px_rgba(16,29,58,0.10)] sm:p-7">
        <div className="flex items-center gap-2.5 text-[12.5px] font-bold text-navy-muted">
          <Avatar name={p.author_name} />
          <div>
            <p className="flex items-center gap-1.5 text-[13.5px] font-extrabold text-navy">
              {p.author_name}
              {p.author_role !== 'student' && <span className={`rounded px-1.5 text-[10.5px] capitalize ${roleChip[p.author_role]}`}>{p.author_role}</span>}
            </p>
            <p>{ago(p.created_at)} ago · <span className="capitalize">{p.tag}</span></p>
          </div>
        </div>
        <h1 className="mt-4 text-balance text-[24px] font-black leading-tight text-navy sm:text-[28px]">{p.title}</h1>
        <div className="mt-3 whitespace-pre-line break-words text-[14.5px] leading-[1.7] text-navy-soft">{p.body}</div>
        <div className="mt-5 flex items-center justify-between border-t border-dashed border-navy/15 pt-3">
          <LikeButton postId={p.id} liked={Boolean(like)} count={p.like_count} />
          {canDelete(p.author_id) && (
            <form action={deleteForumPost}>
              <input type="hidden" name="id" value={p.id} />
              <ConfirmButton variant="danger" confirm="Delete this post and all its replies?"><Trash2 className="h-3.5 w-3.5" /> Delete</ConfirmButton>
            </form>
          )}
        </div>
      </article>

      <section className="space-y-3">
        <h2 className="text-[16px] font-black text-navy">{(replies ?? []).length} {(replies ?? []).length === 1 ? 'reply' : 'replies'}</h2>
        <ul data-stagger className="space-y-2.5">
          {((replies ?? []) as Reply[]).map((r) => (
            <li key={r.id} className="doodle-card flex gap-3 p-4">
              <Avatar name={r.author_name} />
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-1.5 text-[13px] font-extrabold text-navy">
                  {r.author_name}
                  {r.author_role !== 'student' && <span className={`rounded px-1.5 text-[10.5px] capitalize ${roleChip[r.author_role]}`}>{r.author_role}</span>}
                  <span className="font-semibold text-navy-subtle">· {ago(r.created_at)}</span>
                </p>
                <p className="mt-1 whitespace-pre-line break-words text-[14px] leading-relaxed text-navy-soft">{r.body}</p>
              </div>
              {canDelete(r.author_id) && (
                <form action={deleteForumReply}>
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="post_id" value={p.id} />
                  <button type="submit" aria-label="Delete reply" className="grid h-8 w-8 place-items-center rounded-lg text-navy-subtle hover:bg-coral-soft hover:text-coral"><Trash2 className="h-4 w-4" /></button>
                </form>
              )}
            </li>
          ))}
        </ul>
        <ReplyForm postId={p.id} />
      </section>
    </div>
  );
}
