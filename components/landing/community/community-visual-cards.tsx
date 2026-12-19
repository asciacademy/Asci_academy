"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Trophy, Calendar, Code2, Users, Sparkles } from "lucide-react"

interface CommunityCardItem {
  id: string
  category: string
  title: string
  description: string
  actionLabel: string
  href: string
  badgeText: string
  icon: React.ReactNode
}

const COMMUNITY_CARDS: CommunityCardItem[] = [
  {
    id: "hackathon",
    category: "48-Hour Hackathon",
    title: "Weekend Sprint: Build a Local-First Tool",
    description: "Build something great. 48 hours to design, code, and deploy an offline-first utility with peer pairing.",
    actionLabel: "Join Next Challenge",
    href: "/community/hackathons",
    badgeText: "Starting Friday",
    icon: <Trophy className="w-4 h-4 text-[#F59E0B]" />,
  },
  {
    id: "challenge",
    category: "Coding Challenge",
    title: "Weekly Algorithm: DAG Cycle Detection",
    description: "Implement Kahn's topological sort BFS and Tarjan's DFS for a real package manager dependency resolver.",
    actionLabel: "Solve Challenge",
    href: "/community/challenges",
    badgeText: "Live Challenge",
    icon: <Code2 className="w-4 h-4 text-[#0D6EFD]" />,
  },
  {
    id: "event",
    category: "Live Architecture Event",
    title: "Sunday Peer Code Jam: Sockets & Streams",
    description: "Live screen teardowns, buffer backpressure handling, and code review pairing with cohort peers.",
    actionLabel: "Reserve Seat",
    href: "/community/events",
    badgeText: "Sunday 16:00 UTC",
    icon: <Calendar className="w-4 h-4 text-[#38BDF8]" />,
  },
  {
    id: "leaderboard",
    category: "Builder Leaderboard",
    title: "Active Cohort Builders This Week",
    description: "Track PR merges, chaos test benchmarks, and capstone progress across all active academy cohorts.",
    actionLabel: "View Leaderboard",
    href: "/community/leaderboard",
    badgeText: "Updated Live",
    icon: <Users className="w-4 h-4 text-[#F59E0B]" />,
  },
]

/**
 * Compact Community & Challenges Visual Cards
 * Small image/icon-driven cards as specified in Phase 7.
 * Example: [ Hackathon visual ] Build something great. Join the next challenge →
 * Zero green tokens. Strict Obsidian, Pearl, Sapphire & Gold palette.
 */
export function CommunityVisualCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {COMMUNITY_CARDS.map((card) => (
        <div
          key={card.id}
          className="group flex flex-col justify-between rounded-[14px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#0D6EFD]/40 dark:hover:border-[#38BDF8]/40 hover:shadow-[0_6px_20px_rgba(0,0,0,0.04)] select-none"
        >
          <div className="space-y-3">
            {/* Visual Icon & Badge Bar */}
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-[8px] bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626] flex items-center justify-center">
                {card.icon}
              </div>
              <span className="text-[10px] font-mono font-medium text-[#0D6EFD] dark:text-[#38BDF8] bg-[#0D6EFD]/10 px-2 py-0.5 rounded-full">
                {card.badgeText}
              </span>
            </div>

            {/* Category & Title */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8A8A]">
                {card.category}
              </span>
              <h4 className="font-sans font-bold text-[15px] sm:text-[16px] text-[#151515] dark:text-[#EDEDED] leading-snug group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors">
                {card.title}
              </h4>
            </div>

            {/* Compact Description */}
            <p className="font-sans text-[12px] leading-relaxed text-[#666666] dark:text-[#94A3B8]">
              {card.description}
            </p>
          </div>

          {/* Action Link */}
          <div className="pt-3 mt-3 border-t border-[#E7E7E3] dark:border-[#232D3F]">
            <Link
              href={card.href}
              className="inline-flex items-center gap-1 text-[12px] font-sans font-medium text-[#151515] dark:text-[#EDEDED] group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors"
            >
              <span>{card.actionLabel}</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}
