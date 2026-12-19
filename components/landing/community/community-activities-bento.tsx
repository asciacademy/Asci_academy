"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Users,
  MessageSquareCode,
  FolderGit2,
  Terminal,
  Trophy,
  Calendar,
  Radio,
  Clock,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Layers,
  Code2,
} from "lucide-react"
import { COMMUNITY_MODALITIES } from "./data"
import { CommunityModality, CommunityModalityId } from "./types"
import { cn } from "@/lib/utils"

const ICONS = {
  Users,
  MessageSquareCode,
  FolderGit2,
  Terminal,
  Trophy,
  Calendar,
  Radio,
}

/**
 * ============================================================================
 * COMMUNITY ACTIVITIES BENTO (THE 7 PILLARS)
 * ============================================================================
 * 
 * Demonstrates:
 * 1. Peer Learning
 * 2. Discussions
 * 3. Project Sharing
 * 4. Challenges
 * 5. Hackathons
 * 6. Events
 * 7. Live Class Participation
 * 
 * Lightweight, interactive, zero social media clone.
 * Strict Obsidian, Pearl & Sapphire color palette (Zero green).
 */
export function CommunityActivitiesBento() {
  const [selectedId, setSelectedId] = useState<CommunityModalityId>("live-classes")

  const selectedModality =
    COMMUNITY_MODALITIES.find((m) => m.id === selectedId) || COMMUNITY_MODALITIES[0]

  return (
    <div className="space-y-6">
      {/* 1. Header Bar: Purpose & Lightweight Signal */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E7E7E3] dark:border-[#232D3F]">
        <div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] tracking-[-0.01em]">
            Collective Engineering: 7 Modalities of Active Learning
          </h3>
          <p className="text-[13.5px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
            Engineering competence is built through peer feedback, live studios, and structured sprints—not solitary video tutorials.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] text-xs font-mono text-[#0D6EFD] dark:text-[#38BDF8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD] dark:bg-[#38BDF8] animate-pulse" />
            Synchronous Cohort Rhythm
          </span>
        </div>
      </div>

      {/* 2. Interactive Navigation Pills for all 7 Modalities */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar select-none"
        role="tablist"
        aria-label="Community Modalities"
      >
        {COMMUNITY_MODALITIES.map((modality) => {
          const IconComponent = ICONS[modality.iconName] || Users
          const isSelected = modality.id === selectedId

          return (
            <button
              key={modality.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(modality.id)}
              className={cn(
                "flex items-center gap-2 px-3.5 py-2 rounded-[8px] text-[13px] font-sans font-medium transition-all duration-150 cursor-pointer shrink-0 border",
                isSelected
                  ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] border-[#151515] dark:border-[#EDEDED] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  : "bg-white dark:bg-[#111722] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border-[#E7E7E3] dark:border-[#232D3F] hover:border-[#D8D8D3] dark:hover:border-[#334155]"
              )}
            >
              <IconComponent
                className={cn(
                  "w-3.5 h-3.5",
                  isSelected
                    ? "text-[#F59E0B] dark:text-[#0D6EFD]"
                    : "text-[#8A8A8A]"
                )}
              />
              <span>{modality.shortTitle}</span>
            </button>
          )
        })}
      </div>

      {/* 3. The Bento Grid: Detail Inspector + 6 Supporting Grid Tiles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Spotlight Active Pillar Card (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-7 rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] flex flex-col justify-between space-y-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] relative overflow-hidden">
          {/* Subtle Sapphire Background Glow */}
          <div
            className="absolute top-0 right-0 w-64 h-64 bg-[#0D6EFD]/5 dark:bg-[#0D6EFD]/10 blur-3xl pointer-events-none -z-0"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-[5px] bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#38BDF8] border border-[#0D6EFD]/20">
                <Sparkles className="w-3 h-3 text-[#F59E0B]" />
                {selectedModality.badge}
              </span>

              <span className="text-xs font-mono text-[#8A8A8A]">
                {selectedModality.rhythm}
              </span>
            </div>

            <h4 className="font-sans font-bold text-[22px] sm:text-[26px] text-[#151515] dark:text-[#EDEDED] leading-tight tracking-[-0.01em]">
              {selectedModality.title}
            </h4>

            <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
              {selectedModality.description}
            </p>

            {/* Key Delivery Mechanism Bullet points */}
            <div className="space-y-2 pt-3 border-t border-[#E7E7E3] dark:border-[#232D3F]">
              <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#8A8A8A] font-semibold">
                Cohort Delivery Mechanism:
              </div>
              <ul className="space-y-2">
                {selectedModality.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[13px] text-[#151515] dark:text-[#EDEDED] font-sans">
                    <CheckCircle2 className="w-4 h-4 text-[#0D6EFD] dark:text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Card Footer: Format & Sample Real Artifact */}
          <div className="relative z-10 pt-4 border-t border-[#E7E7E3] dark:border-[#232D3F] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#8A8A8A]">
            <div className="flex items-center gap-2">
              <span className="text-[#8A8A8A]">Format:</span>
              <span className="text-[#151515] dark:text-[#EDEDED] font-medium">{selectedModality.format}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#0D6EFD] dark:text-[#38BDF8]">
              <Code2 className="w-3.5 h-3.5" />
              <span className="truncate max-w-[260px]">{selectedModality.sampleArtifact}</span>
            </div>
          </div>
        </div>

        {/* Supporting Quick-Access Tiles Grid (5 cols) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
          {COMMUNITY_MODALITIES.filter((m) => m.id !== selectedId).slice(0, 3).map((item) => {
            const Icon = ICONS[item.iconName] || Users
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className="text-left p-4 sm:p-4.5 rounded-[12px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] hover:border-[#0D6EFD]/40 dark:hover:border-[#0D6EFD]/60 transition-all duration-150 group cursor-pointer flex flex-col justify-between space-y-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-[6px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-center text-[#151515] dark:text-[#EDEDED] group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-sans font-bold text-[14px] text-[#151515] dark:text-[#EDEDED]">
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8A8A8A] group-hover:text-[#0D6EFD] group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>

                <p className="text-[12.5px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans line-clamp-2">
                  {item.description}
                </p>

                <div className="flex items-center justify-between text-[11px] font-mono text-[#8A8A8A] pt-1 border-t border-[#E7E7E3]/60 dark:border-[#232D3F]/60">
                  <span>{item.rhythm}</span>
                  <span className="text-[#0D6EFD] dark:text-[#38BDF8]">View details →</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
