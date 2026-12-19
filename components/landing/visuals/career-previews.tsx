"use client"

import React from "react"
import {
  FileText,
  Terminal,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  Sparkles,
} from "lucide-react"

export type CareerPreviewId =
  | "resume"
  | "interview"
  | "portfolio"
  | "opportunities"

interface CareerPreviewProps {
  id: CareerPreviewId
  className?: string
}

/**
 * High-Density Career UI Previews
 * Visual demonstration of real career preparation: Resume, Interview UI, Portfolio, Opportunity Match.
 * Palette: Obsidian (#0B0E14), Pearl (#FFFFFF), Action Sapphire Blue (#0D6EFD), Soft Gold (#F59E0B). Zero Green.
 */
export function CareerPreview({ id, className = "" }: CareerPreviewProps) {
  switch (id) {
    case "resume":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-1.5 text-[10px] font-mono">
            <span className="text-[#EDEDED] font-semibold flex items-center gap-1.5">
              <FileText className="w-3 h-3 text-[#38BDF8]" /> ATS Resume Engine
            </span>
            <span className="text-[#F59E0B] font-bold">94/100 ATS Score</span>
          </div>

          <div className="my-auto py-1 space-y-1.5 font-mono">
            <div className="bg-[#141C2B] p-2 rounded-[6px] border border-[#1E293B] space-y-1">
              <div className="text-[9px] text-[#EDEDED] font-semibold">Quantified Technical Bullets:</div>
              <div className="text-[8px] text-[#38BDF8] flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                <span>Reduced p99 WebSocket latency from 45ms to 4.8ms</span>
              </div>
              <div className="text-[8px] text-[#38BDF8] flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                <span>Implemented distributed token bucket in Go</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>Automated Keyword Check</span>
            <span className="text-[#EDEDED]">ATS Formatted</span>
          </div>
        </div>
      )

    case "interview":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-1.5 text-[10px] font-mono">
            <span className="text-[#EDEDED] font-semibold flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-[#0D6EFD]" /> Technical Interview Simulator
            </span>
            <span className="text-[#38BDF8] flex items-center gap-1">
              <Clock className="w-2.5 h-2.5" /> 42:15 Left
            </span>
          </div>

          <div className="my-auto py-1 space-y-1 font-mono">
            <div className="bg-[#141C2B] p-1.5 rounded-[6px] border border-[#1E293B] flex items-center justify-between text-[8.5px]">
              <span className="text-[#EDEDED]">Problem: Sharded LRU Cache</span>
              <span className="text-[#F59E0B]">Level 2 Hard</span>
            </div>
            <div className="bg-[#0B0E14] p-1.5 rounded-[6px] border border-[#1E293B] text-[8px] text-[#94A3B8]">
              Test Suite: 12 / 12 test cases passing · Time Complexity O(1)
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>Algorithm + System Design</span>
            <span className="text-[#0D6EFD] font-semibold">Live Mock Ready</span>
          </div>
        </div>
      )

    case "portfolio":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-1.5 text-[10px] font-mono">
            <span className="text-[#EDEDED] font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-[#38BDF8]" /> Verified Proof-of-Work
            </span>
            <span className="text-[#F59E0B]">Staff Verified</span>
          </div>

          <div className="my-auto py-1 grid grid-cols-2 gap-1.5 font-mono">
            <div className="bg-[#141C2B] p-1.5 rounded-[6px] border border-[#1E293B]">
              <div className="text-[7.5px] text-[#64748B]">Production PRs</div>
              <div className="text-[11px] font-bold text-[#EDEDED]">24 Merged</div>
            </div>
            <div className="bg-[#141C2B] p-1.5 rounded-[6px] border border-[#1E293B]">
              <div className="text-[7.5px] text-[#64748B]">Chaos Tests</div>
              <div className="text-[11px] font-bold text-[#38BDF8]">100% Pass</div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>Public GitHub Repositories</span>
            <span className="text-[#EDEDED]">Portfolio Deploy</span>
          </div>
        </div>
      )

    case "opportunities":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-1.5 text-[10px] font-mono">
            <span className="text-[#EDEDED] font-semibold flex items-center gap-1.5">
              <Briefcase className="w-3 h-3 text-[#0D6EFD]" /> Merit Opportunity Board
            </span>
            <span className="text-[#38BDF8]">Direct Referrals</span>
          </div>

          <div className="my-auto py-1 space-y-1 font-mono">
            <div className="bg-[#141C2B] p-1.5 rounded-[6px] border border-[#1E293B] flex items-center justify-between text-[8px]">
              <div>
                <div className="text-[#EDEDED] font-semibold">Distributed Systems Intern</div>
                <div className="text-[#64748B]">Go · Docker · WebSocket</div>
              </div>
              <span className="bg-[#0D6EFD]/20 text-[#38BDF8] px-1.5 py-0.5 rounded-[3px]">
                Skill Matched
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>Based on Verified Capstones</span>
            <span className="text-[#F59E0B]">Interview Fast-Track</span>
          </div>
        </div>
      )

    default:
      return null
  }
}
