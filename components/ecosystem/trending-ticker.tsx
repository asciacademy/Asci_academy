"use client"

import React from "react"
import Link from "next/link"
import { Flame, TrendingUp, Sparkles, ArrowRight } from "lucide-react"

const TRENDING_TOPICS = [
  { name: "ML", count: "1.4k active", href: "/paths/ai-engineer", color: "hover:border-purple-500 hover:text-purple-600" },
  { name: "Python", count: "3.2k active", href: "/programs/python", color: "hover:border-blue-500 hover:text-blue-600" },
  { name: "AI Agents", count: "890 active", href: "/paths/ai-engineer", color: "hover:border-amber-500 hover:text-amber-600" },
  { name: "DSA", count: "4.1k active", href: "/dsa", color: "hover:border-emerald-500 hover:text-emerald-600" },
  { name: "System Design", count: "1.8k active", href: "/programs/system-design", color: "hover:border-rose-500 hover:text-rose-600" },
]

export function TrendingTicker() {
  return (
    <section className="border-y border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-[#0E121A] py-3.5">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D6EFD] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D6EFD]" />
          </span>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-gray-500 dark:text-gray-400">
            TRENDING RIGHT NOW
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {TRENDING_TOPICS.map((topic) => (
            <Link
              key={topic.name}
              href={topic.href}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white dark:bg-[#161C26] border border-gray-200 dark:border-gray-700/80 text-gray-800 dark:text-gray-200 shadow-2xs transition-all hover:scale-105 ${topic.color}`}
            >
              <span>[{topic.name}]</span>
              <span className="text-[10px] font-normal text-gray-400 dark:text-gray-500 hidden md:inline">
                • {topic.count}
              </span>
            </Link>
          ))}
        </div>

        <Link
          href="/discover"
          className="hidden lg:inline-flex items-center gap-1 text-xs font-bold text-[#1C49C2] dark:text-[#0D6EFD] hover:underline shrink-0"
        >
          <span>View All Signals</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </section>
  )
}
