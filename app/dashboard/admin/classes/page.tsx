import { requireProfile } from '@/lib/auth';
import { PageHeader } from '@/components/ui';
import ClassManager from '@/components/learn/ClassManager';
import type { LiveClass } from '@/lib/types';

export const metadata = { title: 'Live classes · Admin' };

export default async function AdminClassesPage() {
  const { supabase } = await requireProfile(['admin']);
  const [{ data: classes }, { data: links }, { data: recs }, { data: courses }] = await Promise.all([
    supabase.from('live_classes').select('*, course:courses(slug, title)').order('starts_at', { ascending: false }).limit(50),
    supabase.from('live_class_links').select('class_id, meeting_url'),
    supabase.from('live_class_recordings').select('class_id, recording_url'),
    supabase.from('courses').select('id, title').in('status', ['published', 'draft', 'pending']).order('title'),
  ]);

  return (
    <div className="space-y-8">
      <PageHeader title="Live classes" subtitle="Schedule sessions, add meeting links and recordings, and see registrations. Times are IST." />
      <ClassManager
        classes={(classes ?? []) as LiveClass[]}
        links={new Map((links ?? []).map((l) => [l.class_id as string, l.meeting_url as string]))}
        recordings={new Map((recs ?? []).map((r) => [r.class_id as string, r.recording_url as string]))}
        courses={courses ?? []}
        courseRequired={false}
      />
    </div>
  );
}
