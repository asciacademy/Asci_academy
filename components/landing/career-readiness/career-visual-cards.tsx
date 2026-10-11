"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, FileText, Terminal, ShieldCheck, Briefcase } from "lucide-react"
import { CareerPreview, type CareerPreviewId } from "@/components/landing/visuals/career-previews"

interface CareerCardItem {
  id: string
  previewId: CareerPreviewId
  category: string
  title: string
  description: string
  actionLabel: string
  href: string
}

const CAREER_CARDS: CareerCardItem[] = [
  {
    id: "resume",
    previewId: "resume",
    category: "Resume Engine",
    title: "Build a stronger resume",
    description: "Format technical accomplishments with quantified metrics and live project links that easily pass automated ATS screening.",
    actionLabel: "Preview Resume Audit",
    href: "/career/resume",
  },
  {
    id: "interview",
    previewId: "interview",
    category: "Mock Interviews",
    title: "Practice technical interviews",
    description: "Simulate live coding screens with timers, real test suites, and Socratic feedback on algorithmic time complexity.",
    actionLabel: "Try Mock Interview",
    href: "/career/interview",
  },
  {
    id: "portfolio",
    previewId: "portfolio",
    category: "Proof-of-Work",
    title: "Showcase verified proof of work",
    description: "Replace unverifiable claims with public GitHub repositories, merged pull requests, and verified benchmark passes.",
    actionLabel: "View Candidate Portfolio",
    href: "/career/portfolio",
  },
  {
    id: "opportunities",
    previewId: "opportunities",
    category: "Direct Matching",
    title: "Discover opportunities",
    description: "Fast-track applications to engineering internships and roles based on your verified project defense milestones.",
    actionLabel: "Explore Opportunities",
    href: "/career/opportunities",
  },
]

/**
 * Visual Career Preparation Cards
 * Image/Preview-led cards (Resume, Mock Interview, Portfolio, Opportunity Match).
 * Follows the 1 visual + 1 headline + 1 short description + 1 action rule.
 * Zero green tokens. Strict Obsidian, Pearl, Sapphire & Gold palette.
 */
export function CareerVisualCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {CAREER_CARDS.map((card) => (
        <div
          key={card.id}
          className="group flex flex-col justify-between rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#0073E6]/40 dark:hover:border-[#38BDF8]/40 hover:shadow-[0_8px_24px_rgba(0,0,0,0.04)] select-none"
        >
          <div className="space-y-3.5">
            {/* Visual Preview (16:9) */}
            <div className="w-full rounded-[10px] overflow-hidden bg-[#07090E] border border-[#1E293B]">
              <CareerPreview id={card.previewId} />
            </div>

            {/* Meta & Title */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#0073E6] dark:text-[#38BDF8]">
                {card.category}
              </span>
              <h4 className="font-sans font-bold text-[16px] sm:text-[17px] text-[#151515] dark:text-[#EDEDED] leading-snug group-hover:text-[#0073E6] dark:group-hover:text-[#38BDF8] transition-colors">
                {card.title}
              </h4>
            </div>

            {/* Short Description */}
            <p className="font-sans text-[12.5px] leading-relaxed text-[#666666] dark:text-[#94A3B8]">
              {card.description}
            </p>
          </div>

          {/* Action Link */}
          <div className="pt-3 mt-3 border-t border-[#E7E7E3] dark:border-[#232D3F]">
            <Link
              href={card.href}
              className="inline-flex items-center gap-1 text-[12.5px] font-sans font-medium text-[#151515] dark:text-[#EDEDED] group-hover:text-[#0073E6] dark:group-hover:text-[#38BDF8] transition-colors"
            >
              <span>{card.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}
