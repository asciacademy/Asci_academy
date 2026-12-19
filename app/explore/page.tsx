import PublicShell from '@/components/learn/PublicShell';
import ExploreHubClient from '@/components/explore/ExploreHubClient';
import { getCachedCoursesCatalog, getCachedPathsCatalog } from '@/lib/catalog';
import { getUnifiedOpportunities } from '@/lib/public-opportunities';
import { PROJECT_BLUEPRINTS } from '@/lib/craft-projects-data';
import { PRACTICE_PROBLEMS } from '@/lib/practice-problems';

export const metadata = {
  title: 'Explore',
  description:
    'Search Computer Science courses, learning paths, tutorials, coding challenges, projects, and opportunities.',
};

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const [{ topics, courses }, paths, { items: opportunities }] = await Promise.all([
    getCachedCoursesCatalog(),
    getCachedPathsCatalog(),
    getUnifiedOpportunities('all', 48),
  ]);

  return (
    <PublicShell wide>
      <ExploreHubClient
        initialQuery={(params.q ?? '').slice(0, 80)}
        initialCategory={params.category ?? 'all'}
        courses={courses}
        topics={topics}
        paths={paths}
        projects={PROJECT_BLUEPRINTS}
        problems={PRACTICE_PROBLEMS}
        opportunities={opportunities}
      />
    </PublicShell>
  );
}
