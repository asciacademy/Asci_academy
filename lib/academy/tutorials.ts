import { PROGRAMMING_TUTORIALS } from "./tutorials-programming"
import { WEB_TUTORIALS } from "./tutorials-web"
import { SYSTEMS_TUTORIALS } from "./tutorials-systems"
import type { TutorialTrackContent } from "./tutorials-types"

export type { TutorialLesson, TutorialTrackContent, TutorialSelfCheck } from "./tutorials-types"

export const TUTORIALS: Record<string, TutorialTrackContent> = {
  ...PROGRAMMING_TUTORIALS,
  ...WEB_TUTORIALS,
  ...SYSTEMS_TUTORIALS,
}

export function getTutorialTrack(slug: string): TutorialTrackContent | undefined {
  return Object.hasOwn(TUTORIALS, slug) ? TUTORIALS[slug] : undefined
}

export function getTutorialLesson(language: string, slug: string) {
  return getTutorialTrack(language)?.lessons.find((lesson) => lesson.slug === slug)
}

export function getTutorialLessonHref(language: string, lesson: string): string {
  return `/tutorials/${encodeURIComponent(language)}/${encodeURIComponent(lesson)}`
}

export function getTutorialNeighbors(language: string, slug: string) {
  const lessons = getTutorialTrack(language)?.lessons ?? []
  const index = lessons.findIndex((lesson) => lesson.slug === slug)
  if (index === -1) return { previous: undefined, next: undefined, index: -1 }
  return { previous: lessons[index - 1], next: lessons[index + 1], index }
}
