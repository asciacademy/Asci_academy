"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Briefcase, MapPin, Calendar, CheckCircle2 } from "lucide-react"
import { LandingContainer, EmptyState } from "./shared"
import { cn } from "@/lib/utils"

export interface JobRecord {
  id: string
  title: string
  company: string
  location: string
  role_type?: string
  work_mode?: string
  compensation?: string
  skills?: string[]
  created_at?: string
  application_url?: string
}

interface CareerSectionProps {
  jobs?: JobRecord[]
}

const CAREER_PROGRESSION = [
  {
    step: "01",
    name: "Learn",
    description: "Master first-principles concepts through structured courses and interactive compiler lessons.",
    href: "/courses",
  },
  {
    step: "02",
    name: "Build",
    description: "Construct working software systems and guided capstones with verifiable Git repositories.",
    href: "/projects",
  },
  {
    step: "03",
    name: "Prove",
    description: "Validate skills through automated test suites, algorithmic challenges, and cryptographic credentials.",
    href: "/verify",
  },
  {
    step: "04",
    name: "Apply",
    description: "Connect verified code evidence to real internship and software engineering openings.",
    href: "/career",
  },
]

/**
 * 12 — CAREER & OPPORTUNITIES (Sections 29 & 30)
 * Uses Learn → Build → Prove → Apply corresponding to actual ASCI platform features.
 * Displays genuine jobs from backend only; renders clean empty state when no records exist.
 * No fake salaries, no fake partnerships, no placement guarantee claims.
 */
export function CareerSection({ jobs = [] }: CareerSectionProps) {
  return (
    <section id="career" className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-blue-50 text-[#0073E6] dark:bg-white/5 dark:text-[#38BDF8] border border-blue-200/80 dark:border-white/10 mb-3">
              <span>Direct Industry Placement</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              The Verified Talent Pipeline
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
              A transparent path built on demonstrated engineering capability, not inflated resume claims.
            </p>
          </div>

          <Link
            href="/career"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0073E6] hover:text-[#1C49C2] dark:text-[#38BDF8] dark:hover:text-blue-300 transition-colors shrink-0 group"
          >
            <span>Career Portal</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4-Stage Progression Grid: Learn → Build → Prove → Apply */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {CAREER_PROGRESSION.map((stage) => (
            <Link
              key={stage.name}
              href={stage.href}
              className="group p-5 rounded-2xl bg-slate-50 dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 hover:border-[#0073E6]/60 dark:hover:border-[#0073E6]/60 transition-all duration-200 shadow-2xs hover:shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-7 h-7 rounded-lg bg-blue-50 text-[#0073E6] dark:bg-white/5 dark:text-[#38BDF8] font-mono text-xs font-bold flex items-center justify-center border border-blue-200/80 dark:border-white/10">
                    {stage.step}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 group-hover:text-[#0073E6] dark:group-hover:text-[#38BDF8] transition-colors">
                    Explore →
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                  {stage.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                  {stage.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Active Jobs & Opportunities (Rule 30) */}
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-4">
            Current Opportunities
          </div>

          {jobs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {job.company}
                      </span>
                      {job.work_mode && (
                        <span className="text-[10px] font-mono text-slate-400">
                          {job.work_mode}
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {job.title}
                    </h4>

                    <div className="flex items-center gap-3 text-xs text-slate-500 font-mono mt-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{job.location}</span>
                      </span>
                      {job.role_type && <span>· {job.role_type}</span>}
                    </div>

                    {job.skills && job.skills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {job.skills.map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/5 text-slate-700 dark:text-slate-300"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between text-xs">
                    {job.compensation ? (
                      <span className="font-mono text-xs font-semibold text-slate-900 dark:text-white">
                        {job.compensation}
                      </span>
                    ) : (
                      <span className="text-slate-400 font-mono text-[11px]">Competitive</span>
                    )}

                    <Link
                      href={job.application_url || `/career/${job.id}`}
                      className="font-semibold text-[#0073E6] dark:text-[#38BDF8]"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Truthful Empty State per Rule 3 & 30 */
            <EmptyState
              title="No open opportunities currently listed."
              description="New technical listings will appear here. Focus on completing project capstones and algorithmic benchmarks to be ready when openings are posted."
              action={{
                label: "Explore Capstone Projects →",
                href: "/projects",
              }}
            />
          )}
        </div>
      </LandingContainer>
    </section>
  )
}
