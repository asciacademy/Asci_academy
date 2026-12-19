import React from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, Layers3 } from "lucide-react"
import { CURRICULUM_COURSES, type CurriculumCourse } from "@/lib/curriculum-data"
import { getLearningLanguage } from "@/lib/academy/catalog"

const featuredSlugs = ["python", "javascript", "html"] as const

export const LANDING_COURSES = featuredSlugs.flatMap((slug) => {
  const course = CURRICULUM_COURSES.find((entry) => entry.slug === slug)
  return course ? [course] : []
})

export function LandingCourseCard({ course }: { course: CurriculumCourse }) {
  const language = getLearningLanguage(course.slug)
  const lessonCount = course.modules.reduce((total, module) => total + module.lessons.length, 0)

  return (
    <article
      data-course-slug={course.slug}
      className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.06)] focus-within:ring-2 focus-within:ring-[#0D6EFD]/40 dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#F5F9FF] px-5 py-4 dark:border-[#232D3F] dark:bg-[#0B0E14]">
        <span
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white font-mono text-sm font-bold text-[#0F172A] shadow-2xs dark:border-[#232D3F] dark:bg-[#111722] dark:text-white"
        >
          {language?.shortLabel ?? <BookOpen className="size-5 text-[#0D6EFD]" />}
        </span>
        <span className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-[#667085] dark:border-[#232D3F] dark:bg-[#111722] dark:text-[#A7B0BF]">
          {course.level}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0952BD] dark:text-[#60A5FA]">
          {course.category}
        </p>
        <h3 className="text-lg font-bold leading-snug tracking-tight text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white">
          {course.title}
        </h3>
        <p className="mb-5 mt-2 line-clamp-2 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
          {course.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-[#667085] dark:text-[#A7B0BF]">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen aria-hidden="true" className="size-3.5 text-[#8C95A6]" />
            {lessonCount} {lessonCount === 1 ? "lesson" : "lessons"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers3 aria-hidden="true" className="size-3.5 text-[#8C95A6]" />
            {course.modules.length} {course.modules.length === 1 ? "module" : "modules"}
          </span>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#E2E8F0] pt-3.5 dark:border-[#232D3F]">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              course.is_premium
                ? "border border-[#BFDBFE] bg-[#EFF6FF] text-[#0952BD] dark:border-[#0952BD]/40 dark:bg-[#0D6EFD]/10 dark:text-[#60A5FA]"
                : "border border-[#E2E8F0] bg-[#F5F9FF] text-[#555555] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF]"
            }`}
          >
            {course.is_premium ? "Premium course" : "Free to start"}
          </span>
          <Link
            href={`/courses/${course.slug}`}
            aria-label={`View course: ${course.title}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-semibold text-[#0F172A] transition-all hover:text-[#0D6EFD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] dark:text-white dark:hover:text-[#60A5FA]"
          >
            <span>View course</span>
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export function LandingCourseCards() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {LANDING_COURSES.map((course) => (
        <LandingCourseCard key={course.slug} course={course} />
      ))}
    </div>
  )
}
