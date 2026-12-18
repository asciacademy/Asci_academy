import type { MetadataRoute } from "next"
import { ALL_PROBLEMS } from "@/lib/dsa/problem-catalog"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { getTutorialTrack, getTutorialLessonHref } from "@/lib/academy/tutorials"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://asci-academy.vercel.app"
  const now = new Date()

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/courses`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/paths`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/tutorials`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/practice`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/practice/dsa`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/opportunities`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/pricing`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/verify`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/legal/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/legal/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/legal/refunds`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/legal/cookies`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/legal/conduct`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/sandbox/call-stack`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ]

  const problemRoutes: MetadataRoute.Sitemap = ALL_PROBLEMS.map((problem) => ({
    url: `${baseUrl}/practice/dsa/${problem.slug || problem.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  const tutorialPaths = LEARNING_LANGUAGES.flatMap((language) => [
    language.tutorialHref,
    ...(getTutorialTrack(language.slug)?.lessons ?? []).map((lesson) =>
      getTutorialLessonHref(language.slug, lesson.slug)
    ),
  ])
  const tutorialRoutes: MetadataRoute.Sitemap = tutorialPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  return [...coreRoutes, ...tutorialRoutes, ...problemRoutes]
}
