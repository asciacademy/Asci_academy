"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Star, Users, BookOpen, Layers } from "lucide-react"
import { CourseThumbnail, type CourseThumbnailId } from "@/components/landing/visuals/course-thumbnails"
import { cn } from "@/lib/utils"

export interface CourseCardItem {
  id: string
  thumbnailId: CourseThumbnailId
  category: string
  title: string
  description: string
  topics: string
  level: string
  duration: string
  rating?: number
  reviewsCount?: string
  learnersCount?: string
  modulesCount?: number
  projectsCount?: number
  hasCertificate?: boolean
  href: string
}

export interface CourseCardProps {
  course: CourseCardItem
  onSelect?: () => void
  isSelected?: boolean
}

/**
 * CARD A — Modern Course / Learning Path Card (CodeChef UX Pattern)
 * 
 * Hierarchy:
 * [ IMAGE (16:9 THUMBNAIL) ]
 * RATING ★ 4.9 (14k+) · CATEGORY
 * Course title
 * 1-line description
 * Metrics: X Modules · Y Projects · Z Learners
 * Footer: Level · [ Enrol Now → ]
 * 
 * Strict Obsidian, Pearl, Sapphire & Soft Gold palette. Zero green tokens.
 */
export function CourseCard({ course, onSelect, isSelected = false }: CourseCardProps) {
  const rating = course.rating ?? 4.9
  const reviewsCount = course.reviewsCount ?? "12k+"
  const learnersCount = course.learnersCount ?? "18k+ learners"
  const modulesCount = course.modulesCount ?? 6
  const projectsCount = course.projectsCount ?? 3

  return (
    <div
      onClick={onSelect}
      className={cn(
        "group relative flex flex-col justify-between rounded-[16px] bg-white dark:bg-[#111722] border transition-all duration-200 select-none overflow-hidden cursor-pointer",
        "hover:-translate-y-[3px] hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)]",
        "motion-reduce:hover:translate-y-0 motion-reduce:transition-none",
        isSelected
          ? "border-[#0D6EFD] ring-2 ring-[#0D6EFD]/20 bg-[#F0F7FF]/20 dark:bg-[#141C2B]"
          : "border-[#E7E7E3] dark:border-[#232D3F] hover:border-[#0D6EFD]/40 dark:hover:border-[#38BDF8]/40"
      )}
    >
      <div className="p-4 sm:p-5 space-y-3.5">
        {/* 1. 16:9 Visual Thumbnail with subtle scale on hover */}
        <div className="w-full overflow-hidden rounded-[10px] transform transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none">
          <CourseThumbnail id={course.thumbnailId} />
        </div>

        {/* 2. Rating & Category Strip (CodeChef Pattern) */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-1.5 text-xs font-mono font-medium">
            <span className="flex items-center gap-1 text-[#F59E0B]">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] stroke-[#F59E0B]" />
              <span className="font-bold text-[#151515] dark:text-[#EDEDED]">{rating.toFixed(1)}</span>
            </span>
            <span className="text-[#8A8A8A]">({reviewsCount})</span>
          </div>

          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#0D6EFD] dark:text-[#38BDF8]">
            {course.category}
          </span>
        </div>

        {/* 3. Title & 1-Line Description */}
        <div className="space-y-1.5">
          <h3 className="font-sans font-bold text-[17px] sm:text-[18px] text-[#151515] dark:text-[#EDEDED] leading-snug group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors">
            {course.title}
          </h3>
          <p className="font-sans text-[13px] text-[#666666] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
            {course.description}
          </p>
        </div>

        {/* 4. Curriculum Specs Strip (Modules · Projects · Learners) */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-[#8A8A8A] pt-1 border-t border-[#F0F0EE] dark:border-[#1E2638]">
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-[#0D6EFD] dark:text-[#38BDF8]" />
            {modulesCount} Modules
          </span>
          <span className="text-[#D8D8D4] dark:text-[#333]">•</span>
          <span className="flex items-center gap-1">
            <Layers className="w-3 h-3 text-[#0D6EFD] dark:text-[#38BDF8]" />
            {projectsCount} Capstones
          </span>
          <span className="text-[#D8D8D4] dark:text-[#333]">•</span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3 text-[#F59E0B]" />
            {learnersCount}
          </span>
        </div>
      </div>

      {/* 5. Footer: Level & CodeChef Enrol Now CTA */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#FFFFFF] dark:bg-[#0E131D] border-t border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-between text-xs font-mono">
        <span className="px-2 py-0.5 rounded-[4px] bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626] text-[#666666] dark:text-[#94A3B8]">
          {course.level} · {course.duration}
        </span>

        <Link
          href={course.href}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#151515] dark:bg-[#EDEDED] text-[#FFFFFF] dark:text-[#111111] font-sans font-semibold text-[12.5px] hover:bg-[#0D6EFD] dark:hover:bg-[#38BDF8] dark:hover:text-[#0B0E14] transition-colors shadow-xs"
        >
          <span>Enrol now</span>
          <ArrowRight className="w-3.5 h-3.5 transform transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
        </Link>
      </div>
    </div>
  )
}
