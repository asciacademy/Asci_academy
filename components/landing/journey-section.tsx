"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  BookOpen,
  Terminal,
  Layers,
  Trophy,
  ShieldCheck,
  Briefcase,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Bot,
  Zap,
  ChevronRight,
  Code2,
} from "lucide-react"

export interface JourneyStage {
  id: string
  step: string
  name: string
  shortLabel: string
  tagline: string
  desc: string
  color: string
  badge: string
  link: string
  linkText: string
  metrics: { label: string; value: string }[]
  deliverable: string
  previewType: "code" | "arena" | "project" | "hackathon" | "credential" | "job" | "growth"
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: "learn",
    step: "01",
    name: "LEARN",
    shortLabel: "01. Learn",
    tagline: "Master foundational concepts through sandboxed clarity.",
    desc: "Short-form, 15-minute modular lessons engineered around a continuous loop: theory concept → real incident trace → live compiler experiment. No 40-hour passive video drag.",
    color: "#0073E6",
    badge: "Interactive Curricula",
    link: "/courses",
    linkText: "Explore Courses & Syllabi",
    metrics: [
      { label: "Learning Roadmaps", value: "47+ Tracks" },
      { label: "Core CS Modules", value: "100% Free" },
      { label: "Avg Completion Rate", value: "84.2%" },
    ],
    deliverable: "Executable mental models in Java 21, Distributed Systems, Go, and AI Agent Architectures.",
    previewType: "code",
  },
  {
    id: "practice",
    step: "02",
    name: "PRACTICE",
    shortLabel: "02. Practice",
    tagline: "Transform concepts into muscle memory in the Algorithmic Arena.",
    desc: "474+ curated data structure and algorithm challenges structured across Striver A2Z and Blind 75 sheets. Get real-time Big-O telemetric verification and CallStack visualizations.",
    color: "#1C49C2",
    badge: "474+ Curated Challenges",
    link: "/dsa",
    linkText: "Launch DSA Arena",
    metrics: [
      { label: "Curated Problems", value: "474 Striver" },
      { label: "Telemetry Latency", value: "< 25ms" },
      { label: "Big-O Verification", value: "Automated" },
    ],
    deliverable: "Instinctive mastery of time-space invariants and edge-case handling for high-bar technical interviews.",
    previewType: "arena",
  },
  {
    id: "build",
    step: "03",
    name: "BUILD",
    shortLabel: "03. Build",
    tagline: "Ship production-grade systems that stand out in engineering reviews.",
    desc: "Move past toy todo apps. Build distributed Raft key-value stores, autonomous AST refactoring agent pipelines, and lock-free order books with containerized integration tests.",
    color: "#0073E6",
    badge: "Production Capstones",
    link: "#build",
    linkText: "View Featured Projects",
    metrics: [
      { label: "Production Capstones", value: "12 Systems" },
      { label: "Peer Code Reviews", value: "Staff Verified" },
      { label: "Docker Sandboxing", value: "Built-In" },
    ],
    deliverable: "Verified public GitHub repositories with CI test pipelines, benchmark suites, and architecture blueprints.",
    previewType: "project",
  },
  {
    id: "compete",
    step: "04",
    name: "COMPETE",
    shortLabel: "04. Compete",
    tagline: "Battle in national hackathons with collegiate teammate matchmaking.",
    desc: "Compete in ASCI National Engineering HackSprints with ₹15,00,000 cash grant pools. Automated teammate matchmaking pairs you with top student developers across IITs, BITS, and NITs.",
    color: "#0073E6",
    badge: "₹15L Live Pool",
    link: "/competitions",
    linkText: "Join National HackSprint",
    metrics: [
      { label: "Registered Hackers", value: "28,450+" },
      { label: "Participating Colleges", value: "320+ Inst." },
      { label: "Sponsor PPOs", value: "45 Direct Offers" },
    ],
    deliverable: "National leaderboard rank, cash grants, and fast-track pre-placement offers (PPOs) from hiring partners.",
    previewType: "hackathon",
  },
  {
    id: "prove",
    step: "05",
    name: "PROVE",
    shortLabel: "05. Prove",
    tagline: "Cryptographically verifiable credentials bound to real code diffs.",
    desc: "No easily photoshopped PDF certificates. Every ASCI credential is bound to an immutable cryptographic hash, verified GitHub commit diffs, and an exact proctored benchmark score.",
    color: "#7C3AED",
    badge: "ISO/IEC 17024 Standard",
    link: "#prove",
    linkText: "Inspect Credential Standard",
    metrics: [
      { label: "Security", value: "SHA-256 On-Chain" },
      { label: "Standard", value: "ISO/IEC 17024" },
      { label: "Employer Verification", value: "Instant 1-Click" },
    ],
    deliverable: "Shareable digital credential transcript with proctored percentile score, commit ledger, and QR validation.",
    previewType: "credential",
  },
  {
    id: "opportunities",
    step: "06",
    name: "DISCOVER OPPORTUNITIES",
    shortLabel: "06. Opportunities",
    tagline: "Direct hiring pipelines that bypass the resume black hole.",
    desc: "Clear our 30-minute proctored DSA Diagnostic to earn the Top 5% Talent Pass. Skip HR resume filters and land direct first-round technical interviews at Google, Gravit, Razorpay, CRED, and Uber.",
    color: "#0073E6",
    badge: "₹18L - ₹48L Roles",
    link: "#opportunities",
    linkText: "Browse Engineering Roles",
    metrics: [
      { label: "Avg Starting CTC", value: "₹24.8 LPA" },
      { label: "Interview Fast-Track", value: "Top 5% Bypass" },
      { label: "Partner Companies", value: "48+ Tech Teams" },
    ],
    deliverable: "Direct interview invitations with verified skill badges attached directly to your profile.",
    previewType: "job",
  },
  {
    id: "grow",
    step: "07",
    name: "GROW",
    shortLabel: "07. Grow",
    tagline: "A lifelong collegiate guild for continuous craft compounding.",
    desc: "High-growth software engineering is a team sport. Join collegiate study rooms, attend private AMAs with senior staff engineers, and access verified tech salary intelligence.",
    color: "#F59E0B",
    badge: "Alumni Guild & AMAs",
    link: "/community",
    linkText: "Enter Community Guild",
    metrics: [
      { label: "Collegiate Guilds", value: "140+ Campus Pods" },
      { label: "Senior Staff AMAs", value: "Bi-Weekly" },
      { label: "Readiness Index", value: "82% Benchmark" },
    ],
    deliverable: "Ongoing peer code reviews, senior engineering mentorship, and compounding career trajectory.",
    previewType: "growth",
  },
]

