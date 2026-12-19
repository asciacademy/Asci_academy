"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Radio,
  Clock,
  Calendar,
  ArrowRight,
  Terminal,
  CheckCircle2,
  CalendarPlus,
  Play,
  Layers,
  ChevronRight,
} from "lucide-react"
import { LiveStudioSession } from "./types"
import { Badge } from "@/components/foundation/badge"
import { Button } from "@/components/foundation/button"
import { Avatar } from "@/components/foundation/avatar"
import { StatusIndicator } from "@/components/foundation/status-indicator"
import { cn } from "@/lib/utils"

import { LiveClassThumbnail, type LiveClassThumbnailId } from "@/components/landing/visuals/live-class-thumbnails"

export interface FeaturedLiveSessionProps {
  session: LiveStudioSession
  onSelect?: (session: LiveStudioSession) => void
}

/**
 * ============================================================================
 * ASCI ACADEMY FEATURED LIVE SESSION SPOTLIGHT
 * ============================================================================
 * 
 * Prominent spotlight studio console showing:
 * - 16:9 custom visual thumbnail (browser/agent/system/algorithm)
 * - What is happening right now or next
 * - Live instructor credentials & audio/terminal status
 * - Interactive agenda bullets & code preview
 * - Direct primary CTA into the live studio room
 */
export function FeaturedLiveSession({ session }: FeaturedLiveSessionProps) {
  const isLive = session.status === "live"
  const isStartingSoon = session.status === "starting_soon"

  const getThumbnailId = (topic: string): LiveClassThumbnailId => {
    const t = topic.toLowerCase()
    if (t.includes("ai")) return "ai-agents"
    if (t.includes("distributed")) return "distributed-systems"
    if (t.includes("system design")) return "system-design"
    if (t.includes("computer science") || t.includes("dsa") || t.includes("problem")) return "dsa-algorithms"
    return "web-dev"
  }

  const formatSessionTime = (isoString: string) => {
    try {
      const date = new Date(isoString)
      const hours = String(date.getUTCHours()).padStart(2, "0")
      const minutes = String(date.getUTCMinutes()).padStart(2, "0")
      return `${hours}:${minutes} UTC`
    } catch {
      return "18:00 UTC"
    }
  }

  return (
    <div className="relative rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-200 hover:border-[#D8D8D3] dark:hover:border-[#334155]">
      {/* 1. Spotlight Live Beacon Banner */}
      <div className="flex items-center justify-between px-5 py-3 bg-[#F7F7F5] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F] text-xs font-mono">
        <div className="flex items-center gap-2.5">
          <StatusIndicator
            status={isLive ? "live" : "idle"}
            label={isLive ? "LIVE BROADCAST NOW" : "FEATURED STUDIO SESSION"}
            size="sm"
          />
        </div>

        <div className="flex items-center gap-2 text-[#8A8A8A]">
          <Clock className="w-3.5 h-3.5" />
          <span>{session.durationMinutes} min session</span>
        </div>
      </div>

      <div className="p-6 sm:p-7 space-y-6">
        {/* 1.5 Prominent 16:9 Live Class Visual Thumbnail */}
        <div className="w-full">
          <LiveClassThumbnail id={getThumbnailId(session.topic)} isLive={isLive} />
        </div>

        {/* 2. Topic, Level & Title */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{session.topic}</Badge>
            <Badge variant="neutral">{session.sessionType}</Badge>
            <span className="text-[11px] font-mono text-[#8A8A8A] px-2 py-0.5 rounded-[6px] bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626]">
              {session.level}
            </span>
          </div>

          <h3 className="font-sans font-bold text-[22px] sm:text-[26px] text-[#151515] dark:text-[#EDEDED] leading-tight tracking-[-0.02em]">
            {session.title}
          </h3>

          <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#666666] dark:text-[#94A3B8] max-w-2xl font-sans">
            {session.description}
          </p>
        </div>

        {/* 3. Instructor Profile Box */}
        <div className="p-3.5 rounded-[12px] bg-[#FFFFFF] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar
              initials={session.instructor.name.split(" ").map(n => n[0]).join("")}
              color="dark"
              size="md"
              status={isLive ? "live" : "online"}
              alt={session.instructor.name}
            />
            <div>
              <div className="text-[14px] font-sans font-semibold text-[#151515] dark:text-[#EDEDED]">
                {session.instructor.name}
              </div>
              <div className="text-[11.5px] font-sans text-[#666666] dark:text-[#94A3B8]">
                {session.instructor.role} • {session.instructor.company}
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#0D6EFD] bg-[#0D6EFD]/10 px-2.5 py-1 rounded-[7px] self-start sm:self-auto">
            <Radio className="w-3 h-3 animate-pulse" />
            <span>Screen &amp; Code Sync Active</span>
          </div>
        </div>

        {/* 4. Agenda Items */}
        {session.agenda && session.agenda.length > 0 && (
          <div className="space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#8A8A8A] font-semibold">
              Session Practical Milestones:
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12.5px] text-[#151515] dark:text-[#EDEDED] font-sans">
              {session.agenda.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0D6EFD] shrink-0 mt-0.5" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 5. Code Preview (if available) */}
        {session.codePreview && (
          <div className="rounded-[10px] bg-[#111111] border border-[#262626] p-3 text-[#EDEDED] font-mono text-[11.5px] leading-relaxed overflow-x-auto">
            <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-[#262626] text-[10.5px] text-[#8A8A8A]">
              <div className="flex items-center gap-1.5">
                <Terminal className="w-3 h-3 text-[#F59E0B]" />
                <span>{session.codePreview.filename}</span>
              </div>
              <span className="uppercase">{session.codePreview.language}</span>
            </div>
            <pre>
              <code>{session.codePreview.code}</code>
            </pre>
          </div>
        )}

        {/* 6. Primary Action Bar */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-[#E7E7E3] dark:border-[#232D3F]">
          <div className="text-[12.5px] font-mono text-[#666666] dark:text-[#94A3B8]">
            <span suppressHydrationWarning className="font-semibold text-[#151515] dark:text-[#EDEDED]">
              {formatSessionTime(session.startsAt)}
            </span>{" "}
            • Cohort Audio &amp; Terminal Enabled
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="md"
              href={session.meetingUrl || "/live-classes"}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              {isLive ? "Join Live Studio Session" : "Reserve Studio Seat"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
