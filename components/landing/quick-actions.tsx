"use client"

import React from "react"
import Link from "next/link"
import {
  PlayCircle,
  BookOpen,
  Terminal,
  Layers,
  Trophy,
  Briefcase,
  ArrowRight,
} from "lucide-react"

interface QuickActionItem {
  id: string
  title: string
  description: string
  href: string
  icon: React.ElementType
  badge?: string
  accentColor: string
  badgeBg: string
}

const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: "continue",
    title: "Continue Learning",
    description: "Resume your active syllabus & sandboxes",
    href: "/courses",
    icon: PlayCircle,
    badge: "In Progress",
    accentColor: "text-[#0D6EFD]",
    badgeBg: "bg-[#0D6EFD]/10 text-[#0D6EFD]",
  },
  {
    id: "courses",
    title: "Explore Courses",
    description: "47+ modular syllabi in Java, Go, Rust & AI",
    href: "/courses",
    icon: BookOpen,
    badge: "47 Syllabi",
    accentColor: "text-[#1C49C2]",
    badgeBg: "bg-[#DEEDFC] text-[#1C49C2]",
  },
  {
    id: "dsa",
    title: "Practice DSA",
    description: "474+ Striver A2Z and Blind 75 challenges",
    href: "/dsa",
    icon: Terminal,
    badge: "474 Problems",
    accentColor: "text-[#0D6EFD]",
    badgeBg: "bg-[#0D6EFD]/15 text-[#0D6EFD]",
  },
  {
    id: "projects",
    title: "Build a Project",
    description: "Production capstones with verified repo diffs",
    href: "/courses#capstones",
    icon: Layers,
    badge: "Production",
    accentColor: "text-[#1C49C2]",
    badgeBg: "bg-[#DEEDFC] text-[#1C49C2]",
  },
  {
    id: "hackathons",
    title: "Find a Hackathon",
    description: "National HackSprint with ₹15,00,000 live pool",
    href: "/competitions",
    icon: Trophy,
    badge: "₹15L Live",
    accentColor: "text-[#F59E0B]",
    badgeBg: "bg-[#F59E0B]/15 text-[#F59E0B]",
  },
  {
    id: "internship",
    title: "Find an Internship",
    description: "Tier-1 engineering roles with Top 5% Pass",
    href: "/career",
    icon: Briefcase,
    badge: "Fast-Track",
    accentColor: "text-[#0D6EFD]",
    badgeBg: "bg-[#DEEDFC] text-[#0D6EFD]",
  },
]

export function LandingQuickActions() {
  return (
    <section className="py-10 sm:py-12 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
        
        {/* Compact Utility Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E2E8F0]/80">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#0D6EFD]" />
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0F172A]">
              Start with what you need.
            </h2>
          </div>
          <span className="text-xs font-mono text-[#64748B]">
            Platform Utility Layer • Instant Jump Routes
          </span>
        </div>

        {/* 6 Compact Product Utility Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.id}
                href={action.href}
                className="group p-3.5 rounded-2xl bg-[#FAF8FF] hover:bg-white border border-[#E2E8F0] hover:border-[#0D6EFD] transition-all duration-150 flex flex-col justify-between shadow-2xs hover:shadow-xs active:scale-[0.98] cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD] focus-visible:ring-offset-2"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                      <Icon className={`w-4 h-4 ${action.accentColor}`} />
                    </div>
                    {action.badge && (
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${action.badgeBg}`}>
                        {action.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-[#0F172A] group-hover:text-[#1C49C2] transition-colors leading-snug">
                      {action.title}
                    </h3>
                    <p className="text-[11px] text-[#64748B] mt-0.5 leading-relaxed line-clamp-2">
                      {action.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 mt-2 border-t border-[#E2E8F0]/60 flex items-center justify-between text-[11px] font-mono text-[#64748B] group-hover:text-[#0D6EFD] transition-colors">
                  <span>Open</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
