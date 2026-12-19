import { requireProfile } from '@/lib/auth';
import { PageHeader } from '@/components/ui';
import ClassManager from '@/components/learn/ClassManager';
import type { LiveClass } from '@/lib/types';

export const metadata = { title: 'My live classes' };

export default async function StudioLivePage() {
  const { supabase, profile } = await requireProfile(['instructor', 'admin']);
  const { data: courses } = await supabase.from('courses').select('id, title').eq('instructor_id', profile.id).order('title');
  const ids = (courses ?? []).map((c) => c.id);
  const [{ data: classes }, { data: links }, { data: recs }] = ids.length
    ? await Promise.all([
        supabase.from('live_classes').select('*, course:courses(slug, title)').in('course_id', ids).order('starts_at', { ascending: false }).limit(50),
        supabase.from('live_class_links').select('class_id, meeting_url'),
        supabase.from('live_class_recordings').select('class_id, recording_url'),
      ])
    : [{ data: [] }, { data: [] }, { data: [] }];

  return (
    <div className="space-y-8">
      <PageHeader
        title="My live classes"
        subtitle="Schedule live sessions for your courses. Enrolled learners get a notification. Times are IST."
      />
      {ids.length === 0 ? (
        <p className="text-[14px] text-navy-muted">Create a course first; live classes belong to one of your courses.</p>
      ) : (
        <ClassManager
          classes={(classes ?? []) as LiveClass[]}
          links={new Map((links ?? []).map((l) => [l.class_id as string, l.meeting_url as string]))}
          recordings={new Map((recs ?? []).map((r) => [r.class_id as string, r.recording_url as string]))}
          courses={courses ?? []}
          courseRequired
        />
      )}
    </div>
  );
}
