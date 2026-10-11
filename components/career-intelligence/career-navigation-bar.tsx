"use client"

import React from "react"
import Link from "next/link"
import {
  ShieldCheck,
  Compass,
  FileText,
  Target,
  Briefcase,
  TrendingUp,
  Sliders,
  Building2,
  GitBranch,
  Layers,
  ChevronRight,
  Sparkles,
} from "lucide-react"
import { useCareerIntelligenceStore, type CareerTabKey } from "@/lib/career-intelligence/system-store"

const NAV_TABS: { key: CareerTabKey; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string }[] = [
  { key: "overview", label: "Career Overview", icon: Compass },
  { key: "resume", label: "Resume Intelligence", icon: FileText, badge: "91" },
  { key: "jobs", label: "Job Match", icon: Target, badge: "12" },
  { key: "internships", label: "Internships", icon: Briefcase, badge: "8" },
  { key: "recommendations", label: "Recommendations", icon: Sliders, badge: "Top 3" },
  { key: "progress", label: "Career Progress", icon: TrendingUp },
  { key: "gap-map", label: "Skill Gap Map", icon: GitBranch },
  { key: "company-intel", label: "Company Intel", icon: Building2 },
]

export function CareerNavigationBar() {
  const { activeTab, setActiveTab, readiness } = useCareerIntelligenceStore()

  return (
    <div className="w-full border-b border-border/80 bg-card/60 backdrop-blur-md sticky top-[68px] z-30">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 py-3">
          {/* Top Title & Target Goal Status */}
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
              <Compass className="size-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-primary font-bold">
                  ASCI Career Intelligence
                </span>
                <span className="text-muted-foreground text-xs">•</span>
                <span className="text-xs font-semibold text-foreground">
                  Operating System
                </span>
              </div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1.5 mt-0.5">
                <span>Goal: <strong className="text-foreground">{readiness.targetRole}</strong></span>
              </div>
            </div>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-2 text-xs font-mono">
            <div className="px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary flex items-center gap-1.5">
              <span className="text-muted-foreground text-[10px]">Readiness:</span>
              <span className="font-bold">{readiness.overallScore}/100</span>
              <span className="text-[10px] text-primary/80">({readiness.monthlyChange >= 0 ? `+${readiness.monthlyChange}` : readiness.monthlyChange} mo)</span>
            </div>

            <Link
              href="/career/resume-analyzer"
              className="px-3 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all flex items-center gap-1"
            >
              <span>Resume Studio</span>
              <ChevronRight className="size-3" />
            </Link>
          </div>
        </div>

        {/* Tab Navigation Row */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none text-xs font-medium border-t border-border/40">
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.key
            const Icon = tab.icon
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all shrink-0 ${
                  isActive
                    ? "bg-primary/10 text-primary font-semibold border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Icon className="size-3.5" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      isActive
                        ? "bg-primary text-primary-foreground font-bold"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
