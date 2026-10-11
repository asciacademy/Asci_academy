"use client"

import React, { useRef } from "react"
import { CountUpNumber } from "./motion-primitives"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, gsap } from "@/lib/gsap-motion"

/**
 * ============================================================================
 * ASCI STATS BAND (Nunito Playplay Tactile Metrics)
 * ============================================================================
 * Clean metrics strip:
 * Active Learners, Specialized Courses, Production Projects, Curriculum Hours, Verified Opportunities.
 */
export function StatsBand() {
  const containerRef = useRef<HTMLDivElement>(null)

  const stats = [
    { target: 50000, suffix: "+", label: "Active Learners", sub: "Worldwide community", emoji: "⚡" },
    { target: 47, suffix: "+", label: "Specialized Courses", sub: "AI, Systems & Web", emoji: "📚" },
    { target: 120, suffix: "+", label: "Production Projects", sub: "Deployable systems", emoji: "🛠️" },
    { target: 200, suffix: "+", label: "Curriculum Hours", sub: "Zero fluff lessons", emoji: "⏱️" },
    { target: 350, suffix: "+", label: "Verified Opportunities", sub: "Jobs & hackathons", emoji: "🎯" },
  ]

  // GSAP ScrollTrigger staggered reveal
  useGsapEffect(() => {
    if (!containerRef.current) return
    const items = containerRef.current.querySelectorAll(".stat-item")
    if (items.length > 0) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 25, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      )
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full py-14 sm:py-18 bg-[#FAFAF8] dark:bg-[#0B0E14] border-b border-[#E6E6E3] dark:border-[#232D3F] overflow-hidden transition-colors"
    >
      <SparkleStar color="#0073E6" size={18} className="top-6 left-[4%] hidden lg:block opacity-60" />
      <SparkleStar color="#F05A00" size={16} className="bottom-6 right-[4%] hidden lg:block opacity-60" />

      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="stat-item bg-white dark:bg-[#111722] rounded-2xl p-5 border border-[#E6E6E3] dark:border-[#232D3F] shadow-xs hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg">{item.emoji}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#0073E6]" />
              </div>

              <div>
                <div className="font-ui font-extrabold text-2xl sm:text-3xl lg:text-[36px] text-[#171717] dark:text-white tracking-tight leading-none mb-1.5">
                  <CountUpNumber target={item.target} suffix={item.suffix} />
                </div>
                <div className="font-ui font-bold text-xs sm:text-sm text-[#0073E6] mb-0.5">
                  {item.label}
                </div>
                <div className="font-ui text-[11px] text-[#667085] dark:text-[#94A3B8] truncate">
                  {item.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
