"use client"

import React from "react"
import Link from "next/link"
import {
  BookOpen,
  Terminal,
  Layers,
  Bot,
  Briefcase,
  Trophy,
  ArrowRight,
  Code2,
  Sparkles,
} from "lucide-react"
import { Container } from "@/components/foundation/container"

/**
 * ============================================================================
 * EXPLORE ASCI ECOSYSTEM (SECTION 04)
 * ============================================================================
 * 
 * Title: "Everything you need to grow as a developer"
 * 6 Core Asymmetrical Cards with mini previews & direct actions:
 * 1. Learning Paths (Beginner to Advanced)
 * 2. Practice Arena (474 curated problems, multi-language compiler)
 * 3. Projects (Real GitHub pull requests, CI/CD, architecture)
 * 4. AI Companion (Socratic hints, non-spoonfed guidance)
 * 5. Career (ATS resume, technical diagnostic, internships)
 * 6. Hackathons & Competitions (Weekly merit sprints, hackathons)
 */
const EXPLORE_ITEMS = [
  {
    id: "paths",
    icon: BookOpen,
    title: "Learning Paths",
    description: "Structured paths from beginner to advanced engineering.",
    preview: "12 Tracks • Fundamentals to Production",
    href: "/paths",
    accent: "text-[#0D6EFD] dark:text-[#38BDF8]",
    bg: "bg-[#0D6EFD]/10",
    badge: "Curriculum",
  },
  {
    id: "practice",
    icon: Terminal,
    title: "Practice Arena",
    description: "Coding problems, DSA and practical challenges with automated test suites.",
    preview: "474 Problems • 30+ Runtimes",
    href: "/practice",
    accent: "text-[#F59E0B]",
    bg: "bg-[#F59E0B]/10",
    badge: "Interactive",
  },
  {
    id: "projects",
    icon: Layers,
    title: "Projects",
    description: "Build real applications, full-stack systems, and portfolio projects.",
    preview: "Real GitHub PRs • Production Capstones",
    href: "/build",
    accent: "text-[#1C49C2] dark:text-[#60A5FA]",
    bg: "bg-[#1C49C2]/10",
    badge: "Portfolio",
  },
  {
    id: "ai-companion",
    icon: Bot,
    title: "AI Companion",
    description: "Get help understanding concepts, debugging, and learning with Axel.",
    preview: "Socratic Guidance • 24/7 Context",
    href: "/axel",
    accent: "text-[#0D6EFD] dark:text-[#38BDF8]",
    bg: "bg-[#0D6EFD]/10",
    badge: "Socratic Mentor",
  },
  {
    id: "career",
    icon: Briefcase,
    title: "Career",
    description: "Jobs, internships, resume ATS tools and interview preparation.",
    preview: "ATS Scoring • Fast-Track Hiring",
    href: "/career",
    accent: "text-[#F59E0B]",
    bg: "bg-[#F59E0B]/10",
    badge: "Opportunities",
  },
  {
    id: "competitions",
    icon: Trophy,
    title: "Hackathons & Competitions",
    description: "Discover opportunities, code jams, and challenge yourself on merit leaderboards.",
    preview: "Weekly Sprints • Collegiate Jams",
    href: "/community",
    accent: "text-[#F59E0B]",
    bg: "bg-[#F59E0B]/10",
    badge: "Compete",
  },
] as const

export function ExploreGrid() {
  return (
    <section
      id="explore-asci"
      aria-label="Everything you need to grow as a developer"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F]"
    >
      <Container size="standard">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#38BDF8] text-xs font-mono font-bold uppercase tracking-wider">
            <span>PLATFORM ECOSYSTEM</span>
          </div>

          <h2 className="font-sans font-bold text-2xl sm:text-3xl lg:text-4xl text-[#151515] dark:text-[#EDEDED] tracking-tight">
            Everything you need to grow as a developer
          </h2>

          <p className="text-sm sm:text-[15.5px] text-[#666666] dark:text-[#94A3B8] leading-relaxed">
            Pick where you want to start — each area connects directly to your learning, practice, projects, and career progression.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {EXPLORE_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group relative p-6 rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] hover:border-[#0D6EFD]/40 dark:hover:border-[#38BDF8]/40 transition-all duration-200 shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)] hover:-translate-y-1 motion-reduce:hover:translate-y-0 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Bar: Icon + Category Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-[10px] ${item.bg} flex items-center justify-center transition-transform group-hover:scale-105 motion-reduce:transform-none`}
                    >
                      <Icon className={`w-5 h-5 ${item.accent}`} />
                    </div>

                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626] text-[#777777] dark:text-[#94A3B8]">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className="font-sans font-bold text-[16.5px] text-[#151515] dark:text-[#EDEDED] group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Mini Preview Strip */}
                  <div className="p-2.5 rounded-[8px] bg-[#F7F7F5] dark:bg-[#0E131D] border border-[#EBEBE7] dark:border-[#1E2638] text-[11.5px] font-mono text-[#555555] dark:text-[#94A3B8]">
                    {item.preview}
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="mt-5 pt-3.5 border-t border-[#F0F0EE] dark:border-[#1E2638] flex items-center justify-between text-xs font-semibold text-[#0D6EFD] dark:text-[#38BDF8] group-hover:text-[#0B5ED7]">
                  <span>Explore {item.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                </div>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
