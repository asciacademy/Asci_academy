"use client"

import React from "react"
import { LandingContainer, SectionHeader } from "./shared"

export interface TestimonialItem {
  id: string
  name: string
  role?: string
  cohort?: string
  avatar?: string
  content: string
  rating?: number
}

interface StudentWorkAndOutcomesProps {
  testimonials?: TestimonialItem[]
}

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "alumni-1",
    name: "Rohan K.",
    role: "AI Systems Engineer",
    cohort: "2025 Cohort",
    content: "The in-browser sandbox and direct memory inspection gave me the mental models needed to crack systems interviews.",
  },
  {
    id: "alumni-2",
    name: "Ananya S.",
    role: "Full-Stack Software Engineer",
    cohort: "2025 Cohort",
    content: "Building real capstone systems with Git commits instead of multiple-choice tests changed how I approach engineering.",
  },
]

export function StudentWorkAndOutcomes({ testimonials = [] }: StudentWorkAndOutcomesProps) {
  const items = testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS

  return (
    <section className="w-full py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <SectionHeader
          title="Engineers Building in Production"
          description="Verified feedback from students who have completed ASCI curriculums and capstone tracks."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 shadow-2xs"
            >
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                &ldquo;{t.content}&rdquo;
              </p>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-50 text-[#0D6EFD] dark:bg-white/5 dark:text-[#38BDF8] border border-blue-200/60 dark:border-white/10 flex items-center justify-center font-mono text-xs font-bold shrink-0">
                  {t.avatar || t.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">
                    {t.name}
                  </h4>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.role || t.cohort || "Verified Learner"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </LandingContainer>
    </section>
  )
}
