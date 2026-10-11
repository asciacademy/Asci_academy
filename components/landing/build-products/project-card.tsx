"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"
import { CurriculumProject, DifficultyLevel } from "./types"
import { ProjectPreview, type ProjectPreviewId } from "@/components/landing/visuals/project-previews"
import { cn } from "@/lib/utils"

export interface ProjectCardProps {
  project: CurriculumProject
}

const DIFFICULTY_STYLE: Record<DifficultyLevel, { text: string; bg: string; border: string }> = {
  Beginner: {
    text: "text-[#0073E6] dark:text-[#38BDF8]",
    bg: "bg-[#0073E6]/10",
    border: "border-[#0073E6]/25",
  },
  Intermediate: {
    text: "text-[#D97706] dark:text-[#F59E0B]",
    bg: "bg-[#F59E0B]/10",
    border: "border-[#F59E0B]/25",
  },
  Advanced: {
    text: "text-[#0073E6] dark:text-[#38BDF8]",
    bg: "bg-[#0073E6]/10",
    border: "border-[#0073E6]/25",
  },
}

/**
 * CARD C — Project Blueprint Showcase Card
 * 
 * Target ratio: 70% visual / 30% text.
 * Displays real interactive interfaces, screenshots, or mockups.
 * 
 * Hover motion:
 * - Image zooms 1–3%
 * - Subtle overlay appears
 * - Technology tags move slightly
 * - CTA arrow moves
 * 
 * Palette: Obsidian (#0B0E14), Pearl (#FDFDFC), Action Sapphire Blue (#0073E6), Soft Gold (#F59E0B). Zero Green.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const diffStyle = DIFFICULTY_STYLE[project.difficulty]

  const getPreviewId = (p: CurriculumProject): ProjectPreviewId => {
    if (p.category === "AI applications") return "ai-resume"
    if (p.category === "websites") return "ecommerce"
    if (p.category === "APIs") return "event-stream"
    if (p.category === "SaaS") return "agent-sandbox"
    if (p.category === "mobile apps") return "mobile-tracker"
    return "developer-portfolio"
  }

  return (
    <div className="group relative flex flex-col justify-between rounded-[18px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0073E6]/40 dark:hover:border-[#38BDF8]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] overflow-hidden select-none">
      <div className="space-y-4">
        {/* 1. Large Visual Interface Preview (70% Visual Ratio) */}
        <div className="relative w-full overflow-hidden rounded-[12px] bg-[#07090E] border border-[#1E293B]">
          <div className="transform transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transform-none">
            <ProjectPreview id={getPreviewId(project)} />
          </div>
          {/* Subtle hover gradient wash */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>

        {/* 2. Project Meta & Difficulty */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-[#F7F7F5] dark:bg-[#181818] text-[#8A8A8A] border border-[#E7E7E3] dark:border-[#262626]">
              {project.category}
            </span>
            <span
              className={cn(
                "text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-[4px] border",
                diffStyle.text,
                diffStyle.bg,
                diffStyle.border
              )}
            >
              {project.difficulty}
            </span>
          </div>

          <span className="text-[11px] font-mono text-[#8A8A8A] flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>~{project.estimatedHours}h build</span>
          </span>
        </div>

        {/* 3. Title & 1-2 sentence description (30% Text Ratio) */}
        <div className="space-y-1.5">
          <h4 className="font-sans font-bold text-[18px] sm:text-[19px] text-[#151515] dark:text-[#EDEDED] leading-snug group-hover:text-[#0073E6] dark:group-hover:text-[#38BDF8] transition-colors">
            {project.title}
          </h4>
          <p className="text-[13px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans line-clamp-2">
            {project.objective}
          </p>
        </div>
      </div>

      {/* 4. Tech Stack & Action Footer */}
      <div className="pt-4 mt-4 border-t border-[#E7E7E3] dark:border-[#232D3F] space-y-3">
        {/* Technologies with micro movement on hover */}
        <div className="flex flex-wrap items-center gap-1.5 transform transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[10.5px] font-mono text-[#666666] dark:text-[#94A3B8] px-2 py-0.5 rounded-[4px] bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA Link */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-[10.5px] font-mono text-[#8A8A8A] uppercase tracking-wider">
            Verified Blueprint
          </span>

          <Link
            href={`/projects/${project.blueprintSlug}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-sans font-medium text-[#151515] dark:text-[#EDEDED] group-hover:text-[#0073E6] dark:group-hover:text-[#38BDF8] transition-colors"
          >
            <span>View Project</span>
            <ArrowRight className="w-3.5 h-3.5 transform transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none" />
          </Link>
        </div>
      </div>
    </div>
  )
}
