"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

const CATEGORIES = [
  {
    id: "frontend",
    title: "UI & Full-Stack",
    bg: "bg-[#FF8AA8]",
    href: "/paths/full-stack-developer",
    icon: (
      <svg className="w-8 h-8 text-white drop-shadow" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="7" fill="#FFE58F" r="2.5" stroke="none" />
      </svg>
    ),
  },
  {
    id: "dsa",
    title: "DSA & Systems",
    bg: "bg-[#A8B2FE]",
    href: "/dsa",
    icon: (
      <svg className="w-8 h-8 text-white drop-shadow" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect height="18" rx="3" strokeLinecap="round" width="18" x="3" y="3" />
        <line strokeLinecap="round" x1="7" x2="13" y1="8" y2="8" />
        <line strokeLinecap="round" x1="7" x2="17" y1="12" y2="12" />
        <path d="M17 7l3 3-5 5H12v-3l5-5z" fill="#FF85A1" stroke="none" />
      </svg>
    ),
  },
  {
    id: "ai",
    title: "AI & Agents",
    bg: "bg-[#77DFF2]",
    href: "/paths/ai-engineer",
    icon: (
      <svg className="w-8 h-8 text-white drop-shadow" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect height="14" rx="2" strokeDasharray="3 3" width="14" x="5" y="4" />
        <circle cx="5" cy="4" fill="#FFE58F" r="2.5" />
        <circle cx="19" cy="4" fill="#FFE58F" r="2.5" />
        <circle cx="12" cy="18" fill="#FFA500" r="4" />
      </svg>
    ),
  },
  {
    id: "cloud",
    title: "Cloud & Scale",
    bg: "bg-[#FFAA6B]",
    href: "/courses",
    icon: (
      <svg className="w-8 h-8 text-white drop-shadow" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect height="14" rx="2" width="18" x="3" y="5" />
        <path d="M7 15c2-3 4-1 6-4s4-1 4-1" stroke="#FF5376" strokeWidth="2" />
        <line strokeWidth="2.5" x1="16" x2="20" y1="3" y2="7" />
      </svg>
    ),
  },
]

export function ClayCategoryCarousel() {
  const [activeCategory, setActiveCategory] = useState<string>("frontend")

  return (
    <section className="py-6 px-1" data-purpose="category-pills">
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        {/* Carousel Nav Left Arrow */}
        <button
          aria-label="Previous Category"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#8E7DA7]/40 hover:bg-[#8E7DA7]/70 flex items-center justify-center text-white transition-colors flex-shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* 4 Pastel Squircle Category Badges with Clay Frosted Pods */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-5 w-full max-w-xl mx-auto">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              onClick={() => setActiveCategory(cat.id)}
              className={`aspect-square ${cat.bg} rounded-2xl sm:rounded-[26px] p-3 flex flex-col items-center justify-center shadow-sm relative group cursor-pointer hover:scale-105 transition-transform duration-200 select-none ${
                activeCategory === cat.id ? "ring-2 ring-offset-2 ring-gray-900/40" : ""
              }`}
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/30 backdrop-blur-xs rounded-xl flex items-center justify-center p-2 shadow-inner">
                {cat.icon}
              </div>
              <span className="hidden sm:inline-block text-[10px] font-bold text-white drop-shadow-sm mt-1 truncate max-w-full">
                {cat.title}
              </span>
            </Link>
          ))}
        </div>

        {/* Carousel Nav Right Arrow */}
        <button
          aria-label="Next Category"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#8E7DA7]/40 hover:bg-[#8E7DA7]/70 flex items-center justify-center text-white transition-colors flex-shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  )
}
