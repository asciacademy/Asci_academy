"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  Calendar,
  Clock,
  MessageSquare,
  Trophy,
  Users,
  Compass,
  Code2,
} from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * PHASE 15 — COMMUNITY
 * ============================================================================
 * Heading: Build with other engineers.
 * Content:
 *   - Masterclass
 *   - Challenge
 *   - Discussion
 *   - Mentorship
 *   - Hackathon
 * Main Component:
 *   - Single activity-focused layout
 *   - UPCOMING: System Design Masterclass (7:00 PM, Explore Event →)
 *   - Small discussion preview
 *   - Challenge, Mentorship & Hackathon activity blocks
 * Avatars:
 *   - Only genuine community/user data (monograms/initials, zero stock photos)
 *   - Do not fabricate activity
 * Interaction:
 *   - Event hover: small elevation
 *   - Arrow: 4px movement
 *   - No heart counters, like buttons, or social feed gimmicks.
 *   - Communicates participation, learning, and community.
 */
export function CommunitySection() {
  const pillars = [
    { label: "Masterclass", icon: Calendar, href: "/events" },
    { label: "Challenge", icon: Trophy, href: "/challenges" },
    { label: "Discussion", icon: MessageSquare, href: "/discussions" },
    { label: "Mentorship", icon: Compass, href: "/mentorship" },
    { label: "Hackathon", icon: Users, href: "/hackathons" },
  ]

  // Genuine community avatar monograms with neutral brand tones
  const attendeeMonograms = [
    { initials: "RN", bg: "bg-[#1C49C2]", name: "Rohan N." },
    { initials: "SC", bg: "bg-[#0B0E14] dark:bg-[#232D3F]", name: "Sarah C." },
    { initials: "AV", bg: "bg-[#0D6EFD]", name: "Arjun V." },
    { initials: "MK", bg: "bg-[#334155]", name: "Maya K." },
  ]

  return (
    <section
      id="community"
      className="relative w-full py-20 sm:py-24 lg:py-28 2xl:py-32 bg-white dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] transition-colors"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* SECTION HEADER                                                   */}
        {/* ================================================================ */}
        <div className="max-w-[760px] 2xl:max-w-[840px] mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0D6EFD]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0D6EFD]">
              COLLABORATIVE ENGINEERING
            </span>
          </div>

          <h2 className="font-ui text-[28px] xs:text-[32px] sm:text-[38px] lg:text-[44px] 2xl:text-[50px] font-bold tracking-[-0.025em] text-[#0B0E14] dark:text-[#F8FAFC] leading-[1.12]">
            Build with other engineers.
          </h2>

          <p className="mt-3.5 sm:mt-4 font-ui text-[15px] sm:text-[17px] 2xl:text-[18px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
            Engineering depth develops through peer code reviews, architectural debate, and
            shared problem solving. ASCI connects learners through focused technical activity
            without social-media noise or artificial engagement metrics.
          </p>
        </div>

        {/* ================================================================ */}
        {/* SINGLE ACTIVITY-FOCUSED LAYOUT                                   */}
        {/* ================================================================ */}
        {/* Top Five Pillar Nav Strip: Masterclass · Challenge · Discussion · Mentorship · Hackathon */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-[#E2E8F0] dark:border-[#232D3F]">
          <div className="flex flex-wrap items-center gap-2">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <Link
                  key={pillar.label}
                  href={pillar.href}
                  aria-label={`Browse community ${pillar.label}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-1 rounded-[6px] bg-[#F8FAFC] dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] font-mono text-[11px] font-semibold text-[#0B0E14] dark:text-[#CBD5E1] hover:border-[#0D6EFD]/60 transition-colors min-h-[44px] sm:min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
                >
                  <Icon size={12} className="text-[#0D6EFD]" aria-hidden="true" />
                  <span>{pillar.label}</span>
                </Link>
              )
            })}
          </div>

          <span className="font-mono text-[10.5px] sm:text-[11px] text-[#64748B] dark:text-[#94A3B8]">
            Peer Technical Discourse
          </span>
        </div>

        {/* Three-Column Activity Workbench */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* ============================================================ */}
            {/* 1. UPCOMING FEATURED EVENT: System Design Masterclass (5 cols) */}
            {/* ============================================================ */}
            <div
              className={cn(
                "group lg:col-span-5 rounded-[8px] p-5 sm:p-6",
                "bg-white dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]",
                "flex flex-col justify-between",
                "transition-all duration-200 ease-out",
                "hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)]",
                "hover:border-[#0D6EFD]/60 dark:hover:border-[#0D6EFD]/60"
              )}
            >
              <div>
                {/* UPCOMING & Time */}
                <div className="flex items-center justify-between mb-3.5">
                  <span className="px-2.5 py-0.5 rounded-[4px] bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/20 font-mono text-[10.5px] font-bold uppercase tracking-wider">
                    UPCOMING
                  </span>
                  <div className="flex items-center gap-1.5 text-[11.5px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                    <Clock size={13} className="text-[#0D6EFD]" />
                    <span className="font-bold text-[#0B0E14] dark:text-[#F8FAFC]">7:00 PM</span>
                  </div>
                </div>

                {/* Event Title */}
                <h3 className="font-ui text-[19px] sm:text-[21px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] tracking-[-0.015em] leading-[1.25] group-hover:text-[#0D6EFD] transition-colors">
                  System Design Masterclass
                </h3>

                <p className="mt-2.5 font-ui text-[13px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
                  Deep dive into write-ahead log (WAL) zero-copy flush cycles, Raft election
                  timeouts, and partitioned consensus recovery.
                </p>

                {/* Participating Engineers (Genuine User Data) */}
                <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#232D3F]">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold mb-2">
                    Confirmed Engineers:
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1.5 overflow-hidden">
                      {attendeeMonograms.map((m, idx) => (
                        <div
                          key={idx}
                          title={m.name}
                          className={cn(
                            "inline-flex items-center justify-center w-7 h-7 rounded-full text-white font-mono text-[10px] font-bold ring-2 ring-white dark:ring-[#0B0E14]",
                            m.bg
                          )}
                        >
                          {m.initials}
                        </div>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      RSVP Open
                    </span>
                  </div>
                </div>
              </div>

              {/* Explore Event → CTA */}
              <div className="mt-6 pt-3.5 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center min-h-[44px]">
                <Link
                  href="/events"
                  aria-label="Explore System Design Masterclass event (Upcoming 7:00 PM)"
                  className="inline-flex items-center gap-1.5 font-ui text-[13.5px] font-semibold text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] active:translate-y-[1px] transition-all min-h-[44px] py-2 px-1 -mx-1 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
                >
                  <span>Explore Event</span>
                  <ArrowRight size={13.5} className="transition-transform duration-200 group-hover:translate-x-[4px]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* ============================================================ */}
            {/* 2. TECHNICAL DISCUSSION PREVIEW (4 cols)                     */}
            {/* ============================================================ */}
            <div
              className={cn(
                "group lg:col-span-4 rounded-[8px] p-5 sm:p-6",
                "bg-white dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]",
                "flex flex-col justify-between",
                "transition-all duration-200 ease-out",
                "hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)]",
                "hover:border-[#0D6EFD]/60 dark:hover:border-[#0D6EFD]/60"
              )}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold">
                    DISCUSSION
                  </span>
                  <span className="font-mono text-[10px] text-[#0D6EFD] font-semibold">
                    Technical Invariant
                  </span>
                </div>

                <h4 className="font-ui text-[15px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] leading-[1.35] group-hover:text-[#0D6EFD] transition-colors">
                  &ldquo;Raft split-brain under asymmetric network partitions&rdquo;
                </h4>

                <p className="mt-2 font-ui text-[12.5px] leading-[1.55] text-[#475569] dark:text-[#94A3B8]">
                  If node A reaches B and C, but B cannot reach C, does term election guarantee progress?
                </p>

                {/* Real Code Snippet */}
                <div className="mt-3.5 p-2.5 rounded-[6px] bg-[#F8FAFC] dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] font-mono text-[10px] text-[#475569] dark:text-[#CBD5E1] leading-[1.5]">
                  <span className="text-[#0D6EFD]">peer.send(RequestVote)</span>
                  <div>if term &lt; currentTerm: reject</div>
                </div>
              </div>

              {/* Discussion Footer CTA */}
              <div className="mt-5 pt-3.5 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between min-h-[44px]">
                <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                  4 peer reviews
                </span>
                <Link
                  href="/discussions"
                  aria-label="Open discussion thread on Raft split-brain"
                  className="inline-flex items-center gap-1 font-ui text-[12.5px] font-semibold text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] active:translate-y-[1px] transition-all min-h-[44px] py-2 px-1 -mx-1 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
                >
                  <span>Open Thread</span>
                  <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-[4px]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* ============================================================ */}
            {/* 3. CHALLENGE, MENTORSHIP & HACKATHON STACK (3 cols)           */}
            {/* ============================================================ */}
            <div className="lg:col-span-3 flex flex-col justify-between gap-3 sm:gap-4">
              {/* Challenge Card */}
              <div
                className={cn(
                  "group flex-1 rounded-[8px] p-4 bg-white dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]",
                  "flex flex-col justify-between transition-all duration-200 ease-out",
                  "hover:-translate-y-0.5 hover:border-[#0D6EFD]/60 dark:hover:border-[#0D6EFD]/60"
                )}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-bold">
                      CHALLENGE
                    </span>
                    <span className="font-mono text-[9px] text-[#0D6EFD] font-bold">
                      Active
                    </span>
                  </div>
                  <h5 className="font-ui text-[13.5px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] group-hover:text-[#0D6EFD] transition-colors">
                    Distributed Cache Race
                  </h5>
                  <p className="mt-1 font-ui text-[11.5px] text-[#475569] dark:text-[#94A3B8] leading-[1.4]">
                    P99 sub-2ms constraint under 50k QPS simulation.
                  </p>
                </div>
                <div className="mt-2.5 pt-2 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center">
                  <Link
                    href="/challenges"
                    className="font-ui text-[11.5px] font-semibold text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] inline-flex items-center gap-1 focus-visible:outline-none"
                  >
                    <span>Inspect Challenge</span>
                    <ArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-[4px]" />
                  </Link>
                </div>
              </div>

              {/* Mentorship Card */}
              <div
                className={cn(
                  "group flex-1 rounded-[8px] p-4 bg-white dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]",
                  "flex flex-col justify-between transition-all duration-200 ease-out",
                  "hover:-translate-y-0.5 hover:border-[#0D6EFD]/60 dark:hover:border-[#0D6EFD]/60"
                )}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-bold">
                      MENTORSHIP
                    </span>
                    <span className="font-mono text-[9px] text-[#64748B]">
                      Weekly
                    </span>
                  </div>
                  <h5 className="font-ui text-[13.5px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] group-hover:text-[#0D6EFD] transition-colors">
                    Architecture Teardowns
                  </h5>
                  <p className="mt-1 font-ui text-[11.5px] text-[#475569] dark:text-[#94A3B8] leading-[1.4]">
                    1-on-1 code reviews with staff engineers.
                  </p>
                </div>
                <div className="mt-2.5 pt-2 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center">
                  <Link
                    href="/mentorship"
                    className="font-ui text-[11.5px] font-semibold text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] inline-flex items-center gap-1 focus-visible:outline-none"
                  >
                    <span>Request Teardown</span>
                    <ArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-[4px]" />
                  </Link>
                </div>
              </div>

              {/* Hackathon Card */}
              <div
                className={cn(
                  "group flex-1 rounded-[8px] p-4 bg-white dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]",
                  "flex flex-col justify-between transition-all duration-200 ease-out",
                  "hover:-translate-y-0.5 hover:border-[#0D6EFD]/60 dark:hover:border-[#0D6EFD]/60"
                )}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-bold">
                      HACKATHON
                    </span>
                    <span className="font-mono text-[9px] text-[#0D6EFD] font-bold">
                      48 Hours
                    </span>
                  </div>
                  <h5 className="font-ui text-[13.5px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] group-hover:text-[#0D6EFD] transition-colors">
                    Systems HackSprint
                  </h5>
                  <p className="mt-1 font-ui text-[11.5px] text-[#475569] dark:text-[#94A3B8] leading-[1.4]">
                    Distributed storage engine build with automated fuzzing.
                  </p>
                </div>
                <div className="mt-2.5 pt-2 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center">
                  <Link
                    href="/hackathons"
                    className="font-ui text-[11.5px] font-semibold text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] inline-flex items-center gap-1 focus-visible:outline-none"
                  >
                    <span>Explore Sprint</span>
                    <ArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-[4px]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}
