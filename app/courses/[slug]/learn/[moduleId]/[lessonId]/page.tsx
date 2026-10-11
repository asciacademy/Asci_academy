import React from "react"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getCurriculumCourseBySlug } from "@/lib/curriculum-data"
import { LessonExperience } from "@/components/learn/lesson-experience"

interface LessonPageProps {
  params: Promise<{
    slug: string
    moduleId: string
    lessonId: string
  }>
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { slug, moduleId, lessonId } = await params
  const course = getCurriculumCourseBySlug(slug)

  if (!course) {
    return { title: "Lesson Not Found | ASCI Academy" }
  }

  const moduleObj = course.modules.find((m) => m.id === moduleId)
  const lessonObj = moduleObj?.lessons.find((l) => l.id === lessonId)

  return {
    title: `${lessonObj?.title || "Lesson"} — ${course.title} | ASCI Academy`,
    description: lessonObj?.description || course.description,
  }
}

export default async function CourseLessonPage({ params }: LessonPageProps) {
  const { slug, moduleId, lessonId } = await params
  const course = getCurriculumCourseBySlug(slug)

  if (!course) {
    notFound()
  }

  return (
    <LessonExperience
      course={course}
      initialModuleId={moduleId}
      initialLessonId={lessonId}
    />
  )
}
