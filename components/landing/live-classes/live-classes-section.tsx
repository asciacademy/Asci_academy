"use client"

import React, { useState, useMemo, useRef, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion"
import type { Variants } from "framer-motion"
import {
  Calendar,
  Clock,
  Radio,
  ArrowRight,
  Filter,
  CheckCircle2,
  CalendarCheck,
  Sparkles,
} from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"
import { Button } from "@/components/foundation/button"
import { Badge } from "@/components/foundation/badge"
import { StatusIndicator } from "@/components/foundation/status-indicator"
import { LiveStudioSession } from "./types"
import { LIVE_STUDIO_SESSIONS } from "./data"
import { FeaturedLiveSession } from "./featured-live-session"
import { LiveClassScheduleCard } from "./live-class-schedule-card"
import { LiveClassesSkeleton } from "./live-classes-skeleton"
import { LiveClassesEmpty } from "./live-classes-empty"
import { cn } from "@/lib/utils"

export interface LiveClassesSectionProps {
  initialSessions?: LiveStudioSession[]
  isLoading?: boolean
  isError?: boolean
}

const TOPIC_FILTERS = [
  "All Sessions",
  "Live & Today",
  "Distributed Systems",
  "AI Engineering",
  "System Design",
  "Computer Science",
] as const

/**
 * ============================================================================
 * ASCI ACADEMY LIVE CLASSES SECTION (LEVEL 3 SCROLL STORYTELLING)
 * ============================================================================
 * 
 * Scroll Storytelling Progression:
 * heading → timeline → class 1 → class 2 → class 3
 * - Timeline progressively draws as the user scrolls
 * - Active class visually activates with glowing ring and studio console sync
 * - Accessible: Respects prefers-reduced-motion
 * - Mobile: Unpinned, smooth native scrolling
 */
export function LiveClassesSection({
  initialSessions = LIVE_STUDIO_SESSIONS,
  isLoading = false,
  isError = false,
}: LiveClassesSectionProps) {
  const [sessions, setSessions] = useState<LiveStudioSession[]>(initialSessions)
  const [activeFilter, setActiveFilter] = useState<string>("All Sessions")
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    initialSessions[0]?.id || "live-sys-101"
  )

  const timelineRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  // Scroll storytelling progress for timeline drawing
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 50%"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  })

  // Filtered session list
  const filteredSessions = useMemo(() => {
    if (activeFilter === "Live & Today") {
      return sessions.filter(
        (s) => s.status === "live" || s.status === "starting_soon" || s.status === "today"
      )
    }
    if (activeFilter === "All Sessions") {
      return sessions
    }
    return sessions.filter((s) => s.topic === activeFilter)
  }, [sessions, activeFilter])

  // Current featured session
  const featuredSession = useMemo(() => {
    return (
      sessions.find((s) => s.id === selectedSessionId) ||
      sessions.find((s) => s.status === "live") ||
      filteredSessions[0] ||
      sessions[0]
    )
  }, [sessions, selectedSessionId, filteredSessions])

  // Automatically activate classes as user scrolls down the timeline (desktop only)
  useEffect(() => {
    if (prefersReduced || (typeof window !== "undefined" && window.innerWidth < 768)) return

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Divide timeline progress into steps for the first 3 sessions
      if (filteredSessions.length >= 3) {
        let targetId: string | undefined
        if (latest > 0.65) {
          targetId = filteredSessions[2]?.id || filteredSessions[0]?.id
        } else if (latest > 0.3) {
          targetId = filteredSessions[1]?.id || filteredSessions[0]?.id
        } else if (latest > 0.05) {
          targetId = filteredSessions[0]?.id
        }
        if (targetId) {
          setSelectedSessionId((current) => (current !== targetId ? targetId! : current))
        }
      }
    })

    return () => unsubscribe()
  }, [scrollYProgress, filteredSessions, prefersReduced])

  // Level 2 Section entrance animations
  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
    },
  }

  return (
    <section
      id="live-classes"
      aria-label="Live Classes"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F]"
    >
      <Container size="standard">
        {/* 1. Standard Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={sectionVariants}
        >
          <motion.div variants={childVariants}>
            <SectionHeader
              eyebrow="Interactive Cohort Studios • Learn with people, not just playlists."
              title="Live classes. Real learning."
              description="Learn directly with instructors, ask questions and build together in synchronized code environments."
              align="split"
              action={{
                label: "Explore Studio Schedule",
                href: "/live-classes",
              }}
            />
          </motion.div>

          {/* 2. Interactive Topic Filter Bar */}
          <motion.div
            variants={childVariants}
            className="flex items-center gap-1.5 overflow-x-auto pb-4 pt-1 mb-8 sm:mb-10 no-scrollbar select-none"
            role="tablist"
            aria-label="Filter Live Sessions"
          >
            {TOPIC_FILTERS.map((filter) => {
              const isActive = activeFilter === filter
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-[8px] text-[13px] font-sans font-medium whitespace-nowrap transition-all duration-150 cursor-pointer shrink-0 border",
                    "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD]",
                    isActive
                      ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] border-[#151515] dark:border-[#EDEDED] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                      : "bg-[#F7F7F5] dark:bg-[#111722] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border-[#E7E7E3] dark:border-[#232D3F]"
                  )}
                >
                  {filter}
                </button>
              )
            })}
          </motion.div>

          {/* 3. Main Master-Detail Schedule Workspace with Scroll Storytelling */}
          {isLoading ? (
            <LiveClassesSkeleton />
          ) : isError ? (
            <LiveClassesEmpty isError onReset={() => setActiveFilter("All Sessions")} />
          ) : filteredSessions.length === 0 ? (
            <LiveClassesEmpty onReset={() => setActiveFilter("All Sessions")} />
          ) : (
            <div ref={timelineRef} className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column (5 cols on Desktop): Sticky Schedule Timeline Rail */}
              <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
                <div className="flex items-center justify-between px-1 text-xs font-mono text-[#8A8A8A]">
                  <span className="uppercase tracking-[0.06em] font-semibold text-[#151515] dark:text-[#EDEDED]">
                    Upcoming Timeline
                  </span>
                  <span>{filteredSessions.length} Sessions Scheduled</span>
                </div>

                {/* Timeline Line & Cards Container */}
                <div className="relative pl-4 sm:pl-5 space-y-3.5">
                  {/* Vertical Timeline Static Guide Hairline */}
                  <div
                    className="absolute left-1.5 top-3 bottom-3 w-[1px] bg-[#E7E7E3] dark:bg-[#232D3F]"
                    aria-hidden="true"
                  />

                  {/* Vertical Timeline Progressively Drawing Line */}
                  <motion.div
                    style={{
                      scaleY: prefersReduced ? 1 : smoothProgress,
                      originY: 0,
                    }}
                    className="absolute left-1.5 top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#0D6EFD] via-[#1C49C2] to-[#F59E0B] z-10 rounded-full"
                    aria-hidden="true"
                  />

                  {filteredSessions.map((session, index) => {
                    const isSelected = session.id === featuredSession?.id
                    return (
                      <div key={session.id} className="relative">
                        {/* Timeline Node Dot (Progressively activates) */}
                        <div
                          className={cn(
                            "absolute -left-[14px] sm:-left-[18px] top-5 w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 bg-white dark:bg-[#0B0E14] z-20",
                            isSelected
                              ? "border-[#F59E0B] ring-2 ring-[#F59E0B]/40 scale-125 shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                              : session.status === "live"
                              ? "border-[#0D6EFD] ring-2 ring-[#0D6EFD]/30 animate-pulse"
                              : "border-[#8A8A8A] group-hover:border-[#151515]"
                          )}
                          aria-hidden="true"
                        />

                        {/* Schedule Item Card */}
                        <LiveClassScheduleCard
                          session={session}
                          isActive={isSelected}
                          onSelect={() => setSelectedSessionId(session.id)}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Right Column (7 cols on Desktop): Spotlight Live Studio Console */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between px-1 text-xs font-mono text-[#8A8A8A]">
                  <span className="uppercase tracking-[0.06em] font-semibold text-[#151515] dark:text-[#EDEDED]">
                    Studio Focus
                  </span>
                  <span className="hidden sm:inline">Interactive Syllabus Preview</span>
                </div>

                {featuredSession && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={featuredSession.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <FeaturedLiveSession session={featuredSession} />
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  )
}
