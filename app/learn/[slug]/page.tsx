import { notFound, redirect } from 'next/navigation';
import { requireProfile } from '@/lib/auth';
import { orderLessons } from '@/lib/courses';

/** /learn/<course> → the lesson to resume (last opened, else first not done, else first). */
export default async function ResumeCourse({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { supabase, profile } = await requireProfile();
  const { data: course } = await supabase.from('courses').select('id').eq('slug', slug).maybeSingle();
  if (!course) notFound();
  const [{ data: modules }, { data: lessons }, { data: enrollment }, { data: progress }] = await Promise.all([
    supabase.from('course_modules').select('id, position').eq('course_id', course.id),
    supabase.from('lessons').select('id, module_id, position').eq('course_id', course.id),
    supabase.from('enrollments').select('last_lesson_id').eq('course_id', course.id).eq('user_id', profile.id).maybeSingle(),
    supabase.from('lesson_progress').select('lesson_id').eq('course_id', course.id).eq('user_id', profile.id),
  ]);
  const ordered = orderLessons(modules ?? [], lessons ?? []);
  if (!ordered.length) redirect(`/courses/${slug}`);
  const done = new Set((progress ?? []).map((p) => p.lesson_id));
  const target =
    ordered.find((l) => l.id === enrollment?.last_lesson_id && !done.has(l.id)) ??
    ordered.find((l) => !done.has(l.id)) ??
    ordered[0];
  redirect(`/learn/${slug}/${target.id}`);
}
