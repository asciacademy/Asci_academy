"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { AppleGlassIcon } from "@/components/landing/primitives/apple-glass-icon"

const previewCourse = CURRICULUM_COURSES[0]

export function HeroVisual() {
  if (!previewCourse) return null

  const modules = previewCourse.modules.slice(0, 4)

  return (
    <div className="relative mx-auto max-w-[560px] rounded-3xl border border-[#E6E6E3] bg-white p-5 shadow-[0_12px_36px_rgba(23,23,23,0.06)] dark:border-[#232D3F] dark:bg-[#111722] sm:p-7">
      <div className="mb-5 flex items-center justify-between border-b border-[#E6E6E3] pb-4 dark:border-[#232D3F]">
        <div className="flex items-center gap-3.5">
          <AppleGlassIcon name="book" variant="swift-orange" size="md" />
          <div>
            <p className="text-xs font-medium text-[#667085] dark:text-[#A7B0BF]">Curriculum preview</p>
            <p className="text-sm font-semibold text-[#171717] dark:text-white">Course outline</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-[#E6E6E3] bg-[#FAFAF8] px-2.5 py-1 font-mono text-xs text-[#667085] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF]">
            {previewCourse.level}
          </span>
          <div className="hidden sm:flex items-center gap-1.5 pl-2" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#E2E8F0] dark:bg-[#334155]" />
            <span className="h-2 w-2 rounded-full bg-[#E2E8F0] dark:bg-[#334155]" />
            <span className="h-2 w-2 rounded-full bg-[#E2E8F0] dark:bg-[#334155]" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B74400] dark:text-[#FF9B6A]">
          {previewCourse.category}
        </p>
        <h2 className="text-xl font-bold leading-snug tracking-[-0.02em] text-[#171717] dark:text-white sm:text-2xl">
          {previewCourse.title}
        </h2>
        <p className="line-clamp-2 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
          {previewCourse.description}
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-[#E6E6E3] bg-[#FAFAF8] p-4 dark:border-[#232D3F] dark:bg-[#0B0E14]">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-[#171717] dark:text-white">Included in this course</p>
          <span className="font-mono text-[11px] text-[#667085] dark:text-[#A7B0BF]">{modules.length} key modules</span>
        </div>
        <ul className="space-y-2.5">
          {(modules.length ? modules : [{ id: "overview", title: "Course overview" }]).map((module, index) => (
            <li
              key={module.id}
              className="group flex items-start gap-3 rounded-lg p-1.5 text-sm text-[#4B5563] transition-colors hover:bg-white dark:text-[#D1D5DB] dark:hover:bg-[#141C2B]"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E6E6E3] bg-white font-mono text-[11px] font-semibold text-[#667085] group-hover:border-[#F05A00] group-hover:text-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:text-[#A7B0BF]">
                {index + 1}
              </span>
              <span className="leading-5 font-medium">{module.title}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={`/courses/${previewCourse.slug}`}
        className="group mt-5 inline-flex min-h-11 w-full items-center justify-between rounded-xl border border-[#E6E6E3] bg-white px-4 text-sm font-semibold text-[#171717] transition-all hover:border-[#F05A00]/60 hover:bg-[#FFF9F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]/50 dark:border-[#232D3F] dark:bg-[#111722] dark:text-white dark:hover:bg-[#171E2A]"
      >
        <span>View course details</span>
        <span className="text-[#B74400] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#FF9B6A]">
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </Link>
    </div>
  )
}

