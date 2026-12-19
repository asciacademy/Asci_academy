'use client';

import { useEffect } from 'react';
import { rememberLesson } from '@/lib/course-actions';

/** Saves "you were here" once the lesson is actually on screen. */
export default function RememberLesson({ courseId, lessonId }: { courseId: string; lessonId: string }) {
  useEffect(() => {
    rememberLesson(courseId, lessonId).catch(() => {});
  }, [courseId, lessonId]);
  return null;
}
