"use client"

import React from "react"
import Link from "next/link"
import { BookOpen, Code2, Trophy, Award, ArrowRight, CheckCircle2 } from "lucide-react"

interface PillarItem {
  key: string
  title: string
  eyebrow: string
  description: string
  metrics: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  highlights: string[]
  accentBadge: string
  iconBg: string
  iconColor: string
}

const PILLARS: PillarItem[] = [
  {
    key: "learn",
    title: "Prepare & Learn",
    eyebrow: "STRUCTURED ROADMAPS",
    description: "Curated learning paths covering foundational to advanced engineering. Learn Python, C++, Java, Next.js, and Distributed Systems.",
    metrics: "48+ Full Tracks · 1,200+ Modules",
    href: "/courses",
    icon: BookOpen,
    highlights: ["Interactive Code Sandboxes", "System Architecture Blueprints", "Interview Prep Kits"],
    accentBadge: "Beginner to Advanced",
    iconBg: "bg-[#F2F8FE] dark:bg-[#0073E6]/15 border-[#DEEDFC] dark:border-[#0073E6]/30",
    iconColor: "text-[#0073E6]",
  },
  {
    key: "practice",
    title: "Practice & Solve",
    eyebrow: "THE 474 DSA ARENA",
    description: "Master Data Structures & Algorithms with the complete Striver A2Z problem sheet. Sorted by difficulty, topics, and contest ratings.",
    metrics: "474 Problems · 5 Languages",
    href: "/dsa",
    icon: Code2,
    highlights: ["Instant In-Browser Compiler", "Comprehensive Edge Testcases", "Time & Space Complexity HUD"],
    accentBadge: "Rating 500 – 2400+",
    iconBg: "bg-[#FEF9F5] dark:bg-[#FA801C]/15 border-[#FEEEE1] dark:border-[#FA801C]/30",
    iconColor: "text-[#FA801C]",
  },
  {
    key: "compete",
    title: "Compete & Climb",
    eyebrow: "RATED CONTEST DIVISIONS",
    description: "Compete against thousands of student coders in weekly rated rounds. Climb from Division 4 to Division 1 and build your competitive rating.",
    metrics: "Weekly Rated Rounds · Div 1 to 4",
    href: "/competitions",
    icon: Trophy,
    highlights: ["Live Global Leaderboards", "ICPC-Style Timed Sprints", "Rating History Graphs"],
    accentBadge: "Live Every Wednesday & Sunday",
    iconBg: "bg-[#FFFBEF] dark:bg-[#FFC700]/15 border-[#FFF8DE] dark:border-[#FFC700]/30",
    iconColor: "text-[#D97706] dark:text-[#FFC700]",
  },
  {
    key: "certify",
    title: "Certify & Career",
    eyebrow: "OBJECTIVE PROOF OF SKILL",
    description: "Earn cryptographically signed skill certificates in Problem Solving, Python, and Full-Stack. Get directly matched to hiring companies.",
    metrics: "120+ Hiring Partners · Verifiable ID",
    href: "/career",
    icon: Award,
    highlights: ["Zero-Cheat Proctored Exams", "On-Chain / Registry Verifiable", "Direct Recruiter Referrals"],
    accentBadge: "100% Free Verification",
    iconBg: "bg-[#F7F5FE] dark:bg-[#6548EE]/15 border-[#EBE7FD] dark:border-[#6548EE]/30",
    iconColor: "text-[#6548EE]",
  },
]

export function CorePillarsGrid() {
  return (
    <section aria-labelledby="core-pillars-heading" className="w-full space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0073E6] uppercase tracking-wider mb-1">
            <span>THE 4 DEVELOPER PILLARS</span>
          </div>
          <h2
            id="core-pillars-heading"
            className="text-2xl sm:text-[32px] font-bold font-sans text-[#112C4D] dark:text-white tracking-tight"
          >
            How ASCI transforms student coders into top 1% engineers.
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#555555] dark:text-[#94A3B8] max-w-md font-sans">
          A coherent pipeline: study concepts, solve hundreds of problems, benchmark in rated contests, and prove competence to recruiters.
        </p>
      </div>

      {/* 4 Cards Grid with Unstop Shadow & Elevation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon
          return (
            <div
              key={pillar.key}
              className="group flex flex-col justify-between p-5 sm:p-6 rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] hover:border-[#0073E6]/60 shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="space-y-4">
                {/* Top Row: Icon + Badge */}
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-[9px] border flex items-center justify-center ${pillar.iconBg} ${pillar.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B] dark:text-[#94A3B8]">
                    {pillar.accentBadge}
                  </span>
                </div>

                {/* Eyebrow & Title */}
                <div>
                  <div className="text-[11px] font-mono font-bold text-[#0073E6] uppercase tracking-wider">
                    {pillar.eyebrow}
                  </div>
                  <h3 className="text-lg font-bold text-[#1C1C1C] dark:text-white mt-1 group-hover:text-[#0073E6] transition-colors font-sans">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#555555] dark:text-[#94A3B8] mt-1.5 leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </div>

                {/* Feature Bullet Points */}
                <ul className="space-y-1.5 pt-2 border-t border-[#E2E8F0]/80 dark:border-[#1E293B] text-[11px] font-mono text-[#555555] dark:text-[#94A3B8]">
                  {pillar.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0073E6] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Metric & Link */}
              <div className="pt-5 mt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold text-[#1C1C1C] dark:text-white">
                  {pillar.metrics}
                </span>

                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0073E6] group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
