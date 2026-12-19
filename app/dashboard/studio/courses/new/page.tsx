import { ActionForm, SubmitButton } from '@/components/forms';
import { Card, Field, Input, PageHeader, Select } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { createCourse } from '@/lib/course-actions';
import { LEVELS, type Topic } from '@/lib/types';

export const metadata = { title: 'New course' };

export default async function NewCoursePage() {
  const { supabase } = await requireProfile(['instructor', 'admin']);
  const { data: topics } = await supabase.from('topics').select('id, name').order('position');

  return (
    <>
      <PageHeader title="New course" subtitle="Start with the basics. You can change everything later." />
      <Card className="max-w-[640px] bg-white p-6">
        <ActionForm action={createCourse} className="space-y-5">
          <Field label="Course title" htmlFor="title" required>
            <Input id="title" name="title" required minLength={3} maxLength={120} placeholder="e.g. Git & GitHub basics" autoFocus />
          </Field>
          <Field label="One-line summary" htmlFor="subtitle" hint="Optional">
            <Input id="subtitle" name="subtitle" maxLength={200} placeholder="What a learner can do after this course" />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Level" htmlFor="level">
              <Select id="level" name="level" defaultValue="beginner">
                {LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
              </Select>
            </Field>
            <Field label="Topic" htmlFor="topic_id">
              <Select id="topic_id" name="topic_id" defaultValue="">
                <option value="">Choose later</option>
                {((topics ?? []) as Pick<Topic, 'id' | 'name'>[]).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </Select>
            </Field>
          </div>
          <SubmitButton>Create course</SubmitButton>
        </ActionForm>
      </Card>
    </>
  );
}
