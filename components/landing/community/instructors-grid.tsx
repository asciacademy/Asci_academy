"use client"

import React from "react"
import Link from "next/link"
import { Github, ExternalLink, ShieldCheck, Code2, Clock, CheckCircle2 } from "lucide-react"
import { INSTRUCTORS } from "./data"
import { Avatar } from "@/components/foundation/avatar"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * REAL INSTRUCTOR PROFILES (PHASE 7)
 * ============================================================================
 * 
 * Editorial grid of verified faculty with actual engineering credentials.
 * Zero fabricated claims, zero fake ratings, zero fake corporate logos.
 * Color palette: Obsidian, Pearl & Sapphire Blue (Zero green).
 */
export function InstructorsGrid() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E7E7E3] dark:border-[#232D3F]">
        <div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] tracking-[-0.01em]">
            Learn Directly from Active Systems Engineers
          </h3>
          <p className="text-[13.5px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
            Faculty who design, test, and maintain production architectures daily—not theoretical lecturers.
          </p>
        </div>

        <span className="text-xs font-mono text-[#0D6EFD] dark:text-[#38BDF8] px-3 py-1 rounded-[6px] bg-[#0D6EFD]/10 border border-[#0D6EFD]/20 self-start sm:self-auto shrink-0 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
          Verified Active Engineering Faculty
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INSTRUCTORS.map((inst) => (
          <div
            key={inst.id}
            className="p-6 sm:p-7 rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] space-y-5 transition-all duration-200 hover:border-[#D8D8D3] dark:hover:border-[#334155] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Header: Avatar, Name & Domain */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <Avatar
                    initials={inst.avatarInitials}
                    color="dark"
                    size="lg"
                    status="online"
                    alt={inst.name}
                  />
                  <div>
                    <h4 className="font-sans font-bold text-[17px] sm:text-[18px] text-[#151515] dark:text-[#EDEDED] leading-tight flex items-center gap-1.5">
                      <span>{inst.name}</span>
                      <CheckCircle2 className="w-4 h-4 text-[#0D6EFD] dark:text-[#38BDF8]" />
                    </h4>
                    <div className="text-[12.5px] font-sans text-[#666666] dark:text-[#94A3B8] mt-0.5">
                      {inst.role}
                    </div>
                  </div>
                </div>

                <span className="text-[11px] font-mono text-[#0D6EFD] dark:text-[#38BDF8] bg-[#0D6EFD]/10 px-2.5 py-1 rounded-[6px] border border-[#0D6EFD]/20 shrink-0">
                  {inst.domain}
                </span>
              </div>

              {/* Bio */}
              <p className="text-[13.5px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
                {inst.bio}
              </p>

              {/* Specialization Pills */}
              <div className="space-y-2 pt-2 border-t border-[#E7E7E3] dark:border-[#232D3F]">
                <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#8A8A8A] font-semibold">
                  Core Technical Domains:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {inst.specialization.map((spec) => (
                    <span
                      key={spec}
                      className="text-[11px] font-mono text-[#151515] dark:text-[#EDEDED] px-2 py-0.5 rounded-[5px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#666666] dark:text-[#94A3B8] pt-1">
                <Clock className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>Office Hours: {inst.officeHours}</span>
              </div>
            </div>

            {/* Active Cohort Footer */}
            <div className="pt-3 border-t border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-between text-xs font-mono text-[#8A8A8A]">
              <span>Active: {inst.activeCohorts}</span>
              {inst.githubUrl && (
                <Link
                  href={inst.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#151515] dark:hover:text-[#EDEDED] text-[#0D6EFD] dark:text-[#38BDF8] transition-colors flex items-center gap-1 font-medium"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Profile</span>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
