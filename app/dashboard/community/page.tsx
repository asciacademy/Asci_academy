import Link from 'next/link';
import { MessageCircle, Users, UserCheck, ArrowRight } from 'lucide-react';
import { requireProfile } from '@/lib/auth';
import { EmptyState, PageHeader } from '@/components/ui';
import { Composer, LikeButton } from './ForumBits';
import { FORUM_TAGS, ago, roleChip, type ForumPost } from './forum';

export const metadata = { title: 'Community' };

export default async function CommunityPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const { supabase, profile } = await requireProfile();
  const tag = (await searchParams).tag ?? '';

  let q = supabase.from('forum_posts').select('*').order('created_at', { ascending: false }).limit(50);
  if (tag) q = q.eq('tag', tag);
  const [{ data: rows, error }, { data: likes }] = await Promise.all([
    q,
    supabase.from('forum_likes').select('post_id').eq('user_id', profile.id),
  ]);
  const posts = (rows ?? []) as ForumPost[];
  const liked = new Set((likes ?? []).map((l) => l.post_id as string));

  return (
    <>
      <PageHeader handwrittenBadge="Forum" title="Community" subtitle="Questions, discussions and useful links from people on ASCI Academy." />

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0 space-y-4">
          <Composer />
          <nav aria-label="Topics" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
            <Link href="/dashboard/community" aria-selected={!tag} className="tab-pill shrink-0 !py-1.5 text-[13px]">All</Link>
            {FORUM_TAGS.map((t) => (
              <Link key={t.id} href={`/dashboard/community?tag=${t.id}`} aria-selected={tag === t.id} className="tab-pill shrink-0 !py-1.5 text-[13px]">{t.label}</Link>
            ))}
          </nav>

          {error ? (
            <EmptyState title="Community is warming up" icon={<Users className="h-6 w-6" />}>Couldn’t load posts right now — try again in a moment.</EmptyState>
          ) : posts.length === 0 ? (
            <EmptyState title={tag ? 'No posts in this topic yet' : 'Be the first to post'} icon={<MessageCircle className="h-6 w-6" />}>
              Start a thread — questions are welcome, however small.
            </EmptyState>
          ) : (
            <ul data-stagger className="space-y-3">
              {posts.map((p) => (
                <li key={p.id} className="doodle-card doodle-card-hover group relative p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-[12px] font-bold text-navy-muted">
                    <span className="grid h-7 w-7 place-items-center rounded-lg border border-navy/15 bg-paper-2 text-[11px] font-black text-navy">
                      {p.author_name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()}
                    </span>
                    <span className="text-navy">{p.author_name}</span>
                    {p.author_role !== 'student' && <span className={`rounded px-1.5 text-[10.5px] font-extrabold capitalize ${roleChip[p.author_role]}`}>{p.author_role}</span>}
                    <span>· {ago(p.created_at)}</span>
                    <span className="ml-auto rounded-full bg-paper-2 px-2 py-0.5 text-[11px] capitalize">{p.tag}</span>
                  </div>
                  <h2 className="mt-2 text-[16.5px] font-extrabold leading-snug text-navy group-hover:text-blue">
                    <Link href={`/dashboard/community/${p.id}`} className="after:absolute after:inset-0">{p.title}</Link>
                  </h2>
                  <p className="mt-1 line-clamp-2 text-[13.5px] text-navy-muted">{p.body}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <LikeButton postId={p.id} liked={liked.has(p.id)} count={p.like_count} />
                    <span className="inline-flex items-center gap-1.5 px-2 text-[12.5px] font-extrabold text-navy-muted">
                      <MessageCircle className="h-4 w-4" /> {p.reply_count}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="doodle-card p-5">
            <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-blue">House rules</p>
            <ul className="mt-2 space-y-1.5 text-[13px] text-navy-soft">
              <li>Be kind. Assume good intent.</li>
              <li>No spam or self-promo dumps.</li>
              <li>Share what you learned, not just links.</li>
            </ul>
            <Link href="/code-of-conduct" className="mt-3 inline-block text-[12.5px] font-extrabold text-blue hover:underline">Code of conduct</Link>
          </div>
          <Link href="/dashboard/mentors" className="doodle-card group flex items-center gap-3 p-4">
            <span className="icon-sticker h-9 w-9 bg-lilac-soft"><UserCheck className="h-4 w-4 text-lilac" /></span>
            <span className="flex-1 text-[13.5px] font-extrabold text-navy">Need 1:1 help? Book a mentor</span>
            <ArrowRight className="h-4 w-4 text-navy-subtle transition-transform group-hover:translate-x-1" />
          </Link>
        </aside>
      </div>
    </>
  );
}
