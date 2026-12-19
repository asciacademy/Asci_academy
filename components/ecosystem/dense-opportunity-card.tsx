"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Clock, Trophy, MapPin, Briefcase, Sparkles, Building2 } from "lucide-react"

export interface DenseOpportunity {
  id: string
  company: string
  companyLogo?: string
  title: string
  tagline: string
  type: "hackathon" | "internship" | "job" | "competition" | "scholarship" | "workshop" | "event"
  tags: string[]
  reward: string // e.g. "₹5,00,000 Prize Pool" or "₹45,000/mo Stipend" or "₹18 - 24 LPA"
  deadlineDays: number // e.g. 12
  location?: string
  isFeatured?: boolean
  slug?: string
}

export function DenseOpportunityCard({ opp }: { opp: DenseOpportunity }) {
  const typeBadgeColors = {
    hackathon: "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800/40",
    internship: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/40",
    job: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/40",
    competition: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/40",
    scholarship: "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/40",
    workshop: "bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-950/40 dark:text-cyan-300 dark:border-cyan-800/40",
    event: "bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
  }[opp.type] || "bg-gray-100 text-gray-800 border-gray-200"

  const href = `/opportunities/${opp.slug || opp.id}`

  return (
    <div className="group relative flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#12161E] border border-gray-200 dark:border-gray-800 hover:border-[#1C49C2] dark:hover:border-[#0D6EFD] hover:shadow-lg transition-all duration-200">
      <div>
        {/* Top Company Row */}
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 flex items-center justify-center font-bold text-xs text-gray-700 dark:text-gray-200 shrink-0 uppercase">
              {opp.companyLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={opp.companyLogo} alt={opp.company} className="w-5 h-5 object-contain" />
              ) : (
                opp.company.slice(0, 2)
              )}
            </div>
            <div className="min-w-0">
              <span className="block text-xs font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider truncate">
                {opp.company}
              </span>
            </div>
          </div>

          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wide uppercase border shrink-0 ${typeBadgeColors}`}
          >
            {opp.type}
          </span>
        </div>

        {/* Opportunity Title & Tagline */}
        <h3 className="text-base font-extrabold text-gray-900 dark:text-white group-hover:text-[#1C49C2] dark:group-hover:text-[#0D6EFD] transition-colors leading-snug line-clamp-1">
          {opp.title}
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
          {opp.tagline}
        </p>

        {/* Skill Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3.5">
          {opp.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded text-[11px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/60 dark:border-gray-700"
            >
              🏷 {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card Bottom Meta & CTA */}
      <div className="mt-5 pt-3.5 border-t border-gray-100 dark:border-gray-800/80">
        <div className="flex items-center justify-between gap-2 text-xs mb-3">
          <div className="flex items-center gap-1.5 font-bold text-gray-900 dark:text-gray-100">
            <Trophy className="w-3.5 h-3.5 text-[#0D6EFD]" />
            <span>{opp.reward}</span>
          </div>

          <div className="flex items-center gap-1 font-semibold text-gray-500 dark:text-gray-400 text-[11px]">
            <Clock className="w-3 h-3 text-amber-500" />
            <span>{opp.deadlineDays} DAYS LEFT</span>
          </div>
        </div>

        <Link
          href={href}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold bg-[#1C49C2] hover:bg-[#143796] dark:bg-[#0D6EFD] dark:hover:bg-[#D44F00] text-white shadow-sm transition-all group-hover:shadow-md"
        >
          <span>VIEW OPPORTUNITY</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  )
}
