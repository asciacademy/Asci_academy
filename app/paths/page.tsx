"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { Compass, Search, ChevronRight, Sparkles, BookOpen } from "lucide-react"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciFooter } from "@/components/landing/asci-footer"
import { LearningPathCard } from "@/components/cards/learning-path-card"
import { EmptyState } from "@/components/ui/state-system"
import { LEARNING_PATHS } from "@/lib/learning-paths-data"

const DIFFICULTY_TABS = ["All", "Beginner", "Intermediate", "Advanced"] as const

export default function LearningPathsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All")

  const filteredPaths = useMemo(() => {
    return LEARNING_PATHS.filter((path) => {
      const matchesSearch =
        path.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        path.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        path.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesDifficulty =
        selectedDifficulty === "All" || path.difficulty === selectedDifficulty

      return matchesSearch && matchesDifficulty
    })
  }, [searchQuery, selectedDifficulty])

  return (
    <div className="min-h-screen bg-[#FDFDFC] dark:bg-[#0B0E14] text-[#151515] dark:text-[#EDEDED] flex flex-col justify-between selection:bg-[#0073E6]/20 selection:text-[#0073E6]">
      {/* Global Minimal Navigation */}
      <AsciNavbar />

      <main className="flex-1 py-10 sm:py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#8A8A8A] font-mono">
            <Link href="/" className="hover:text-[#151515] dark:hover:text-[#EDEDED] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-[#151515] dark:text-[#EDEDED] font-semibold">Learning Paths</span>
          </nav>

          {/* Editorial Header & Search */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E7E7E3] dark:border-[#232D3F] pb-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626] text-[11px] font-mono font-semibold text-[#0073E6] dark:text-[#38BDF8]">
                <Compass className="h-3.5 w-3.5" />
                <span>FIRST-CLASS CAREER TRACKS</span>
              </div>
              <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#151515] dark:text-[#EDEDED] leading-tight">
                Structured Engineering Tracks
              </h1>
              <p className="text-[15px] sm:text-[16px] text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                Step-by-step career tracks designed to build verified engineering capability — from syntax fundamentals to distributed production systems.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80 shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A8A8A] pointer-events-none" />
              <input
                type="text"
                placeholder="Search tracks, roles, skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-[9px] border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] text-[#151515] dark:text-[#EDEDED] text-xs placeholder:text-[#8A8A8A] focus:outline-hidden focus:ring-2 focus:ring-[#0073E6]/30 focus:border-[#0073E6] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all"
              />
            </div>
          </div>

          {/* Difficulty Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {DIFFICULTY_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedDifficulty(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedDifficulty === tab
                    ? "bg-[#151515] dark:bg-white text-white dark:text-[#0B0E14] shadow-xs"
                    : "bg-[#F7F7F5] dark:bg-[#181818] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border border-[#E7E7E3] dark:border-[#262626]"
                }`}
              >
                {tab}
              </button>
            ))}
            <span className="text-xs font-mono text-[#8A8A8A] ml-auto hidden sm:inline">
              Showing {filteredPaths.length} tracks
            </span>
          </div>

          {/* Paths Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPaths.map((path) => (
              <LearningPathCard
                key={path.id}
                slug={path.slug}
                title={path.title}
                role={path.role}
                description={path.description}
                duration={path.duration}
                coursesCount={path.coursesCount}
                projectsCount={path.projectsCount}
                challengesCount={path.challengesCount}
                brand={path.brand}
                skills={path.skills}
                badge={path.difficulty}
              />
            ))}
          </div>

          {filteredPaths.length === 0 && (
            <EmptyState
              illustration="learning"
              title="No learning paths found"
              explanation="Try adjusting your search query or difficulty filter."
              action={{
                label: "Reset Filters",
                onClick: () => {
                  setSearchQuery("")
                  setSelectedDifficulty("All")
                },
              }}
            />
          )}
        </div>
      </main>

      {/* Global Minimal Footer */}
      <AsciFooter />
    </div>
  )
}
