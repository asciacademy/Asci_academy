"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  MessageSquare,
  ArrowRight,
  Clock,
  Code2,
  CheckCircle2,
  ThumbsUp,
  Radio,
  Flame,
  Users,
  Terminal,
  ShieldCheck,
  Calendar,
  Sparkles,
  HelpCircle,
  Play,
  RotateCcw,
} from "lucide-react"

type ActivityFilter = "all" | "discussions" | "workshops" | "projects" | "challenges"

export function LandingCommunityActivitySection() {
  const [activeFilter, setActiveFilter] = useState<ActivityFilter>("all")
  const [joinedWorkshop, setJoinedWorkshop] = useState<boolean>(false)
  const [upvotedIds, setUpvotedIds] = useState<Record<string, boolean>>({})
  const [casChallengeSolved, setCasChallengeSolved] = useState<boolean>(false)

  const toggleUpvote = (id: string) => {
    setUpvotedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section className="py-16 sm:py-20 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E2E2E2] dark:border-[#232D3F] transition-colors">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* ===================================================================
            SECTION HEADER: EDITORIAL HEADLINE + PROPOSITION
            =================================================================== */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#1F1F1F] dark:text-[#0073E6] bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] px-2.5 py-0.5 rounded-md">
              PEER DISCOURSE &amp; HACKATHONS
            </span>
          </div>

          <h2 className="font-sans font-bold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#1F1F1F] dark:text-[#FFFFFF]">
            Build alongside people who are learning too.
          </h2>

          <p className="font-sans text-[15px] sm:text-[16px] leading-relaxed text-[#383838] dark:text-[#D1D5DB] max-w-2xl">
            Engineering is not a solitary endeavor. ASCI connects learners through peer code reviews, live technical workshops, collaborative squads, and architecture teardowns.
          </p>
        </div>

        {/* ===================================================================
            COMMUNITY ACTIVITY INTERFACE
            Toolbar: Filters (All, Discussions, Workshops, Projects, Challenges)
            =================================================================== */}
        <div className="space-y-4">
          
          {/* Top Activity Header Bar: Compact */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-3.5 rounded-xl bg-[#FAF7F0] dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0073E6] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0073E6]" />
              </span>
              <div>
                <div className="font-mono text-[11.5px] font-bold text-[#1F1F1F] dark:text-[#FFFFFF] uppercase tracking-wider flex items-center gap-2">
                  <span>Community Stream</span>
                  <span className="text-[#0073E6] dark:text-[#38bdf8] text-[10.5px]">&bull; LIVE TELEMETRY</span>
                </div>
                <div className="text-[10.5px] text-[#727272] dark:text-[#727272] font-mono">
                  148 technical threads &bull; 3 workshops scheduled &bull; Zero fake testimonials
                </div>
              </div>
            </div>

            {/* Filter Pills: Compact */}
            <div className="flex flex-wrap items-center gap-1">
              {[
                { id: "all", label: "All Activity" },
                { id: "discussions", label: "Discussions" },
                { id: "workshops", label: "Workshops" },
                { id: "projects", label: "Projects" },
                { id: "challenges", label: "Challenges" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as ActivityFilter)}
                  className={`px-2.5 py-1 rounded-md text-[11.5px] font-mono transition-all cursor-pointer ${
                    activeFilter === tab.id
                      ? "bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white shadow-xs font-semibold"
                      : "bg-white dark:bg-[#161D2B] text-[#727272] dark:text-[#727272] border border-[#E2E2E2] dark:border-[#232D3F] hover:text-[#1F1F1F] dark:hover:text-[#FFFFFF]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main 2-Column Split: Discussions (7 cols) + Workshops (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            
            {/* ---------------------------------------------------------------
                LEFT: TECHNICAL DISCUSSIONS & STUDENT PROJECTS (7 cols)
                --------------------------------------------------------------- */}
            <div className="lg:col-span-7 space-y-3.5">
              
              {/* Item 1: Featured Discussion (URL Shortener System Design) */}
              {(activeFilter === "all" || activeFilter === "discussions") && (
                <div className="p-4 sm:p-4.5 rounded-xl bg-white dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0073E6]/60 space-y-3 transition-all shadow-xs">
                  <div className="flex items-center justify-between text-[10.5px] font-mono">
                    <span className="px-2 py-0.2 rounded-md bg-[#F2F8FE] dark:bg-[#161D2B] text-[#1F1F1F] dark:text-[#0073E6] font-bold uppercase">
                      New discussion
                    </span>
                    <span className="text-[#727272] dark:text-[#727272]">34m ago &bull; #system-design</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-bold text-[16px] text-[#1F1F1F] dark:text-[#FFFFFF] hover:text-[#0073E6] transition-colors cursor-pointer">
                      How should I approach system design for a URL shortener?
                    </h3>
                    <p className="text-[13px] text-[#383838] dark:text-[#D1D5DB] leading-relaxed">
                      I&apos;m debating between using a distributed snowflake ID generator versus a pre-generated Base62 key range with ZooKeeper coordinate tokens. What are the read-heavy caching trade-offs?
                    </p>
                  </div>

                  {/* Replies & Tags Strip: Compact */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E2E2] dark:border-[#232D3F] text-[11px] font-mono">
                    <div className="flex items-center gap-2.5 text-[#727272] dark:text-[#727272]">
                      <span className="flex items-center gap-1 font-semibold text-[#1F1F1F] dark:text-[#FFFFFF]">
                        <MessageSquare className="w-3 h-3 text-[#1F1F1F] dark:text-[#0073E6]" />
                        <span>12 replies</span>
                      </span>
                      <span>&bull;</span>
                      <span className="text-[#0073E6] dark:text-[#38bdf8] font-medium">4 snippets verified</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => toggleUpvote("disc-1")}
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border text-[11px] transition-colors cursor-pointer font-mono ${
                          upvotedIds["disc-1"]
                            ? "bg-[#0B0E14] text-[#0073E6] border-[#0B0E14] dark:bg-[#0073E6] dark:text-white dark:border-[#0073E6]"
                            : "bg-[#FAF7F0] dark:bg-[#161D2B] text-[#727272] dark:text-[#727272] border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0073E6]/40"
                        }`}
                      >
                        <ThumbsUp className="w-3 h-3" />
                        <span>{upvotedIds["disc-1"] ? "25" : "24"}</span>
                      </button>
                      <button className="px-2.5 py-0.5 rounded-md bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white text-[11px] font-semibold hover:bg-[#07090E] dark:hover:bg-[#005CB8] transition-colors cursor-pointer">
                        Reply
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Item 2: Technical Discussion: eBPF vs Socket Hooks */}
              {(activeFilter === "all" || activeFilter === "discussions") && (
                <div className="p-4 sm:p-4.5 rounded-xl bg-white dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0073E6]/60 space-y-3 transition-all shadow-xs">
                  <div className="flex items-center justify-between text-[10.5px] font-mono">
                    <span className="px-2 py-0.2 rounded-md bg-[#F2F8FE] dark:bg-[#161D2B] text-[#1F1F1F] dark:text-[#0073E6] font-bold uppercase">
                      Architecture Teardown
                    </span>
                    <span className="text-[#727272] dark:text-[#727272]">2h ago &bull; #low-level-systems</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-bold text-[16px] text-[#1F1F1F] dark:text-[#FFFFFF] hover:text-[#0073E6] transition-colors cursor-pointer">
                      When does eBPF outperform standard Linux network socket hooks?
                    </h3>
                    <p className="text-[13px] text-[#383838] dark:text-[#D1D5DB] leading-relaxed">
                      Benchmarking XDP packet filtering against iptables conntrack. We saw a 4.2x throughput improvement by filtering at the NIC driver ring before sk_buff allocation.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#232D3F] text-[11px] font-mono">
                    <div className="flex items-center gap-2.5 text-[#727272] dark:text-[#727272]">
                      <span className="flex items-center gap-1 font-semibold text-[#1F1F1F] dark:text-[#FFFFFF]">
                        <MessageSquare className="w-3 h-3 text-[#1F1F1F] dark:text-[#0073E6]" />
                        <span>19 replies</span>
                      </span>
                      <span>&bull;</span>
                      <span className="text-[#0073E6] dark:text-[#38bdf8] font-medium">1 benchmark script</span>
                    </div>

                    <button
                      onClick={() => toggleUpvote("disc-2")}
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border text-[11px] transition-colors cursor-pointer font-mono ${
                        upvotedIds["disc-2"]
                          ? "bg-[#0B0E14] text-[#0073E6] border-[#0B0E14] dark:bg-[#0073E6] dark:text-white dark:border-[#0073E6]"
                          : "bg-[#FAF7F0] dark:bg-[#161D2B] text-[#727272] dark:text-[#727272] border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0073E6]/40"
                      }`}
                    >
                      <ThumbsUp className="w-3 h-3" />
                      <span>{upvotedIds["disc-2"] ? "43" : "42"}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Item 3: Student Project Showcase (Peer Review) */}
              {(activeFilter === "all" || activeFilter === "projects") && (
                <div className="p-4 sm:p-4.5 rounded-xl bg-white dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0073E6]/60 space-y-3 transition-all shadow-xs">
                  <div className="flex items-center justify-between text-[10.5px] font-mono">
                    <span className="px-2 py-0.2 rounded-md bg-[#0073E6]/15 text-[#0073E6] dark:text-[#38bdf8] font-bold uppercase">
                      Student Project Showcase
                    </span>
                    <span className="text-[#727272] dark:text-[#727272]">Yesterday &bull; Capstone Proof</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-bold text-[16px] text-[#1F1F1F] dark:text-[#FFFFFF]">
                      Terminal-based Redis Server in Go (RESP Protocol + Event Loop)
                    </h3>
                    <p className="text-[13px] text-[#383838] dark:text-[#D1D5DB] leading-relaxed">
                      Built by an ASCI learner. Implements string, list, and hash commands over raw TCP sockets, tested against the official redis-cli with automated k6 latency benchmarks.
                    </p>
                  </div>

                  {/* Project Specs Strip: Compact */}
                  <div className="p-2.5 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] font-mono text-[11px] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-[#1F1F1F] dark:text-[#0073E6]" />
                      <span className="text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold">github.com/asci-student/go-redis-clone</span>
                    </div>
                    <span className="text-[#0073E6] dark:text-[#38bdf8] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>18 Reviews &bull; Grade A</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-[#727272] dark:text-[#727272]">
                    <span>50k concurrent pipelined commands verified</span>
                    <Link href="/projects" className="inline-flex items-center gap-1 text-[#1F1F1F] dark:text-[#0073E6] font-semibold hover:underline">
                      <span>View Code Review Viva</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              )}

            </div>

            {/* ---------------------------------------------------------------
                RIGHT: LIVE WORKSHOPS, HACKATHONS & CHALLENGES (5 cols)
                --------------------------------------------------------------- */}
            <div className="lg:col-span-5 space-y-3.5">
              
              {/* Workshop Card (Building your first RAG application) */}
              {(activeFilter === "all" || activeFilter === "workshops") && (
                <div className="rounded-xl bg-gradient-to-br from-[#111722] via-[#0B0E14] to-[#07090E] text-[#FFFFFF] p-4 sm:p-5 space-y-3.5 border border-[#232D3F] shadow-md">
                  
                  <div className="flex items-center justify-between text-[10.5px] font-mono">
                    <span className="px-2 py-0.2 rounded-md bg-[#0073E6] text-[#1F1F1F] font-bold uppercase tracking-wider">
                      Live Workshop
                    </span>
                    <span className="text-[#D1D5DB] flex items-center gap-1">
                      <Radio className="w-3 h-3 text-[#38bdf8] animate-pulse" />
                      <span>Interactive Sandbox</span>
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-sans font-bold text-[22px] sm:text-[24px] leading-tight text-white">
                      Building your first RAG application
                    </h3>
                    <p className="text-[12.5px] text-[#D1D5DB] leading-relaxed">
                      Chunk documents, generate dense embeddings with fastembed, and build a conversational stream over FastAPI in under 90 minutes.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-[#07090E]/90 border border-[#232D3F] space-y-1 font-mono text-[11.5px]">
                    <div className="flex items-center justify-between text-[#FFFFFF]">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#0073E6]" />
                        <span>Tomorrow &bull; 7:00 PM IST</span>
                      </span>
                      <span className="text-[#38bdf8] font-semibold">Free Access</span>
                    </div>
                    <div className="text-[10.5px] text-[#727272]">
                      Host: Systems Engineer @ ASCI &bull; Live Q&amp;A
                    </div>
                  </div>

                  <button
                    onClick={() => setJoinedWorkshop(!joinedWorkshop)}
                    className={`w-full py-2.5 rounded-lg font-mono font-bold text-[12px] transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs ${
                      joinedWorkshop
                        ? "bg-[#0073E6] text-white"
                        : "bg-[#0073E6] text-[#1F1F1F] hover:bg-[#005CB8]"
                    }`}
                  >
                    {joinedWorkshop ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Seat Confirmed &bull; Calendar Invite Sent</span>
                      </>
                    ) : (
                      <>
                        <span>JOIN WORKSHOP NOW</span>
                        <ArrowRight className="w-3 h-3" />
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Hackathon Squad Builder Card: Compact */}
              {(activeFilter === "all" || activeFilter === "workshops" || activeFilter === "challenges") && (
                <div className="p-4 sm:p-4.5 rounded-xl bg-white dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] space-y-3 shadow-xs">
                  <div className="flex items-center justify-between text-[10.5px] font-mono">
                    <span className="px-2 py-0.2 rounded-md bg-[#F2F8FE] dark:bg-[#161D2B] font-bold text-[#1F1F1F] dark:text-[#0073E6] uppercase">
                      Hackathon Squads
                    </span>
                    <span className="text-[#0073E6] font-semibold">Starts in 3 days</span>
                  </div>

                  <div className="space-y-0.5">
                    <h4 className="font-bold text-[14.5px] text-[#1F1F1F] dark:text-[#FFFFFF]">
                      Autonomous Agent Protocols Hackathon
                    </h4>
                    <p className="text-[12px] text-[#383838] dark:text-[#D1D5DB] leading-relaxed">
                      Squad #14 needs 1 Go / Systems engineer to build an agent consensus heartbeat engine.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#727272] dark:text-[#727272]">Squad: 3/4 Members</span>
                    <span className="text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold">Stack: Go &bull; Docker</span>
                  </div>

                  <Link
                    href="/community"
                    className="w-full py-2 rounded-lg border border-[#0B0E14] text-[#1F1F1F] dark:border-[#0073E6] dark:text-[#0073E6] text-[12px] font-semibold hover:bg-[#0B0E14] hover:text-[#FFFFFF] dark:hover:bg-[#0073E6] dark:hover:text-[#1F1F1F] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Request to Join Squad #14</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}

              {/* Community Challenge: Daily Code Teardown: Compact */}
              {(activeFilter === "all" || activeFilter === "challenges") && (
                <div className="p-4 sm:p-4.5 rounded-xl bg-white dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] space-y-2.5 shadow-xs">
                  <div className="flex items-center justify-between text-[10.5px] font-mono">
                    <span className="px-2 py-0.2 rounded-md bg-[#0073E6]/15 text-[#0073E6] dark:text-[#38bdf8] font-bold uppercase">
                      Daily Challenge
                    </span>
                    <span className="text-[#727272] dark:text-[#727272]">#142 Solved Today</span>
                  </div>

                  <h4 className="font-bold text-[14px] text-[#1F1F1F] dark:text-[#FFFFFF]">
                    Identify race condition in lock-free CAS loop
                  </h4>

                  <div className="p-2.5 rounded-lg bg-[#0B0E14] text-[#FFFFFF] font-mono text-[11px] leading-relaxed border border-[#232D3F]">
                    <code>{`while (!head.compare_exchange_weak(old_h, new_h)) {\n  // What if old_h was freed concurrently?\n}`}</code>
                  </div>

                  {casChallengeSolved ? (
                    <div className="p-2.5 rounded-lg bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#0073E6] text-[11.5px] space-y-0.5">
                      <div className="flex items-center gap-1 font-bold text-[#0073E6] dark:text-[#38bdf8] font-mono text-[11px]">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>VERIFIED: ABA Problem Mitigated</span>
                      </div>
                      <p className="text-[#383838] dark:text-[#D1D5DB] text-[11px]">
                        Mitigated by Hazard Pointers or Tagged Pointers to guarantee pointer reuse safety.
                      </p>
                    </div>
                  ) : null}

                  <div className="flex items-center justify-between text-[11px] font-mono pt-0.5 text-[#727272] dark:text-[#727272]">
                    <span>Hint: ABA Hazard Pointers</span>
                    <button
                      onClick={() => setCasChallengeSolved(!casChallengeSolved)}
                      className="text-[#1F1F1F] dark:text-[#0073E6] font-bold hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <span>{casChallengeSolved ? "Hide Analysis" : "Solve in Sandbox"}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* Ethical Policy Note: Compact Single Strip */}
          <div className="p-3 rounded-xl bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] flex items-center gap-2.5 text-[11.5px] font-mono text-[#1F1F1F] dark:text-[#D1D5DB]">
            <ShieldCheck className="w-4 h-4 text-[#0073E6] shrink-0" />
            <span>
              Transparent Platform Policy: ASCI showcases authentic peer technical reviews, scheduled workshops, and verified challenge submissions with zero fabricated testimonials.
            </span>
          </div>

        </div>

      </div>
    </section>
  )
}
