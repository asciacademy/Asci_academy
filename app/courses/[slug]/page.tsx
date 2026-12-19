import { notFound } from 'next/navigation';
import PublicShell from '@/components/learn/PublicShell';
import {
  CourseDetailBody,
  CourseDetailView,
  getCourseMetadata,
  getCurriculumCourseBySlug,
  loadCourseBySlug,
} from '@/components/learn/CourseSlugView';

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  return getCourseMetadata((await params).slug);
}

export default async function CoursePage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams?: Promise<{ error?: string }>;
}) {
  const { slug } = await params;
  const { error } = searchParams ? await searchParams : {};
  const data = await loadCourseBySlug(slug);

  if (!data) {
    const curriculum = getCurriculumCourseBySlug(slug);
    if (!curriculum) notFound();
    return (
      <PublicShell>
        <CourseDetailView course={curriculum} />
      </PublicShell>
    );
  }

  return (
    <PublicShell>
      <CourseDetailBody data={data} error={error} />
    </PublicShell>
  );
}
