import Link from 'next/link';
import { Bell } from 'lucide-react';
import { requireProfile } from '@/lib/auth';
import { EmptyState, PageHeader } from '@/components/ui';
import { markNotificationsRead } from '../actions';
import type { Notification } from '@/lib/types';

export const metadata = { title: 'Notifications' };

const timeAgo = (iso: string) => {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 60) return `${Math.max(m, 1)}m ago`;
  if (m < 1440) return `${Math.round(m / 60)}h ago`;
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

export default async function NotificationsPage() {
  const { supabase, profile } = await requireProfile();
  const { data } = await supabase
    .from('notifications')
    .select('id, title, body, link, read_at, created_at')
    .eq('user_id', profile.id)
    .order('created_at', { ascending: false })
    .limit(100);
  const items = (data ?? []) as Notification[];
  const unread = items.filter((n) => !n.read_at).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        subtitle={unread ? `${unread} unread` : 'You are all caught up.'}
        action={
          unread > 0 && (
            <form action={markNotificationsRead}>
              <button type="submit" className="doodle-btn press">Mark all read</button>
            </form>
          )
        }
      />

      {items.length === 0 ? (
        <EmptyState title="No notifications yet" icon={<Bell className="h-6 w-6 text-blue" />}>
          Updates on your applications, listings and mentor requests will show up here.
        </EmptyState>
      ) : (
        <ul className="doodle-card divide-y divide-ink/8 overflow-hidden bg-white p-0">
          {items.map((n) => (
            <li key={n.id} className={`flex items-start gap-3 px-5 py-4 ${n.read_at ? '' : 'bg-blue-soft/40'}`}>
              <span aria-hidden className={`mt-2 h-2 w-2 shrink-0 rounded-full ${n.read_at ? 'bg-transparent' : 'bg-blue'}`} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-bold text-ink">
                    {n.link ? <Link href={n.link} className="hover:text-blue">{n.title}</Link> : n.title}
                  </p>
                  <time dateTime={n.created_at} className="shrink-0 text-[12px] text-muted">{timeAgo(n.created_at)}</time>
                </div>
                {n.body && <p className="mt-0.5 text-[14px] text-muted">{n.body}</p>}
              </div>
              {!n.read_at && (
                <form action={markNotificationsRead}>
                  <input type="hidden" name="id" value={n.id} />
                  <button type="submit" className="text-[12px] font-bold text-blue hover:underline">Mark read</button>
                </form>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
