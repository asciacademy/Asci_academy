import { notFound } from 'next/navigation';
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

export default async function DashboardCourseDetailPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Promise<{ error?: string }>;
}) {
  const { slug } = await params;
  const { error } = await searchParams;
  const data = await loadCourseBySlug(slug);

  if (!data) {
    const curriculum = getCurriculumCourseBySlug(slug);
    if (!curriculum) notFound();
    return <CourseDetailView course={curriculum} />;
  }

  return (
    <CourseDetailBody
      data={data}
      error={error}
      coursesHref="/dashboard/courses"
      practiceHref="/dashboard/practice/arena"
    />
  );
}
