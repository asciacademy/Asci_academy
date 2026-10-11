import React from "react"
import { notFound, redirect } from "next/navigation"
import type { Metadata } from "next"
import { getCurriculumCourseBySlug } from "@/lib/curriculum-data"
import { LessonExperience } from "@/components/learn/lesson-experience"

interface LearnPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: LearnPageProps): Promise<Metadata> {
  const { slug } = await params
  const course = getCurriculumCourseBySlug(slug)

  if (!course) {
    return { title: "Track Not Found | ASCI Academy" }
  }

  return {
    title: `Learning: ${course.title} | ASCI Academy`,
    description: `Distraction-free learning environment for ${course.title}. Master systems engineering and industry-verified skills.`,
  }
}

export default async function CourseLearnPage({ params }: LearnPageProps) {
  const { slug } = await params
  const course = getCurriculumCourseBySlug(slug)

  if (!course) {
    notFound()
  }

  const firstMod = course.modules[0]
  const firstLes = firstMod?.lessons[0]

  return (
    <LessonExperience
      course={course}
      initialModuleId={firstMod?.id}
      initialLessonId={firstLes?.id}
    />
  )
}
