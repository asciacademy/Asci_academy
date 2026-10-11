import React from "react"
import Link from "next/link"
import { ArrowRight, Brain, Code2, Database, Globe, Cloud, GitBranch } from "lucide-react"

export interface CuratedTrack {
  title: string
  shortLabel: string
  description: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge: string
}

export const CURATED_TRACKS: CuratedTrack[] = [
  {
    title: "AI & Machine Learning",
    shortLabel: "AI/ML",
    description: "LLMs, neural networks, Python pipelines, and agentic workflows.",
    href: "/courses?category=AI+%26+ML",
    icon: Brain,
    badge: "Track 1",
  },
  {
    title: "Software Engineering",
    shortLabel: "Core Eng",
    description: "Language fundamentals, architecture, systems design, and craft.",
    href: "/courses?category=Programming",
    icon: Code2,
    badge: "Track 2",
  },
  {
    title: "Data Structures & Algorithms",
    shortLabel: "DSA Arena",
    description: "Arrays, trees, graphs, dynamic programming, and interview patterns.",
    href: "/dsa",
    icon: GitBranch,
    badge: "Track 3",
  },
  {
    title: "Full-Stack Web Development",
    shortLabel: "Web Dev",
    description: "React, Next.js, Node.js, TypeScript, and modern frontend systems.",
    href: "/courses?category=Web+Development",
    icon: Globe,
    badge: "Track 4",
  },
  {
    title: "Cloud & DevOps Engineering",
    shortLabel: "DevOps",
    description: "Docker, Kubernetes, CI/CD pipelines, and cloud infrastructure.",
    href: "/courses?category=Git+%26+DevOps",
    icon: Cloud,
    badge: "Track 5",
  },
  {
    title: "Data Science & Analytics",
    shortLabel: "Data",
    description: "SQL data warehousing, statistical analysis, and data engineering.",
    href: "/courses?category=Data+Science",
    icon: Database,
    badge: "Track 6",
  },
]

export function CuratedTracksGrid() {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {CURATED_TRACKS.map((track) => {
        const Icon = track.icon
        return (
          <Link
            key={track.title}
            href={track.href}
            className="group flex flex-col justify-between rounded-2xl border border-[#E6E6E3] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#D0D0CB] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] text-[#171717] transition-colors group-hover:border-[#F05A00] group-hover:text-[#F05A00] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B74400] dark:text-[#FF9B6A]">
                  {track.badge}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-[#171717] transition-colors group-hover:text-[#F05A00] dark:text-white">
                {track.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-[#667085] dark:text-[#A7B0BF]">
                {track.description}
              </p>
            </div>
            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#171717] transition-colors group-hover:text-[#F05A00] dark:text-white dark:group-hover:text-[#FF9B6A]">
              <span>Explore track</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        )
      })}
    </div>
  )
}
