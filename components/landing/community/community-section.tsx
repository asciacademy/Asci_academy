"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { Variants } from "framer-motion"
import {
  Users,
  Code2,
  FolderGit2,
  ShieldCheck,
  Calendar,
  Sparkles,
  Layers,
  Radio,
} from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"
import { CommunityActivitiesBento } from "./community-activities-bento"
import { InstructorsGrid } from "./instructors-grid"
import { CommunityEventsCard } from "./community-events-card"
import { StudentWorkShowcase } from "./student-work-showcase"
import { TrustProofView } from "./trust-proof-view"
import { CommunityVisualCards } from "./community-visual-cards"
import { cn } from "@/lib/utils"

export type CommunityTab =
  | "activities"
  | "instructors"
  | "student_work"
  | "events"
  | "trust_proof"

/**
 * ============================================================================
 * ASCI ACADEMY COMMUNITY, INSTRUCTORS, PROOF & TRUST (PHASE 7)
 * ============================================================================
 * 
 * Strict Authenticity:
 * - Headline: "Build together."
 * - Compact visual challenge, hackathon, and event cards
 * - Real instructors with verified technical backgrounds
 * - Real peer code jams, RFCs, and hackathons (all 7 community modalities)
 * - Real student proof-of-work repositories & telemetry
 * - Real curriculum standards & zero-fabrication policy
 * - Zero fabricated metrics, fake ratings, or fake company logos
 * - Obsidian, Pearl & Sapphire color tokens (Zero green)
 */
export function CommunitySection() {
  const [activeTab, setActiveTab] = useState<CommunityTab>("activities")

  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  }

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  }

  return (
    <section
      id="community"
      aria-label="Community & Faculty"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F]"
    >
      <Container size="standard">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionVariants}
          className="space-y-10 sm:space-y-12"
        >
          {/* 1. Section Header */}
          <motion.div variants={childVariants}>
            <SectionHeader
              eyebrow="Community & Faculty Rigor • Learn with engineers who build, not marketers who sell."
              title="Build together."
              description="Join challenges, collaborate on projects and learn alongside ambitious peers. Zero vanity metrics, zero fake testimonials."
              align="split"
              action={{
                label: "Explore Live Community Schedule",
                href: "/community",
              }}
            />
          </motion.div>

          {/* 1.5 Compact Visual Activity Cards (Challenges, Hackathons, Live Events, Leaderboard) */}
          <motion.div variants={childVariants}>
            <CommunityVisualCards />
          </motion.div>

          {/* 2. Interactive Navigation Tabs */}
          <motion.div
            variants={childVariants}
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar select-none"
            role="tablist"
            aria-label="Community Sections"
          >
            <button
              id="tab-activities"
              type="button"
              role="tab"
              aria-selected={activeTab === "activities"}
              aria-controls="panel-activities"
              onClick={() => setActiveTab("activities")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13.5px] font-sans font-medium transition-all duration-150 cursor-pointer shrink-0 border",
                "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD]",
                activeTab === "activities"
                  ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] border-[#151515] dark:border-[#EDEDED] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  : "bg-[#F7F7F5] dark:bg-[#111722] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border-[#E7E7E3] dark:border-[#232D3F]"
              )}
            >
              <Radio className={cn("w-4 h-4", activeTab === "activities" ? "text-[#F59E0B]" : "text-[#0D6EFD]")} />
              <span>Collective Engineering (7 Modalities)</span>
            </button>

            <button
              id="tab-instructors"
              type="button"
              role="tab"
              aria-selected={activeTab === "instructors"}
              aria-controls="panel-instructors"
              onClick={() => setActiveTab("instructors")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13.5px] font-sans font-medium transition-all duration-150 cursor-pointer shrink-0 border",
                "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD]",
                activeTab === "instructors"
                  ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] border-[#151515] dark:border-[#EDEDED] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  : "bg-[#F7F7F5] dark:bg-[#111722] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border-[#E7E7E3] dark:border-[#232D3F]"
              )}
            >
              <Users className={cn("w-4 h-4", activeTab === "instructors" ? "text-[#F59E0B]" : "text-[#0D6EFD]")} />
              <span>Core Faculty &amp; Instructors</span>
            </button>

            <button
              id="tab-student_work"
              type="button"
              role="tab"
              aria-selected={activeTab === "student_work"}
              aria-controls="panel-student_work"
              onClick={() => setActiveTab("student_work")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13.5px] font-sans font-medium transition-all duration-150 cursor-pointer shrink-0 border",
                "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD]",
                activeTab === "student_work"
                  ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] border-[#151515] dark:border-[#EDEDED] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  : "bg-[#F7F7F5] dark:bg-[#111722] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border-[#E7E7E3] dark:border-[#232D3F]"
              )}
            >
              <FolderGit2 className={cn("w-4 h-4", activeTab === "student_work" ? "text-[#F59E0B]" : "text-[#0D6EFD]")} />
              <span>Student Repositories &amp; Proofs</span>
            </button>

            <button
              id="tab-events"
              type="button"
              role="tab"
              aria-selected={activeTab === "events"}
              aria-controls="panel-events"
              onClick={() => setActiveTab("events")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13.5px] font-sans font-medium transition-all duration-150 cursor-pointer shrink-0 border",
                "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD]",
                activeTab === "events"
                  ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] border-[#151515] dark:border-[#EDEDED] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  : "bg-[#F7F7F5] dark:bg-[#111722] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border-[#E7E7E3] dark:border-[#232D3F]"
              )}
            >
              <Calendar className={cn("w-4 h-4", activeTab === "events" ? "text-[#F59E0B]" : "text-[#0D6EFD]")} />
              <span>Peer Jams &amp; Hackathons</span>
            </button>

            <button
              id="tab-trust_proof"
              type="button"
              role="tab"
              aria-selected={activeTab === "trust_proof"}
              aria-controls="panel-trust_proof"
              onClick={() => setActiveTab("trust_proof")}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13.5px] font-sans font-medium transition-all duration-150 cursor-pointer shrink-0 border",
                "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD]",
                activeTab === "trust_proof"
                  ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] border-[#151515] dark:border-[#EDEDED] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  : "bg-[#F7F7F5] dark:bg-[#111722] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border-[#E7E7E3] dark:border-[#232D3F]"
              )}
            >
              <ShieldCheck className={cn("w-4 h-4", activeTab === "trust_proof" ? "text-[#F59E0B]" : "text-[#0D6EFD]")} />
              <span>Trust &amp; Verification Standards</span>
            </button>
          </motion.div>

          {/* 3. Tab Content View */}
          <motion.div
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            tabIndex={0}
            variants={childVariants}
            className="min-h-[460px] focus-visible:outline-hidden"
          >
            {activeTab === "activities" && <CommunityActivitiesBento />}
            {activeTab === "instructors" && <InstructorsGrid />}
            {activeTab === "student_work" && <StudentWorkShowcase />}
            {activeTab === "events" && <CommunityEventsCard />}
            {activeTab === "trust_proof" && <TrustProofView />}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
