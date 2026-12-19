import { notFound } from 'next/navigation';
import {
  PathDetailBody,
  StaticPathDetail,
  getLearningPathBySlug,
  getPathMetadata,
  loadPathBySlug,
} from '@/components/learn/PathSlugView';

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  return getPathMetadata((await params).slug);
}

export default async function DashboardPathDetailPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Promise<{ error?: string }>;
}) {
  const { slug } = await params;
  const { error } = await searchParams;
  const data = await loadPathBySlug(slug);

  if (!data) {
    const staticPath = getLearningPathBySlug(slug);
    if (!staticPath) notFound();
    return <StaticPathDetail path={staticPath} />;
  }

  return (
    <PathDetailBody
      data={data}
      error={error}
      pathsHref="/dashboard/paths"
      coursesHref="/dashboard/courses"
    />
  );
}
