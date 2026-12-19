import type { CourseCardData } from '@/components/learn/CourseCard';

export type HomeCourse = CourseCardData & { id: string };

export type FeaturedCourse = HomeCourse & {
  lessonCount: number;
  minutes: number;
  outline: { title: string; kind: string }[];
};

export type HomeTopic = { slug: string; name: string; count: number };
