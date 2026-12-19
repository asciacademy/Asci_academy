"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Clock, Calendar, ArrowRight, Video, Radio, ChevronRight } from "lucide-react"
import { LiveStudioSession, LiveClassStatus } from "./types"
import { Badge } from "@/components/foundation/badge"
import { Avatar } from "@/components/foundation/avatar"
import { StatusIndicator } from "@/components/foundation/status-indicator"
import { Button } from "@/components/foundation/button"
import { cn } from "@/lib/utils"
import { LiveClassThumbnail, type LiveClassThumbnailId } from "@/components/landing/visuals/live-class-thumbnails"

export interface LiveClassScheduleCardProps {
  session: LiveStudioSession
  isActive?: boolean
  onSelect?: () => void
}

/**
 * ============================================================================
 * ASCI ACADEMY LIVE CLASS SCHEDULE CARD (TIMELINE ROW)
 * ============================================================================
 * 
 * Scannable chronological event in the academy schedule.
 * - Visual 16:9 topic thumbnail
 * - Clear date, time, duration, and level
 * - Instructor with tactile hover feedback
 * - Status beacon: LIVE NOW, STARTING SOON, TODAY, UPCOMING, COMPLETED
 * - Hover elevation & micro-motion
 */
export function LiveClassScheduleCard({
  session,
  isActive = false,
  onSelect,
}: LiveClassScheduleCardProps) {
  const isLive = session.status === "live"
  const isStartingSoon = session.status === "starting_soon"
  const isToday = session.status === "today"
  const isCompleted = session.status === "completed"

  const getThumbnailId = (topic: string): LiveClassThumbnailId => {
    const t = topic.toLowerCase()
    if (t.includes("ai")) return "ai-agents"
    if (t.includes("distributed")) return "distributed-systems"
    if (t.includes("system design")) return "system-design"
    if (t.includes("computer science") || t.includes("dsa") || t.includes("problem")) return "dsa-algorithms"
    return "web-dev"
  }

  const formatDateDisplay = (isoString: string) => {
    try {
      const date = new Date(isoString)
      const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"]
      const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
      const dayName = days[date.getUTCDay()]
      const monthName = months[date.getUTCMonth()]
      const dayNum = date.getUTCDate()
      return `${dayName}, ${monthName} ${dayNum}`
    } catch {
      return "TODAY"
    }
  }

  const formatTimeDisplay = (isoString: string) => {
    try {
      const date = new Date(isoString)
      const hours = String(date.getUTCHours()).padStart(2, "0")
      const minutes = String(date.getUTCMinutes()).padStart(2, "0")
      return `${hours}:${minutes} UTC`
    } catch {
      return "18:00 UTC"
    }
  }

  const statusBadge = () => {
    if (isLive) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/25 animate-pulse motion-reduce:animate-none">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD]" />
          LIVE NOW
        </span>
      )
    }
    if (isStartingSoon) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#F59E0B]/10 text-[#D97706] dark:text-[#F59E0B] border border-[#F59E0B]/25">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
          STARTING SOON
        </span>
      )
    }
    if (isToday) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-mono font-medium bg-[#F7F7F5] dark:bg-[#181818] text-[#151515] dark:text-[#EDEDED] border border-[#E7E7E3] dark:border-[#262626]">
          TODAY
        </span>
      )
    }
    if (isCompleted) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-mono text-[#8A8A8A] bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626]">
          RECORDED
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-mono text-[#8A8A8A] bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626]">
        UPCOMING
      </span>
    )
  }

  return (
    <Link
      href={session.meetingUrl || `/live-classes/${session.slug}`}
      onClick={onSelect}
      className={cn(
        "group block p-4 sm:p-5 rounded-[14px] bg-white dark:bg-[#111722] border transition-all duration-200 select-none",
        "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#151515] dark:focus-visible:ring-[#EDEDED]",
        "hover:-translate-y-[1px] hover:shadow-[0_2px_12px_rgba(0,0,0,0.04)]",
        "motion-reduce:hover:translate-y-0 motion-reduce:transition-none",
        isActive
          ? "border-[#F59E0B] ring-1 ring-[#F59E0B] bg-[#FFFBEB]/30 dark:bg-[#161D2B]"
          : "border-[#E7E7E3] dark:border-[#232D3F] hover:border-[#D8D8D3] dark:hover:border-[#334155]"
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Visual Topic Thumbnail (16:9) */}
        <div className="w-full sm:w-28 shrink-0 rounded-[8px] overflow-hidden">
          <LiveClassThumbnail id={getThumbnailId(session.topic)} isLive={isLive} />
        </div>

        {/* Center: Timing & Session Meta */}
        <div className="space-y-2 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {statusBadge()}

            <span suppressHydrationWarning className="font-semibold text-[#151515] dark:text-[#EDEDED]">
              {formatDateDisplay(session.startsAt)} • {formatTimeDisplay(session.startsAt)}
            </span>

            <span className="text-[#8A8A8A]">•</span>

            <span className="text-[#8A8A8A]">{session.durationMinutes}m</span>

            <span className="text-[#8A8A8A] hidden sm:inline">•</span>

            <span className="text-[#8A8A8A] hidden sm:inline">{session.topic}</span>
          </div>

          <h4 className="font-sans font-semibold text-[16px] sm:text-[17px] text-[#151515] dark:text-[#EDEDED] leading-snug group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors truncate">
            {session.title}
          </h4>

          <div className="flex items-center gap-2.5 pt-0.5">
            <Avatar
              initials={session.instructor.name.split(" ").map(n => n[0]).join("")}
              color="dark"
              size="xs"
              alt={session.instructor.name}
              className="group-hover:scale-105 transition-transform"
            />
            <span className="text-[12.5px] font-sans text-[#666666] dark:text-[#94A3B8]">
              {session.instructor.name}
            </span>
            <span className="text-[11px] font-mono text-[#8A8A8A] px-1.5 py-0.5 rounded-[4px] bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626]">
              {session.level}
            </span>
          </div>
        </div>

        {/* Right: Quick Action Button */}
        <div className="flex items-center gap-2 self-end sm:self-center shrink-0 pt-2 sm:pt-0">
          <span className="text-[13px] font-sans font-medium text-[#151515] dark:text-[#EDEDED] group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] flex items-center gap-1 transition-colors">
            <span>{isLive ? "Enter Studio" : "View Session"}</span>
            <ChevronRight className="w-4 h-4 text-[#8A8A8A] group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  )
}
