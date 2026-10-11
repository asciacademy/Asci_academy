"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { Clock, BookOpen, ArrowRight } from "lucide-react"
import { LandingContainer, EmptyState } from "./shared"
import { cn } from "@/lib/utils"

export interface CourseCardItem {
  id: string
  title: string
  slug: string
  description: string
  category: string
  difficulty?: string
  duration_hours?: number
  lessons?: number
  projects?: number
  thumbnail_url?: string
  progress?: number
  is_enrolled?: boolean
}

export type CourseCategoryFilter =
  | "All"
  | "AI & ML"
  | "Full Stack"
  | "Systems & DSA"
  | "Cloud & DevOps"

export const COURSES_DATA: CourseCardItem[] = [
  {
    id: "course-1",
    title: "Production AI Systems & Agentic Workflows",
    slug: "production-ai-systems",
    description: "Build robust multi-agent orchestration engines and RAG pipelines in production.",
    category: "AI & ML",
    difficulty: "Intermediate",
    duration_hours: 42,
    lessons: 32,
    projects: 4,
  },
  {
    id: "course-2",
    title: "A2Z Data Structures & Algorithmic Patterns",
    slug: "dsa",
    description: "Master patterns from two pointers to graphs and DP with real performance benchmarks.",
    category: "Systems & DSA",
    difficulty: "Beginner",
    duration_hours: 60,
    lessons: 48,
    projects: 6,
  },
  {
    id: "course-3",
    title: "Full Stack Next.js 15, React 19 & TypeScript",
    slug: "full-stack-nextjs",
    description: "End-to-end full stack web architecture with Server Actions and modern streaming.",
    category: "Full Stack",
    difficulty: "Intermediate",
    duration_hours: 42,
    lessons: 36,
    projects: 5,
  },
  {
    id: "course-4",
    title: "System Design for High Scale Infrastructure",
    slug: "system-design",
    description: "Architect distributed message queues, consensus layers, and caching clusters.",
    category: "Systems & DSA",
    difficulty: "Advanced",
    duration_hours: 42,
    lessons: 28,
    projects: 3,
  },
  {
    id: "course-5",
    title: "Cloud-Native Infrastructure with Docker & Kubernetes",
    slug: "cloud-native-k8s",
    description: "Containerization, service mesh, CI/CD pipelines, and declarative infrastructure.",
    category: "Cloud & DevOps",
    difficulty: "Intermediate",
    duration_hours: 42,
    lessons: 30,
    projects: 4,
  },
  {
    id: "course-6",
    title: "Semantic Vector Search & Embedding Models",
    slug: "vector-search",
    description: "Implement high-dimensional vector indexes and hybrid search algorithms from scratch.",
    category: "AI & ML",
    difficulty: "Advanced",
    duration_hours: 42,
    lessons: 24,
    projects: 3,
  },
  {
    id: "course-7",
    title: "Modern Systems Programming with C++20",
    slug: "modern-cpp20",
    description: "Zero-cost abstractions, concepts, coroutines, and low-latency memory models.",
    category: "Systems & DSA",
    difficulty: "Intermediate",
    duration_hours: 42,
    lessons: 34,
    projects: 4,
  },
  {
    id: "course-8",
    title: "Cross-Platform Mobile Engineering with Expo",
    slug: "mobile-engineering-expo",
    description: "Native module bindings, offline-first sync engines, and polished native UX.",
    category: "Full Stack",
    difficulty: "Beginner",
    duration_hours: 42,
    lessons: 26,
    projects: 3,
  },
]

interface TrendingCoursesProps {
  courses?: any[]
  userEnrollments?: Record<string, { completed_lessons: number; progress_percent: number }>
}

