import { requireProfile } from '@/lib/auth';
import DashboardShell from './DashboardShell';
import type { Notification } from '@/lib/types';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { supabase, profile } = await requireProfile();

  let pendingReviews = 0;
  let pendingCourses = 0;
  let pendingInstructors = 0;
  if (profile.role === 'admin') {
    const [listings, courses, instructors] = await Promise.all([
      supabase.from('opportunities').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('courses').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('instructor_applications').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
    ]);
    pendingReviews = listings.count ?? 0;
    pendingCourses = courses.count ?? 0;
    pendingInstructors = instructors.count ?? 0;
  }

  // Missing table (migration not applied yet) just yields no notifications.
  const [{ data: notifications }, { count: unread }, { data: settings }] = await Promise.all([
    supabase
      .from('notifications')
      .select('id, title, body, link, read_at, created_at')
      .eq('user_id', profile.id)
      .order('created_at', { ascending: false })
      .limit(6),
    supabase
      .from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', profile.id)
      .is('read_at', null),
    supabase.from('site_settings').select('announcement').maybeSingle(),
  ]);

  return (
    <DashboardShell
        role={profile.role}
        name={profile.full_name || profile.email || 'there'}
        email={profile.email ?? ''}
        badges={{
          '/dashboard/admin/listings': pendingReviews,
          '/dashboard/admin/courses': pendingCourses,
          '/dashboard/admin/instructors': pendingInstructors,
          '/dashboard/notifications': unread ?? 0,
        }}
        notifications={(notifications ?? []) as Notification[]}
        unread={unread ?? 0}
        announcement={settings?.announcement ?? null}
      >
        {children}
    </DashboardShell>
  );
}
