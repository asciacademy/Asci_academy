import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getCurriculumCourseBySlug } from "@/lib/curriculum-data"
import { LessonExperience } from "@/components/learn/lesson-experience"

interface LessonRouteProps {
  params: Promise<{
    slug: string
    lessonId: string
  }>
}

export async function generateMetadata({ params }: LessonRouteProps): Promise<Metadata> {
  const { slug, lessonId } = await params
  const course = getCurriculumCourseBySlug(slug)
  if (!course) {
    return { title: "Lesson Not Found | ASCI Academy" }
  }
  const lessonObj = course.modules.flatMap((m) => m.lessons).find((l) => l.id === lessonId)
  return {
    title: `${lessonObj?.title || "Lesson"} — ${course.title} | ASCI Academy`,
    description: lessonObj?.description || course.description,
  }
}

export default async function CanonicalCourseLessonPage({ params }: LessonRouteProps) {
  const { slug, lessonId } = await params
  const course = getCurriculumCourseBySlug(slug)
  if (!course) {
    notFound()
  }

  const matchedModule =
    course.modules.find((m) => m.lessons.some((l) => l.id === lessonId)) ?? course.modules[0]

  if (!matchedModule) {
    notFound()
  }

  return (
    <LessonExperience
      course={course}
      initialModuleId={matchedModule.id}
      initialLessonId={lessonId}
    />
  )
}
