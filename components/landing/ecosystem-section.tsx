"use client"

import React, { useState } from "react"
import Link from "next/link"
import { BookOpen, Terminal, Layers, Trophy, Briefcase, Award, ArrowRight } from "lucide-react"

const MODULES = [
  {
    id: "learn",
    title: "LEARN",
    subtitle: "Structured courses and learning paths.",
    desc: "From Python and Java 21 to Distributed Systems and Next.js 16. Modular syllabi broken into 15-minute lessons with embedded compiler sandboxes.",
    href: "/courses",
    badge: "47+ Roadmaps",
    preview: (
      <div className="p-3 rounded-xl bg-[#F6F3F2] dark:bg-slate-800 text-xs space-y-1.5 font-mono">
        <div className="flex justify-between text-[#64748B] dark:text-slate-400">
          <span>Java 21 LTS Masterclass</span>
          <span className="text-[#0D6EFD] font-bold">Mod 3/8</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-white dark:bg-slate-700 overflow-hidden">
          <div className="h-full bg-[#0D6EFD] w-[65%]" />
        </div>
      </div>
    ),
  },
  {
    id: "practice",
    title: "PRACTICE",
    subtitle: "Interactive DSA and coding environments.",
    desc: "474 Striver A2Z and Blind 75 problems. Real-time testcases, Big-O profiler, and CallStack visualizer ensuring you master space-time complexities.",
    href: "/dsa",
    badge: "474 Problems",
    preview: (
      <div className="p-3 rounded-xl bg-[#0F172A] text-slate-200 text-xs font-mono space-y-1">
        <div className="flex justify-between text-[11px] text-slate-400">
          <span>TwoPointer.java</span>
          <span className="text-[#0D6EFD]">Passed (18ms)</span>
        </div>
        <div className="text-[11px] text-slate-300">
          left, right := 0, len(nums)-1
        </div>
      </div>
    ),
  },
  {
    id: "build",
    title: "BUILD",
    subtitle: "Real-world projects and simulations.",
    desc: "Ship production microservices, lock-free allocators, and multimodal agent pipelines with automated peer and automated code review.",
    href: "/courses",
    badge: "Production Capstones",
    preview: (
      <div className="p-3 rounded-xl bg-[#F6F3F2] dark:bg-slate-800 text-xs space-y-1.5">
        <div className="flex items-center justify-between font-bold text-[#0F172A] dark:text-white">
          <span>Raft Distributed Store</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#0D6EFD]/15 text-[#0D6EFD] font-mono">Verified Repo</span>
        </div>
        <p className="text-[11px] text-[#64748B] dark:text-slate-400">Go • Split-Brain Tolerance • Docker</p>
      </div>
    ),
  },
  {
    id: "compete",
    title: "COMPETE",
    subtitle: "Hackathons, challenges and competitions.",
    desc: "Compete in ASCI National Engineering HackSprints with ₹15,00,000 prize pools. Automated collegiate teammate matchmaking across IITs, BITS, and NITs.",
    href: "/competitions",
    badge: "₹15L Live Pool",
    preview: (
      <div className="p-3 rounded-xl bg-gradient-to-r from-[#0D6EFD]/10 to-[#1C49C2]/15 border border-[#0D6EFD]/20 text-xs space-y-1">
        <div className="flex justify-between items-center">
          <span className="font-bold text-[#0D6EFD]">National HackSprint &apos;26</span>
          <span className="text-[10px] text-[#E11D48] font-bold font-mono">06d : 14h</span>
        </div>
        <p className="text-[11px] text-[#64748B] dark:text-slate-400">28,450+ Coders Registered</p>
      </div>
    ),
  },
  {
    id: "career",
    title: "CAREER",
    subtitle: "Jobs, internships, resumes and interviews.",
    desc: "Clear the 30-min DSA Diagnostic to earn the Top 5% Talent Badge and skip HR screening at Google, Gravit, Razorpay, and CRED.",
    href: "/career",
    badge: "₹45 LPA Top Grant",
    preview: (
      <div className="p-3 rounded-xl bg-[#F6F3F2] dark:bg-slate-800 text-xs space-y-1">
        <div className="flex justify-between items-center">
          <span className="font-bold text-[#0F172A] dark:text-white">Career Readiness Score</span>
          <span className="font-bold text-[#0D6EFD] font-mono">82%</span>
        </div>
        <p className="text-[11px] text-[#64748B] dark:text-slate-400">FAANG ATS Resume Score: 94%</p>
      </div>
    ),
  },
  {
    id: "prove",
    title: "PROVE",
    subtitle: "Certificates, projects and verifiable achievements.",
    desc: "Every milestone mints an ISO/IEC 17024 on-chain verifiable credential co-signed by Gravit Systems with immutable SHA-256 ledger hashes.",
    href: "/certificates",
    badge: "ISO/IEC 17024",
    preview: (
      <div className="p-3 rounded-xl bg-[#F6F3F2] dark:bg-slate-800 text-xs font-mono space-y-1">
        <div className="flex justify-between text-[11px] text-[#0D6EFD] font-bold">
          <span>GRV-ASCI-2026-X89F</span>
          <span className="text-[#0D6EFD]">Confirmed</span>
        </div>
        <p className="text-[10px] text-[#64748B] dark:text-slate-400">Block #18,924,102 (QR Verifiable)</p>
      </div>
    ),
  },
]

export function LandingEcosystemSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section className="py-20 sm:py-28 bg-[#FBF9F8] dark:bg-[#0B0F17]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] dark:bg-[#0D6EFD]/20 text-[#0D6EFD] text-xs font-mono font-bold uppercase tracking-wider">
            UNIFIED TALENT PLATFORM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
            One platform. Your entire engineering journey.
          </h2>
          <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-300 leading-relaxed font-normal">
            Stop juggling 5 disconnected tools. ASCI integrates coursework, problem sheets, AI mentoring, team hackathons, and placement verification into one seamless workflow.
          </p>
        </div>

        {/* 6 Clean Visual Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((m) => {
            const isHovered = hoveredId === m.id
            return (
              <div
                key={m.id}
                onMouseEnter={() => setHoveredId(m.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`rounded-3xl p-6 sm:p-7 bg-white dark:bg-slate-900 border transition-all duration-200 flex flex-col justify-between ${
                  isHovered
                    ? "border-[#0D6EFD] shadow-[0_8px_24px_rgba(0,115,230,0.08)] -translate-y-1"
                    : "border-[#E2E8F0] dark:border-slate-800 shadow-2xs"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold tracking-wider text-[#0D6EFD]">
                      {m.title}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F6F3F2] dark:bg-slate-800 text-[#0F172A] dark:text-slate-300 font-mono font-bold">
                      {m.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                      {m.subtitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mt-2 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>

                  {/* Interactive Micro Preview */}
                  <div className="pt-2">
                    {m.preview}
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between">
                  <Link
                    href={m.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D6EFD] hover:text-[#1C49C2] transition-colors"
                  >
                    <span>Open {m.title.toLowerCase()}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
