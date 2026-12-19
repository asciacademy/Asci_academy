"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Trophy, Clock, Users, ArrowRight, Award, Star, Flame, Medal, CheckCircle2 } from "lucide-react"

type DivisionKey = "div1" | "div2" | "div3" | "div4"

interface LeaderboardUser {
  rank: number
  name: string
  handle: string
  rating: number
  stars: number
  college: string
  problemsSolved: number
  division: DivisionKey
}

const LEADERBOARD_DATA: Record<DivisionKey, LeaderboardUser[]> = {
  div1: [
    { rank: 1, name: "Arjun Verma", handle: "@averma_99", rating: 2480, stars: 7, college: "IIT Bombay", problemsSolved: 462, division: "div1" },
    { rank: 2, name: "Priya Nair", handle: "@pnair_code", rating: 2390, stars: 6, college: "IIIT Hyderabad", problemsSolved: 440, division: "div1" },
    { rank: 3, name: "Rohan Kulkarni", handle: "@rohan_k", rating: 2315, stars: 6, college: "BITS Pilani", problemsSolved: 428, division: "div1" },
    { rank: 4, name: "Sneha Reddy", handle: "@sneha_r", rating: 2240, stars: 6, college: "NIT Trichy", problemsSolved: 412, division: "div1" },
    { rank: 5, name: "Devansh Singh", handle: "@dev_singh", rating: 2190, stars: 6, college: "DTU Delhi", problemsSolved: 395, division: "div1" },
  ],
  div2: [
    { rank: 1, name: "Kavya Sharma", handle: "@kavyasharma", rating: 1980, stars: 5, college: "IIT Delhi", problemsSolved: 380, division: "div2" },
    { rank: 2, name: "Aditya Mehta", handle: "@aditya_m", rating: 1920, stars: 5, college: "NIT Warangal", problemsSolved: 365, division: "div2" },
    { rank: 3, name: "Ritika Roy", handle: "@ritika_r", rating: 1870, stars: 5, college: "Jadavpur Univ", problemsSolved: 350, division: "div2" },
    { rank: 4, name: "Manish Joshi", handle: "@mjoshi", rating: 1810, stars: 5, college: "VIT Vellore", problemsSolved: 342, division: "div2" },
    { rank: 5, name: "Ananya Sen", handle: "@ananya_s", rating: 1760, stars: 4, college: "IIT Roorkee", problemsSolved: 330, division: "div2" },
  ],
  div3: [
    { rank: 1, name: "Tanmay Das", handle: "@tanmay_d", rating: 1590, stars: 3, college: "Thapar Univ", problemsSolved: 290, division: "div3" },
    { rank: 2, name: "Neha Gupta", handle: "@neha_g", rating: 1540, stars: 3, college: "SRM Chennai", problemsSolved: 275, division: "div3" },
    { rank: 3, name: "Kunal Bansal", handle: "@kbansal", rating: 1510, stars: 3, college: "Manipal Univ", problemsSolved: 260, division: "div3" },
    { rank: 4, name: "Pooja Hegde", handle: "@phegde", rating: 1475, stars: 3, college: "RVCE Bangalore", problemsSolved: 245, division: "div3" },
    { rank: 5, name: "Siddharth Jain", handle: "@sid_jain", rating: 1430, stars: 3, college: "PES Univ", problemsSolved: 230, division: "div3" },
  ],
  div4: [
    { rank: 1, name: "Akash Patel", handle: "@akash_p", rating: 1380, stars: 2, college: "KIIT Bhubaneswar", problemsSolved: 190, division: "div4" },
    { rank: 2, name: "Simran Kaur", handle: "@simran_k", rating: 1320, stars: 2, college: "Amity Noida", problemsSolved: 175, division: "div4" },
    { rank: 3, name: "Varun Ghosh", handle: "@vghosh", rating: 1260, stars: 2, college: "Shiv Nadar Univ", problemsSolved: 160, division: "div4" },
    { rank: 4, name: "Isha Mathur", handle: "@imathur", rating: 1190, stars: 1, college: "BMSCE Bangalore", problemsSolved: 145, division: "div4" },
    { rank: 5, name: "Rahul Soni", handle: "@rsoni", rating: 1110, stars: 1, college: "MSIT Delhi", problemsSolved: 130, division: "div4" },
  ],
}