export function LandingJourneySection() {
  const [activeStageId, setActiveStageId] = useState<string>("learn")

  const currentStage =
    JOURNEY_STAGES.find((s) => s.id === activeStageId) || JOURNEY_STAGES[0]

  return (
    <section
      id="journey"
      className="py-20 sm:py-28 bg-[#FAF8FF] dark:bg-[#0B0F17] border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] dark:bg-[#0073E6]/20 text-[#0073E6] text-xs font-mono font-bold uppercase tracking-wider">
            THE DYNAMIC MOMENTUM PATHWAY
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
            Seven stages. One continuous engineering momentum.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed font-normal">
            We broke down how world-class engineers actually develop. Every step in ASCI directly unlocks the next: from your first lines of code to production-grade proof, national competition, and top-tier placement.
          </p>
        </div>

        {/* 7-Stage Horizontal Stepper Ribbon */}
        <div className="overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 shadow-2xs min-w-max">
            {JOURNEY_STAGES.map((stage) => {
              const isActive = stage.id === activeStageId
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer active:scale-95 focus-visible:ring-2 focus-visible:ring-[#0073E6] outline-none ${
                    isActive
                      ? "bg-[#0073E6] text-white shadow-xs"
                      : "text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F2F3FF] dark:hover:bg-slate-800"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#F2F3FF] dark:bg-slate-800 text-[#64748B] dark:text-slate-400"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span>{stage.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Stage Deep-Dive Card */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 shadow-[0_8px_30px_rgba(28,73,194,0.06)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.3)] p-6 sm:p-10 relative overflow-hidden">
          {/* Subtle Ambient Backlight Glow */}
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none"
            style={{ backgroundColor: currentStage.color }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* LEFT: Stage Information & Outcomes (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-sm font-bold px-2.5 py-0.5 rounded-full bg-[#DEEDFC] dark:bg-[#0073E6]/20 text-[#0073E6]">
                    STAGE {currentStage.step} OF 07
                  </span>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#F2F3FF] dark:bg-slate-800 text-[#475569] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-700">
                    {currentStage.badge}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight">
                  {currentStage.tagline}
                </h3>

                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
                  {currentStage.desc}
                </p>
              </div>

              {/* Tangible Deliverable Banner */}
              <div className="p-4 rounded-xl bg-[#F2F3FF]/70 dark:bg-slate-800/60 border border-[#E2E8F0] dark:border-slate-700/60 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#0073E6]">
                  <CheckCircle2 className="w-4 h-4 text-[#0073E6]" />
                  <span>PROVABLE OUTPUT FROM THIS STAGE:</span>
                </div>
                <p className="text-xs text-[#0F172A] dark:text-slate-200 font-medium leading-relaxed pl-5">
                  {currentStage.deliverable}
                </p>
              </div>

              {/* 3 Metric Badges */}
              <div className="grid grid-cols-3 gap-3">
                {currentStage.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-[#FAF8FF] dark:bg-slate-800/50 border border-[#E2E8F0] dark:border-slate-700/60 text-center"
                  >
                    <span className="text-base sm:text-lg font-black text-[#0F172A] dark:text-white block font-mono">
                      {m.value}
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-[#64748B] dark:text-slate-400 font-medium">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Link
                  href={currentStage.link}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0073E6] hover:bg-[#1C49C2] text-white text-xs sm:text-sm font-bold transition-all shadow-[0_2px_8px_rgba(0,115,230,0.25)] hover:shadow-[0_4px_14px_rgba(0,115,230,0.35)] active:scale-95 focus-visible:ring-2 focus-visible:ring-[#0073E6] outline-none"
                >
                  <span>{currentStage.linkText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* RIGHT: Live Visual Representation of this stage (6 cols) */}
            <div className="lg:col-span-6 rounded-2xl bg-[#0F172A] border border-slate-800 p-5 sm:p-6 text-white shadow-inner font-mono text-xs overflow-hidden">
              {currentStage.id === "learn" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-white font-bold">
                      <BookOpen className="w-4 h-4 text-[#0073E6]" />
                      Lesson 3.2: Raft Term Transitions
                    </span>
                    <span className="text-[#0073E6]">Sandboxed REPL Active</span>
                  </div>
                  <pre className="text-slate-300 text-[11px] leading-relaxed overflow-x-auto bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                    <code>{`// 15-minute micro-lesson sandbox
type Role uint8
const (
    Follower Role = iota
    Candidate
    Leader
)

func (rf *Raft) startElection() {
    rf.role = Candidate
    rf.currentTerm += 1
    rf.votedFor = rf.me
    // Broadcast RequestVote RPCs to all peers
}`}</code>
                  </pre>
                  <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
                    <span>Target Concept: Raft Quorum</span>
                    <span className="text-[#0073E6] font-bold">O(1) Memory</span>
                  </div>
                </div>
              )}

              {currentStage.id === "practice" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-white font-bold">
                      <Terminal className="w-4 h-4 text-[#0073E6]" />
                      Striver A2Z #146: LRU Cache
                    </span>
                    <span className="text-[#0073E6]">Passed (18ms)</span>
                  </div>
                  <pre className="text-slate-300 text-[11px] leading-relaxed overflow-x-auto bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                    <code>{`class LRUCache {
    unordered_map<int, Node*> map;
    Node *head, *tail;
public:
    int get(int key) {
        if (!map.count(key)) return -1;
        touch(map[key]); // Move to MRU head in O(1)
        return map[key]->val;
    }
};`}</code>
                  </pre>
                  <div className="flex items-center justify-between pt-1 text-[11px]">
                    <span className="text-slate-400">Complexity: Time O(1) • Space O(N)</span>
                    <span className="text-[#0073E6] font-bold">474/474 Automated Suites</span>
                  </div>
                </div>
              )}

              {currentStage.id === "build" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-white font-bold">
                      <Layers className="w-4 h-4 text-[#0073E6]" />
                      repo: autonomous-ast-refactor
                    </span>
                    <span className="text-[#0073E6]">CI Build Passing</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-[11px]">
                    <div className="flex justify-between text-slate-300">
                      <span>Docker Containerization</span>
                      <span className="text-sky-400">Verified</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Tree-sitter AST Syntax Engine</span>
                      <span className="text-sky-400">Zero Hallucination</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Staff Code Review Approval</span>
                      <span className="text-[#0073E6]">Approved</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400 italic">
                    *Every build capstone requires automated unit tests, benchmarks, and a README architecture specification.
                  </div>
                </div>
              )}

              {currentStage.id === "compete" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-white font-bold">
                      <Trophy className="w-4 h-4 text-[#0073E6]" />
                      National HackSprint &apos;26 Arena
                    </span>
                    <span className="text-rose-400 font-bold">06d : 14h : 32s</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-lg font-bold text-white block">₹15L</span>
                      <span className="text-[10px] text-slate-400">Prize Pool</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-lg font-bold text-[#0073E6] block">28.4K</span>
                      <span className="text-[10px] text-slate-400">Coders</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-lg font-bold text-[#0073E6] block">48</span>
                      <span className="text-[10px] text-slate-400">Sponsors</span>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#0073E6]/10 border border-[#0073E6]/30 text-[11px] text-[#0073E6] text-center font-bold">
                    Automated Matchmaking active across IITs, BITS, and NITs
                  </div>
                </div>
              )}

              {currentStage.id === "prove" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-white font-bold">
                      <ShieldCheck className="w-4 h-4 text-[#7C3AED]" />
                      ISO/IEC 17024 Credential
                    </span>
                    <span className="text-sky-400">Immutable SHA-256</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-[11px]">
                    <div className="text-slate-400 text-[10px]">VERIFIED HASH:</div>
                    <code className="text-[#7C3AED] text-[10px] break-all block">
                      0x8f2d9c417e29a34b0198cae49213876d7281f9b
                    </code>
                    <div className="flex justify-between pt-1 border-t border-slate-800 text-slate-300">
                      <span>Proctored Percentile:</span>
                      <span className="text-white font-bold">98.4th Percentile</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Code Review Diff:</span>
                      <span className="text-sky-400 font-bold">47 Commits Passed</span>
                    </div>
                  </div>
                </div>
              )}

              {currentStage.id === "opportunities" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-white font-bold">
                      <Briefcase className="w-4 h-4 text-[#0073E6]" />
                      Direct Placement Gateway
                    </span>
                    <span className="text-[#0073E6]">Top 5% Pass Active</span>
                  </div>
                  <div className="space-y-2 text-[11px]">
                    {[
                      { company: "Gravit Systems", role: "Distributed Backend SWE", ctc: "₹36 LPA" },
                      { company: "Razorpay", role: "Platform Infrastructure SWE", ctc: "₹28 LPA" },
                      { company: "CRED", role: "Full Stack Engineer", ctc: "₹32 LPA" },
                    ].map((j) => (
                      <div
                        key={j.company}
                        className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between"
                      >
                        <div>
                          <span className="text-white font-bold block">{j.company}</span>
                          <span className="text-slate-400 text-[10px]">{j.role}</span>
                        </div>
                        <span className="font-mono text-[#0073E6] font-bold text-xs">{j.ctc}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    *Top 5% Diagnostic score automatically waives initial resume screening.
                  </div>
                </div>
              )}

              {currentStage.id === "grow" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-white font-bold">
                      <TrendingUp className="w-4 h-4 text-[#F59E0B]" />
                      Engineering Readiness Index
                    </span>
                    <span className="text-[#0073E6] font-bold">82% Verified</span>
                  </div>
                  <div className="space-y-2 text-[11px]">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                      <div className="flex justify-between text-slate-300">
                        <span>Upcoming Senior AMA:</span>
                        <span className="text-[#F59E0B]">This Saturday</span>
                      </div>
                      <p className="text-white font-bold text-xs">
                        &ldquo;Designing Fault-Tolerant Distributed Pipelines at Scale&rdquo;
                      </p>
                      <p className="text-slate-400 text-[10px]">
                        With Ex-Google L6 Staff Infrastructure Engineer
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                      <span className="text-white font-bold block">140+ Pods</span>
                      <span className="text-slate-400">Campus Study Groups</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                      <span className="text-sky-400 font-bold block">94% ATS</span>
                      <span className="text-slate-400">Resume Benchmark</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
