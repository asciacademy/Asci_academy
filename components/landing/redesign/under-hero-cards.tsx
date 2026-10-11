"use client"

import React, { useRef, useState, useEffect, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { motion } from "framer-motion"
import { LandingContainer } from "./shared"
import { cn } from "@/lib/utils"

export interface UnderHeroCardItem {
  id: string
  title: string
  label: string
  badge?: string
  subtitle: string
  href: string
  image: string
  hasSparkle?: boolean
  description: string
}

export const UNDER_HERO_CARDS: UnderHeroCardItem[] = [
  {
    id: "courses",
    title: "Courses",
    label: "Courses",
    badge: "47 Tracks",
    subtitle: "AI, Web & Systems",
    href: "/courses",
    image: "/images/icons3d/courses_3d.png",
    hasSparkle: false,
    description: "Industry-aligned structured curriculums with hands-on projects, code reviews, and milestones.",
  },
  {
    id: "dsa",
    title: "DSA",
    label: "DSA",
    badge: "470+ Labs",
    subtitle: "Arena & Labs",
    href: "/dsa",
    image: "/images/icons3d/dsa_3d.png",
    hasSparkle: false,
    description: "Interactive data structures & algorithm visualization labs with memory profiling.",
  },
  {
    id: "hackathons",
    title: "Hackathons",
    label: "Hackathons",
    badge: "₹25L Grants",
    subtitle: "48h Sprints",
    href: "/competitions",
    image: "/images/icons3d/hackathons_3d.png",
    hasSparkle: true,
    description: "Build flagship autonomous systems, web3 protocols, and agentic workflows in 48-hour sprints.",
  },
  {
    id: "jobs",
    title: "Jobs",
    label: "Jobs",
    badge: "4.2K+ Roles",
    subtitle: "Direct Referrals",
    href: "/career",
    image: "/images/icons3d/jobs_3d.png",
    hasSparkle: false,
    description: "Full-time software engineering roles with verified salary benchmarks and fast-track referrals.",
  },
  {
    id: "internships",
    title: "Internships",
    label: "Internships",
    badge: "1,400+ Open",
    subtitle: "Verified Roles",
    href: "/career",
    image: "/images/icons3d/internships_3d.png",
    hasSparkle: true,
    description: "Verified pre-placement internships with top product companies and engineering teams.",
  },
  {
    id: "certificates",
    title: "Certificates",
    label: "Certificates",
    badge: "SHA-256",
    subtitle: "Cryptographically Verified",
    href: "/certificates",
    image: "/images/icons3d/certificates_3d.png",
    hasSparkle: false,
    description: "Cryptographically verified proof-of-competence credentials shareable on LinkedIn and portfolios.",
  },
  {
    id: "live-classes",
    title: "Live Classes",
    label: "Live Classes",
    badge: "Daily Live",
    subtitle: "Interactive Tech",
    href: "/courses",
    image: "/images/icons3d/live_classes_3d.png",
    hasSparkle: false,
    description: "Real-time interactive code-along sessions with senior engineers and architects.",
  },
  {
    id: "mentorship",
    title: "Mentorship",
    label: "Mentorship",
    badge: "1:1 Guidance",
    subtitle: "Staff & Lead Eng",
    href: "/career",
    image: "/images/icons3d/mentorship_3d.png",
    hasSparkle: false,
    description: "Direct 1-on-1 career navigation, resume audits, and mock technical interview rounds.",
  },
  {
    id: "challenges",
    title: "Challenges",
    label: "Challenges",
    badge: "+150 XP",
    subtitle: "Daily Quests",
    href: "/practice",
    image: "/images/icons3d/challenges_3d.png",
    hasSparkle: true,
    description: "Daily competitive problem streaks, speed debugging contests, and global leaderboard points.",
  },
]

export function UnderHeroDiscoveryCards() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const isPointerDown = useRef(false)
  const startX = useRef(0)
  const startScrollLeft = useRef(0)
  const hasDragged = useRef(false)

  const [isDragging, setIsDragging] = useState(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollBounds = useCallback(() => {
    const el = scrollContainerRef.current
    if (el) {
      setCanScrollLeft(el.scrollLeft > 10)
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
    }
  }, [])

  useEffect(() => {
    updateScrollBounds()
    const el = scrollContainerRef.current
    if (el) {
      el.addEventListener("scroll", updateScrollBounds, { passive: true })
      window.addEventListener("resize", updateScrollBounds)
      return () => {
        el.removeEventListener("scroll", updateScrollBounds)
        window.removeEventListener("resize", updateScrollBounds)
      }
    }
  }, [updateScrollBounds])

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      })
    }
  }

  // Mouse Drag-To-Scroll event handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return
    isPointerDown.current = true
    startX.current = e.pageX - scrollContainerRef.current.offsetLeft
    startScrollLeft.current = scrollContainerRef.current.scrollLeft
    hasDragged.current = false
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPointerDown.current || !scrollContainerRef.current) return
    const currentX = e.pageX - scrollContainerRef.current.offsetLeft
    const delta = currentX - startX.current
    if (Math.abs(delta) > 5) {
      if (!isDragging) setIsDragging(true)
      hasDragged.current = true
    }
    scrollContainerRef.current.scrollLeft = startScrollLeft.current - delta * 1.3
  }

  const handleMouseUpOrLeave = () => {
    isPointerDown.current = false
    setIsDragging(false)
    setTimeout(() => {
      hasDragged.current = false
    }, 60)
  }

  // Smooth mouse wheel navigation (horizontal trackpad & vertical mouse wheel conversion)
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && Math.abs(e.deltaY) > 8) {
      scrollContainerRef.current.scrollLeft += e.deltaY * 0.8
    }
  }

  return (
    <section className="relative w-full py-3 sm:py-4 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        {/* Squircle Cards Row: Draggable, Moveable, Zero-Scrollbar */}
        <div className="relative group/carousel">
          {/* Floating Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => handleScroll("left")}
              aria-label="Previous pathways"
              className="absolute -left-2.5 sm:-left-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#0E131F]/95 hover:bg-white dark:hover:bg-white/20 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all shadow-md hover:scale-105 active:scale-95 backdrop-blur-md opacity-0 group-hover/carousel:opacity-100 sm:opacity-90"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {/* Floating Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => handleScroll("right")}
              aria-label="Next pathways"
              className="absolute -right-2.5 sm:-right-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#0E131F]/95 hover:bg-white dark:hover:bg-white/20 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all shadow-md hover:scale-105 active:scale-95 backdrop-blur-md opacity-0 group-hover/carousel:opacity-100 sm:opacity-90"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
          {/* Subtle edge fades to indicate scrollability without scrollbars */}
          {canScrollLeft && (
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white dark:from-[#0B0E14] to-transparent pointer-events-none z-10" />
          )}
          {canScrollRight && (
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white dark:from-[#0B0E14] to-transparent pointer-events-none z-10" />
          )}

          <div
            ref={scrollContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            onWheel={handleWheel}
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
            className={cn(
              "flex items-stretch gap-3.5 sm:gap-4.5 overflow-x-auto pb-4 pt-1 px-1",
              "no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
              "cursor-grab active:cursor-grabbing",
              isDragging ? "select-none cursor-grabbing" : "cursor-grab"
            )}
          >
            {UNDER_HERO_CARDS.map((card, idx) => {
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                  className="flex-1 min-w-[130px] sm:min-w-[142px] max-w-[158px] shrink-0"
                >
                  <Link
                    href={card.href}
                    draggable={false}
                    onClick={(e) => {
                      if (hasDragged.current) {
                        e.preventDefault()
                      }
                    }}
                    className="group relative flex flex-col items-center justify-between h-[176px] sm:h-[190px] p-3 sm:p-3.5 rounded-[24px] bg-gradient-to-b from-[#F2F7FF] via-[#EAF3FE] to-[#DDEAFE] dark:from-[#131B2C] dark:via-[#111827] dark:to-[#0D1422] border border-[#DCE8FC] dark:border-white/10 hover:border-[#B8D4FC] dark:hover:border-blue-500/30 transition-all duration-300 shadow-[0_4px_16px_rgba(28,73,194,0.05)] hover:shadow-[0_12px_28px_rgba(28,73,194,0.14)] hover:-translate-y-1.5 overflow-hidden"
                  >
                    {/* Subtle Top Specular Reflection */}
                    <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/70 dark:from-white/5 to-transparent rounded-t-[24px] pointer-events-none" />

                    {/* Sparkle Badge if featured */}
                    {card.hasSparkle && (
                      <span className="absolute top-2.5 left-2.5 z-10 flex items-center justify-center text-blue-500 dark:text-blue-400">
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                      </span>
                    )}

                    {/* Card Title & Subtitle */}
                    <div className="relative z-10 w-full text-center pt-0.5 px-0.5">
                      <h4 className="font-bold text-[13px] sm:text-[14px] text-slate-800 dark:text-slate-100 group-hover:text-[#1C49C2] dark:group-hover:text-blue-400 transition-colors leading-tight tracking-tight">
                        {card.title}
                      </h4>
                      {card.subtitle && (
                        <p className="text-[10px] sm:text-[10.5px] text-slate-500 dark:text-slate-400 font-medium truncate mt-0.5 leading-none">
                          {card.subtitle}
                        </p>
                      )}
                    </div>

                    {/* 3D Glossy Icon Centerpiece */}
                    <div className="relative z-10 w-full flex-1 flex items-center justify-center my-1 pointer-events-none">
                      <Image
                        src={card.image}
                        alt={`${card.label} 3D Illustration`}
                        width={160}
                        height={160}
                        draggable={false}
                        className="w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow-md group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform duration-300"
                        priority={idx < 4}
                      />
                    </div>

                    {/* Bottom Pill Badge */}
                    <div className="relative z-10 w-full flex items-center justify-center min-h-[20px]">
                      {card.badge && (
                        <span className="text-[10px] font-semibold tracking-tight text-blue-700 dark:text-blue-300 bg-white/80 dark:bg-white/10 px-2 py-0.5 rounded-full border border-blue-200/60 dark:border-white/10 shadow-2xs group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-600 transition-all duration-200">
                          {card.badge}
                        </span>
                      )}
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}