export function ContestsAndLeaderboard() {
  const [activeDivision, setActiveDivision] = useState<DivisionKey>("div1")
  const currentLeaderboard = LEADERBOARD_DATA[activeDivision]

  return (
    <section aria-labelledby="contests-heading" className="w-full space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0D6EFD] uppercase tracking-wider mb-1">
            <Trophy className="w-3.5 h-3.5" />
            <span>COMPETE &amp; CLIMB LEADERBOARDS</span>
          </div>
          <h2
            id="contests-heading"
            className="text-2xl sm:text-[32px] font-bold font-sans text-[#112C4D] dark:text-white tracking-tight"
          >
            Weekly rated contests. Benchmark against 14k+ coders.
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#555555] dark:text-[#94A3B8] max-w-md font-sans">
          Four competitive divisions ensure you face problems calibrated precisely to your current rating tier.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ==============================================================
            LEFT 7 COLS: Active & Upcoming Contests Cards (Unstop Styling)
        ============================================================== */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1C1C1C] dark:text-white">
              Upcoming &amp; Live Contests
            </h3>
            <Link href="/competitions" className="text-xs font-mono text-[#0D6EFD] hover:underline">
              View Calendar
            </Link>
          </div>

          {/* Contest Card 1 (Live Now) */}
          <div className="p-5 rounded-[14px] border border-[#DEEDFC] dark:border-[#0D6EFD]/30 bg-white dark:bg-[#111722] shadow-card hover:shadow-card-hover transition-all relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0D6EFD]/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F2F8FE] dark:bg-[#0D6EFD]/20 border border-[#DEEDFC] dark:border-[#0D6EFD]/40 text-[#0D6EFD] font-mono text-[10px] font-bold uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD] animate-ping" />
                    LIVE NOW
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">Round 184</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-[#1C1C1C] dark:text-white font-sans group-hover:text-[#0D6EFD] transition-colors">
                  ASCI Starters Round 184 (Rated for Div 2, 3, 4)
                </h4>
                <p className="text-xs text-[#555555] dark:text-[#94A3B8] leading-relaxed">
                  6 algorithmic challenges across 2 hours. Penalty of 10 minutes per wrong submission.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4 text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0D6EFD]" />
                  <span>Ends in: <strong className="text-[#0D6EFD] dark:text-[#60A5FA]">02h 45m</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#64748B]" />
                  <span>5,482 Enrolled</span>
                </div>
              </div>

              <Link
                href="/competitions"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white font-semibold text-xs transition-colors shadow-xs"
              >
                <span>Enter Contest</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Contest Card 2 (Upcoming Weekend) */}
          <div className="p-5 rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] shadow-card hover:shadow-card-hover group hover:border-[#0D6EFD]/40 transition-all">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B] dark:text-[#94A3B8] font-mono text-[10px] font-semibold">
                    STARTS SUN, 8:00 PM IST
                  </span>
                  <span className="text-[11px] font-mono text-[#0D6EFD] font-semibold">Rated for All Divisions</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-[#1C1C1C] dark:text-white font-sans group-hover:text-[#0D6EFD] transition-colors">
                  ASCI Grand Prix: Fall Invitational 2026
                </h4>
                <p className="text-xs text-[#555555] dark:text-[#94A3B8] leading-relaxed">
                  Premier 3-hour speed competition featuring problem setters from top tech engineering firms.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4 text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
                <div className="flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-[#FFC700]" />
                  <span>Prize Pool: <strong className="text-[#1C1C1C] dark:text-white">₹1,50,000</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#64748B]" />
                  <span>3,920 Registered</span>
                </div>
              </div>

              <Link
                href="/competitions"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#F2F8FE] dark:bg-[#0D6EFD]/10 border border-[#DEEDFC] dark:border-[#0D6EFD]/25 text-[#0D6EFD] dark:text-[#60A5FA] font-semibold text-xs hover:bg-[#0D6EFD] hover:text-white transition-colors"
              >
                <span>Register Free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* ==============================================================
            RIGHT 5 COLS: Global Division Leaderboard (Unstop Style)
        ============================================================== */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1C1C1C] dark:text-white">
              Global Leaderboard
            </h3>
            <span className="text-xs font-mono text-[#64748B]">Season 12</span>
          </div>

          <div className="rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] overflow-hidden shadow-card">
            {/* Division Switcher with Action Blue Active State */}
            <div className="grid grid-cols-4 bg-[#F6F8FA] dark:bg-[#0B131F] border-b border-[#E2E8F0] dark:border-[#1E293B] text-[11px] font-mono">
              {[
                { id: "div1", label: "Div 1 (2000+)" },
                { id: "div2", label: "Div 2 (1600+)" },
                { id: "div3", label: "Div 3 (1400+)" },
                { id: "div4", label: "Div 4 (<1400)" },
              ].map((div) => (
                <button
                  key={div.id}
                  onClick={() => setActiveDivision(div.id as DivisionKey)}
                  className={`py-2 text-center transition-colors cursor-pointer ${
                    activeDivision === div.id
                      ? "bg-white dark:bg-[#111722] text-[#0D6EFD] font-bold border-b-2 border-[#0D6EFD]"
                      : "text-[#64748B] hover:text-[#1C1C1C] dark:hover:text-white"
                  }`}
                >
                  {div.label.split(" ")[0]} {div.label.split(" ")[1]}
                </button>
              ))}
            </div>

            {/* Leaderboard Table Rows */}
            <div className="divide-y divide-[#E2E8F0]/80 dark:divide-[#1E293B]">
              {currentLeaderboard.map((user) => (
                <div
                  key={user.rank}
                  className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#F8FAFC] dark:hover:bg-[#162032] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold ${
                        user.rank === 1
                          ? "bg-[#FFC700] text-black shadow-xs"
                          : user.rank === 2
                          ? "bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white"
                          : user.rank === 3
                          ? "bg-[#D97706]/20 text-[#D97706]"
                          : "text-[#94A3B8]"
                      }`}
                    >
                      {user.rank}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-xs text-[#1C1C1C] dark:text-white">
                          {user.name}
                        </span>
                        <span className="text-[10px] font-mono text-[#94A3B8]">
                          {user.handle}
                        </span>
                      </div>
                      <div className="text-[10px] text-[#64748B] font-mono">
                        {user.college} · {user.problemsSolved} solved
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-[#0D6EFD] dark:text-[#60A5FA]">
                      {user.rating}
                    </div>
                    <div className="flex items-center justify-end gap-0.5 text-[9px] text-[#94A3B8]">
                      {Array.from({ length: Math.min(user.stars, 7) }).map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 fill-[#FFC700] text-[#FFC700]" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Row */}
            <div className="p-3 bg-[#F6F8FA] dark:bg-[#0B131F] border-t border-[#E2E8F0] dark:border-[#1E293B] text-center">
              <Link
                href="/community"
                className="text-xs font-mono font-semibold text-[#0D6EFD] hover:underline"
              >
                View Full Global Rating Standings →
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
