import 'server-only';
import { unstable_cache } from 'next/cache';
import { createPublicClient } from '@/lib/supabase/public';
import { supabaseConfigured } from '@/lib/supabase/env';
import { orderLessons } from '@/lib/courses';
import type { CourseLevel, LearningPath, Topic } from '@/lib/types';
import type { FeaturedCourse, HomeCourse, HomeTopic } from '@/components/home/types';
import type { PathCardData } from '@/components/learn/PathCard';
import {
  FALLBACK_CATALOG_COURSES,
  FALLBACK_PATH_CARDS,
  FALLBACK_TOPICS,
  getFallbackLandingCatalog,
} from '@/lib/courses-fallback';

type CourseRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  cover_url: string | null;
  level: CourseLevel;
  instructor_name: string | null;
  topic: { id?: string; slug: string; name: string } | null;
};

export type CatalogCourse = CourseRow & {
  topic_id?: string | null;
  price_paise?: number | null;
  lessonCount: number;
  minutes: number;
};

const REVALIDATE_SECONDS = 60;

export const getCachedLandingCatalog = unstable_cache(
  async (): Promise<{
    courses: HomeCourse[];
    topics: HomeTopic[];
    featured: FeaturedCourse | null;
    paths: PathCardData[];
  }> => {
    const fallback = getFallbackLandingCatalog();
    if (!supabaseConfigured) return fallback;
    try {
      const supabase = createPublicClient();
      const [{ data: rows }, { data: pathRows }, { data: pathLinks }] = await Promise.all([
        supabase
          .from('courses')
          .select('id, slug, title, subtitle, cover_url, level, instructor_name, topic:topics(slug, name)')
          .eq('status', 'published')
          .order('published_at', { ascending: false })
          .limit(30),
        supabase
          .from('paths')
          .select('slug, title, subtitle, cover_url, id')
          .eq('status', 'published')
          .order('created_at', { ascending: false })
          .limit(3),
        supabase.from('path_courses').select('path_id'),
      ]);

      const all = (rows ?? []) as unknown as CourseRow[];
      if (all.length === 0) return fallback;

      const paths: PathCardData[] =
        pathRows && pathRows.length > 0
          ? (pathRows as (PathCardData & { id: string })[]).map((p) => ({
              ...p,
              courseCount: (pathLinks ?? []).filter((l) => l.path_id === p.id).length,
            }))
          : fallback.paths;
      const shown = all.slice(0, 6);
      const ids = shown.map((c) => c.id);

      const [{ data: lessons }, { data: modules }] = ids.length
        ? await Promise.all([
            supabase
              .from('lessons')
              .select('course_id, module_id, title, kind, position, est_minutes')
              .in('course_id', ids),
            supabase.from('course_modules').select('id, course_id, position').in('course_id', ids),
          ])
        : [{ data: [] }, { data: [] }];

      const ls = (lessons ?? []) as {
        course_id: string;
        module_id: string;
        title: string;
        kind: string;
        position: number;
        est_minutes: number | null;
      }[];

      const stats = (cid: string) => {
        const mine = ls.filter((l) => l.course_id === cid);
        return { lessonCount: mine.length, minutes: mine.reduce((n, l) => n + (l.est_minutes ?? 0), 0) };
      };

      const courses: HomeCourse[] = shown.map((c) => ({ ...c, ...stats(c.id) }));

      const topicCounts = new Map<string, HomeTopic>();
      for (const c of all) {
        if (!c.topic) continue;
        const t = topicCounts.get(c.topic.slug) ?? { slug: c.topic.slug, name: c.topic.name, count: 0 };
        t.count += 1;
        topicCounts.set(c.topic.slug, t);
      }

      const first = courses[0];
      const featured: FeaturedCourse | null = first
        ? {
            ...first,
            lessonCount: first.lessonCount ?? 0,
            minutes: first.minutes ?? 0,
            outline: orderLessons(
              ((modules ?? []) as { id: string; course_id: string; position: number }[]).filter(
                (m) => m.course_id === first.id,
              ),
              ls.filter((l) => l.course_id === first.id),
            )
              .slice(0, 4)
              .map((l) => ({ title: l.title, kind: l.kind })),
          }
        : null;

      return {
        courses,
        topics: [...topicCounts.values()].sort((a, b) => b.count - a.count),
        featured,
        paths,
      };
    } catch {
      return getFallbackLandingCatalog();
    }
  },
  ['catalog-landing'],
  { revalidate: REVALIDATE_SECONDS, tags: ['catalog'] },
);

export const getCachedCoursesCatalog = unstable_cache(
  async (): Promise<{ topics: Topic[]; courses: CatalogCourse[] }> => {
    if (!supabaseConfigured) return { topics: FALLBACK_TOPICS, courses: FALLBACK_CATALOG_COURSES };
    try {
      const supabase = createPublicClient();
      const [{ data: topics }, { data: rows }] = await Promise.all([
        supabase.from('topics').select('id, slug, name, position').order('position'),
        supabase
          .from('courses')
          .select('id, slug, title, subtitle, cover_url, level, instructor_name, price_paise, topic_id, topic:topics(id, slug, name)')
          .eq('status', 'published')
          .order('published_at', { ascending: false })
          .limit(60),
      ]);

      const list = (rows ?? []) as unknown as (CourseRow & { topic_id?: string | null })[];
      if (list.length === 0) {
        return {
          topics: topics && topics.length > 0 ? (topics as Topic[]) : FALLBACK_TOPICS,
          courses: FALLBACK_CATALOG_COURSES,
        };
      }
      const ids = list.map((c) => c.id);
      const stats = new Map<string, { n: number; min: number }>();

      if (ids.length) {
        const { data: lessons } = await supabase.from('lessons').select('course_id, est_minutes').in('course_id', ids);
        for (const l of lessons ?? []) {
          const s = stats.get(l.course_id) ?? { n: 0, min: 0 };
          s.n += 1;
          s.min += l.est_minutes ?? 0;
          stats.set(l.course_id, s);
        }
      }

      return {
        topics: topics && topics.length > 0 ? (topics as Topic[]) : FALLBACK_TOPICS,
        courses: list.map((c) => ({
          ...c,
          lessonCount: stats.get(c.id)?.n ?? 0,
          minutes: stats.get(c.id)?.min ?? 0,
        })),
      };
    } catch {
      return { topics: FALLBACK_TOPICS, courses: FALLBACK_CATALOG_COURSES };
    }
  },
  ['catalog-courses'],
  { revalidate: REVALIDATE_SECONDS, tags: ['catalog'] },
);

export const getCachedPathsCatalog = unstable_cache(
  async (): Promise<PathCardData[]> => {
    if (!supabaseConfigured) return FALLBACK_PATH_CARDS;
    try {
      const supabase = createPublicClient();
      const [{ data: paths }, { data: links }] = await Promise.all([
        supabase.from('paths').select('*').eq('status', 'published').order('created_at', { ascending: false }),
        supabase.from('path_courses').select('path_id'),
      ]);
      if (!paths || paths.length === 0) return FALLBACK_PATH_CARDS;
      return (paths as LearningPath[]).map((p) => ({
        slug: p.slug,
        title: p.title,
        subtitle: p.subtitle,
        cover_url: p.cover_url,
        courseCount: (links ?? []).filter((l) => l.path_id === p.id).length,
      }));
    } catch {
      return FALLBACK_PATH_CARDS;
    }
  },
  ['catalog-paths'],
  { revalidate: REVALIDATE_SECONDS, tags: ['catalog'] },
);
