"use client"

import React from "react"
import { Calendar, Clock, Radio, Users, Trophy, Code2, ArrowRight, ShieldCheck } from "lucide-react"
import { COMMUNITY_EVENTS, COMMUNITY_LOGISTICS } from "./data"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * COMMUNITY EVENTS & RECURRING RHYTHMS (PHASE 7)
 * ============================================================================
 * 
 * Lightweight, focused entirely on peer learning and engineering rigor.
 * Color palette: Obsidian, Pearl & Sapphire Blue (Zero green).
 */
export function CommunityEventsCard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E7E7E3] dark:border-[#232D3F]">
        <div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] tracking-[-0.01em]">
            Synchronized Community Calendar &amp; Live Rhythms
          </h3>
          <p className="text-[13.5px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
            Predictable weekly cadences: pair programming jams, architecture defenses, open office hours, and monthly hackathons.
          </p>
        </div>

        <span className="text-xs font-mono text-[#0073E6] dark:text-[#38BDF8] px-3 py-1 rounded-[6px] bg-[#0073E6]/10 border border-[#0073E6]/20 self-start sm:self-auto shrink-0 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
          Weekly Recurring Cadence
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {COMMUNITY_EVENTS.map((evt) => (
          <div
            key={evt.id}
            className="p-5 sm:p-6 rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] space-y-4 flex flex-col justify-between transition-all duration-200 hover:border-[#D8D8D3] dark:hover:border-[#334155] shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
          >
            <div className="space-y-3">
              {/* Event Badge & Frequency */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-[5px] bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] border border-[#0073E6]/20">
                  {evt.type}
                </span>

                <span className="text-[11px] font-mono text-[#8A8A8A]">
                  {evt.frequency}
                </span>
              </div>

              {/* Title */}
              <h4 className="font-sans font-bold text-[16px] sm:text-[17px] text-[#151515] dark:text-[#EDEDED] leading-snug">
                {evt.title}
              </h4>

              {/* Description */}
              <p className="text-[13px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
                {evt.description}
              </p>
            </div>

            {/* Time & Host Footer */}
            <div className="pt-3 border-t border-[#E7E7E3] dark:border-[#232D3F] space-y-2 text-xs font-mono text-[#8A8A8A]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#151515] dark:text-[#EDEDED] font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                  {evt.time}
                </span>
                <span>Host: {evt.hostInstructor}</span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#8A8A8A]">
                <span>{evt.format}</span>
                <span className="text-[#0073E6] dark:text-[#38BDF8] font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6] dark:bg-[#38BDF8]" />
                  {evt.accessLevel}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Community Channels Strip */}
      <div className="p-4 sm:p-5 rounded-[12px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
        <div className="space-y-1">
          <div className="font-semibold text-[#151515] dark:text-[#EDEDED] flex items-center gap-2">
            <span>Engineering Hub Channels:</span>
            <span className="text-[#0073E6] dark:text-[#38BDF8]">Discord Server</span>
          </div>
          <div className="flex flex-wrap gap-2 text-[#666666] dark:text-[#94A3B8]">
            {COMMUNITY_LOGISTICS.discordHubChannels.map((channel) => (
              <span key={channel} className="px-2 py-0.5 rounded-[4px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F]">
                {channel}
              </span>
            ))}
          </div>
        </div>

        <div className="text-[#8A8A8A] shrink-0">
          Base: {COMMUNITY_LOGISTICS.baseLocation} • {COMMUNITY_LOGISTICS.primaryTimezone}
        </div>
      </div>
    </div>
  )
}
