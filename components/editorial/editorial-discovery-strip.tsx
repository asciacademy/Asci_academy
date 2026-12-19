"use client"

import React from "react"
import Link from "next/link"
import { Flame, ArrowRight, Sparkles } from "lucide-react"
import { SparkStar } from "./doodle-library"

const TRENDING_TAGS = [
  { name: "AI", href: "/paths/ai-engineer", count: "2.4k" },
  { name: "MACHINE LEARNING", href: "/paths/ai-engineer", count: "1.8k" },
  { name: "PYTHON", href: "/programs/python", count: "3.5k" },
  { name: "DSA", href: "/dsa", count: "4.2k" },
  { name: "LLMs", href: "/paths/ai-engineer", count: "980" },
  { name: "AI AGENTS", href: "/paths/ai-engineer", count: "1.2k" },
  { name: "SYSTEM DESIGN", href: "/programs/system-design", count: "1.6k" },
]

export function EditorialDiscoveryStrip() {
  return (
    <div className="border-b border-[#E2E8F0] dark:border-white/10 bg-white dark:bg-[#161C26] py-3.5 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <SparkStar className="w-4 h-4 text-[#F97316]" />
          <span className="font-mono text-xs font-black tracking-widest text-[#111827] dark:text-white uppercase">
            TRENDING NOW
          </span>
          <span className="text-gray-400 font-mono text-xs hidden sm:inline">{"//"}</span>
        </div>

        {/* Horizontally scrollable interactive tags matching Section 11 */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1">
          {TRENDING_TAGS.map((tag) => (
            <Link
              key={tag.name}
              href={tag.href}
              className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold bg-[#F5F9FF] dark:bg-[#111827] border-2 border-gray-900/15 dark:border-white/15 hover:border-[#1C49C2] dark:hover:border-[#F97316] hover:bg-[#1C49C2] hover:text-white dark:hover:bg-[#F97316] text-[#111827] dark:text-gray-200 transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>[ {tag.name} ]</span>
              <span className="text-[10px] opacity-70 group-hover:opacity-100 hidden sm:inline">
                {tag.count}
              </span>
            </Link>
          ))}
        </div>

        <Link
          href="/courses"
          className="hidden lg:inline-flex items-center gap-1 font-mono text-xs font-bold text-[#1C49C2] dark:text-[#F97316] hover:underline shrink-0"
        >
          <span>VIEW ALL TOPICS</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}