export function CourseCardFeatured({
  course,
  progress,
}: {
  course: CourseCardItem
  progress?: number
}) {
  const courseHref = course.slug === "dsa" ? "/dsa" : "/courses"

  return (
    <div className="group flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0F131B] border border-slate-200/90 dark:border-white/10 hover:border-[#F05A00]/60 transition-all duration-200 shadow-xs hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold uppercase bg-neutral-100 dark:bg-white/5 text-neutral-800 dark:text-neutral-200 border border-slate-200/70 dark:border-white/10">
            {course.category}
          </span>
          {course.difficulty && (
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {course.difficulty}
            </span>
          )}
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug group-hover:text-[#F05A00] transition-colors">
          <Link href={courseHref}>
            {course.title}
          </Link>
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed font-normal">
          {course.description}
        </p>

        {typeof progress === "number" && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-500">Progress</span>
              <span className="font-semibold text-slate-900 dark:text-white">{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#F05A00] rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 font-mono">
          {course.duration_hours ? (
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{course.duration_hours} Hours</span>
            </span>
          ) : null}
          {course.lessons ? (
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{course.lessons} lessons</span>
            </span>
          ) : null}
        </div>

        <Link
          href={courseHref}
          className="inline-flex items-center gap-1 font-semibold text-[#F05A00] hover:underline"
        >
          <span>{typeof progress === "number" && progress > 0 ? "Continue" : "Start"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}

export function CourseCardStandard({
  course,
  progress,
}: {
  course: CourseCardItem
  progress?: number
}) {
  const courseHref = course.slug === "dsa" ? "/dsa" : "/courses"

  return (
    <div className="group flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 hover:border-[#F05A00]/50 transition-all duration-200 shadow-2xs hover:shadow-xs">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400">
            {course.category}
          </span>
          {course.difficulty && (
            <span className="text-[11px] font-mono text-slate-400">
              {course.difficulty}
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-[#F05A00] transition-colors">
          <Link href={courseHref}>
            {course.title}
          </Link>
        </h3>

        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed font-normal">
          {course.description}
        </p>

        {typeof progress === "number" && (
          <div className="mt-3">
            <div className="w-full h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#F05A00] rounded-full"
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
          {course.duration_hours && <span>{course.duration_hours} Hours</span>}
          {course.lessons && <span>· {course.lessons} lessons</span>}
        </div>

        <Link
          href={courseHref}
          className="inline-flex items-center gap-1 font-semibold text-[#F05A00] hover:underline"
        >
          <span>View</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}

export function CourseCardCompact({
  course,
}: {
  course: CourseCardItem
}) {
  const courseHref = course.slug === "dsa" ? "/dsa" : "/courses"

  return (
    <Link
      href={courseHref}
      className="group flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all text-xs"
    >
      <div className="min-w-0 pr-3">
        <div className="font-bold text-slate-900 dark:text-white truncate group-hover:text-[#F05A00] transition-colors">
          {course.title}
        </div>
        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
          {course.category} {course.duration_hours ? `· ${course.duration_hours} Hours` : ""}
        </div>
      </div>
      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
    </Link>
  )
}

export function TrendingCourses({ courses, userEnrollments = {} }: TrendingCoursesProps) {
  const [selectedFilter, setSelectedFilter] = useState<CourseCategoryFilter>("All")

  const filters: CourseCategoryFilter[] = [
    "All",
    "AI & ML",
    "Full Stack",
    "Systems & DSA",
    "Cloud & DevOps",
  ]

  const activeCourses = courses && courses.length > 0 ? courses : COURSES_DATA

  const filteredCourses = useMemo(() => {
    if (selectedFilter === "All") return activeCourses
    return activeCourses.filter((course) => course.category === selectedFilter)
  }, [activeCourses, selectedFilter])

  return (
    <section id="courses" className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Trending Engineering Courses
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              Direct hands-on courses built and taught by engineers. From language fundamentals and algorithmic design to full-stack systems and modern AI.
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F05A00] hover:text-[#d95100] transition-colors shrink-0 group"
          >
            <span>Explore All Courses</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Filters Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
          {filters.map((filter) => {
            const isActive = filter === selectedFilter
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer select-none",
                  isActive
                    ? "bg-[#F05A00] text-white shadow-2xs"
                    : "bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 hover:bg-slate-200/70 dark:hover:bg-white/10"
                )}
              >
                {filter}
              </button>
            )
          })}
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredCourses.map((course) => {
              const enrollment = userEnrollments[course.id] || userEnrollments[course.slug]
              const progress = enrollment?.progress_percent

              return (
                <CourseCardStandard
                  key={course.id || course.slug}
                  course={course}
                  progress={progress}
                />
              )
            })}
          </div>
        ) : (
          <EmptyState
            title="No courses found in this category"
            description="We are regularly updating our curriculum with new engineering tracks."
            action={{
              label: "View All Courses",
              onClick: () => setSelectedFilter("All"),
            }}
          />
        )}
      </LandingContainer>
    </section>
  )
}
