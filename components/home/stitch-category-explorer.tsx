"use client"

import React from "react"
import Link from "next/link"

const PATHWAYS = [
  {
    title: "AI & Agents",
    subtitle: "LangGraph & RAG",
    href: "/courses?category=ai-ml",
    icon: "cognition",
    bgClass: "bg-primary-fixed/60 text-primary",
  },
  {
    title: "DSA Arena",
    subtitle: "RAM Inspector",
    href: "/dsa",
    icon: "terminal",
    bgClass: "bg-secondary-fixed/70 text-on-secondary-fixed",
  },
  {
    title: "Learn 2026",
    subtitle: "React 19 & Next 16",
    href: "/courses",
    icon: "code",
    bgClass: "bg-tertiary-fixed/60 text-on-tertiary-fixed",
  },
  {
    title: "Hackathons",
    subtitle: "₹25L Grants",
    href: "/competitions",
    icon: "emoji_events",
    bgClass: "bg-secondary-container text-on-secondary-container",
    highlight: true,
  },
  {
    title: "Capstones",
    subtitle: "Autonomous",
    href: "/build",
    icon: "deployed_code",
    bgClass: "bg-surface-container-high text-on-surface",
  },
  {
    title: "POTD",
    subtitle: "+150 XP Daily",
    href: "/dsa",
    icon: "local_fire_department",
    bgClass: "bg-error-container/70 text-error",
  },
  {
    title: "Mentorship",
    subtitle: "Mock Tech Calls",
    href: "/career",
    icon: "record_voice_over",
    bgClass: "bg-primary-fixed text-primary",
  },
  {
    title: "Certificates",
    subtitle: "Gravit & ASCI",
    href: "/certificates",
    icon: "workspace_premium",
    bgClass: "bg-tertiary-fixed-dim/40 text-tertiary",
  },
]

export function StitchCategoryExplorer() {
  return (
    <section className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-bold text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary-container text-[20px]">
            dashboard_customize
          </span>
          <span>Explore by Domain</span>
        </h2>
        <span className="text-xs text-on-surface-variant font-medium">
          8 High-Demand Pathways
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {PATHWAYS.map((p) => (
          <Link
            key={p.title}
            href={p.href}
            className="group flex flex-col items-center justify-center text-center p-3.5 rounded-2xl bg-surface-container-lowest dark:bg-card hover:bg-primary-fixed/20 shadow-xs transition-all hover:-translate-y-0.5 border border-outline-variant/20 hover:border-primary-container/40"
          >
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center ${p.bgClass} group-hover:scale-110 transition-transform shadow-xs`}
            >
              <span className="material-symbols-outlined text-[24px]">
                {p.icon}
              </span>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-on-surface mt-2.5 line-clamp-1">
              {p.title}
            </span>
            <span
              className={`text-[11px] line-clamp-1 ${
                p.highlight
                  ? "text-tertiary font-bold"
                  : "text-on-surface-variant"
              }`}
            >
              {p.subtitle}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
