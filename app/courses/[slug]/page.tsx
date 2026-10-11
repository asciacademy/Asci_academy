import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { getCurriculumCourseBySlug } from "@/lib/curriculum-data"
import { CourseDetailView } from "@/components/learn/course-detail-view"

interface CoursePageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params
  const course = getCurriculumCourseBySlug(slug)

  if (!course) {
    return {
      title: "Course Not Found | ASCI Academy",
    }
  }

  return {
    title: `${course.title} — Curriculum & Career Track | ASCI Academy`,
    description: course.description,
    alternates: { canonical: `/courses/${course.slug}` },
  }
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params
  const course = getCurriculumCourseBySlug(slug)

  if (!course) {
    notFound()
  }

  return (
    <AcademyPageShell><CourseDetailView course={course} /></AcademyPageShell>
  )
}
