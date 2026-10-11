"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import type { CurriculumCourse } from "@/lib/curriculum-data"

interface StitchCourseCatalogProps {
  initialCourses: CurriculumCourse[]
}

const DOMAIN_CHIPS = [
  { id: "all", label: "All Courses" },
  { id: "ai-ml", label: "AI & Machine Learning" },
  { id: "dsa", label: "Data Structures & Algorithms" },
  { id: "fullstack", label: "Web Development & Full Stack" },
  { id: "systems", label: "Programming (Python, C++, Java)" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "security", label: "Cybersecurity" },
]

export function StitchCourseCatalog({ initialCourses }: StitchCourseCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDomain, setSelectedDomain] = useState("all")
  const [selectedLevel, setSelectedLevel] = useState("all")
  const [accreditedOnly, setAccreditedOnly] = useState(false)
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([])

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const filteredCourses = useMemo(() => {
    return initialCourses.filter((course) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchTitle = course.title?.toLowerCase().includes(query)
        const matchDesc = course.description?.toLowerCase().includes(query)
        const matchTech = course.tools?.some((t: string) => t.toLowerCase().includes(query))
        if (!matchTitle && !matchDesc && !matchTech) return false
      }

      // Domain filter
      if (selectedDomain !== "all") {
        if (selectedDomain === "ai-ml" && !course.category?.includes("ai") && !course.category?.includes("ml")) return false
        if (selectedDomain === "dsa" && !course.category?.includes("dsa") && !course.title?.toLowerCase().includes("dsa")) return false
        if (selectedDomain === "fullstack" && !course.category?.includes("fullstack") && !course.category?.includes("web")) return false
        if (selectedDomain === "systems" && !course.category?.includes("systems") && !course.category?.includes("core")) return false
        if (selectedDomain === "cloud" && !course.category?.includes("cloud") && !course.category?.includes("devops")) return false
      }

      // Level filter
      if (selectedLevel !== "all") {
        if (course.level?.toLowerCase() !== selectedLevel) return false
      }

      if (accreditedOnly && !course.certificate) return false

      return true
    })
  }, [initialCourses, searchQuery, selectedDomain, selectedLevel, accreditedOnly])

  return (
    <div className="flex flex-col w-full pb-16 space-y-6 sm:space-y-8">
      {/* 1. Header Section with High-Density Overview */}
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Explore All Courses
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            Master software development, AI, data structures, and cloud computing with hands-on practice, video lessons, and verified certificates.
          </p>
        </div>

        {/* Search & Filter Ribbon */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 p-2 rounded-2xl bg-surface-container-lowest dark:bg-card border border-outline-variant/30">
          {/* Search input */}
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses (e.g., Python, Web Development, C++, DSA)..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-surface-container-low dark:bg-muted/40 text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary-container text-xs sm:text-sm"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-3 py-2 rounded-full bg-surface-container-low dark:bg-muted/40 text-on-surface text-xs font-medium focus:outline-none border-0 cursor-pointer"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner (Start Here)</option>
              <option value="intermediate">Intermediate (Build Projects)</option>
              <option value="advanced">Advanced (Mastery)</option>
            </select>

            <button
              type="button"
              onClick={() => setAccreditedOnly(!accreditedOnly)}
              className={`px-3 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                accreditedOnly
                  ? "bg-primary-container text-white"
                  : "bg-surface-container-low dark:bg-muted/40 text-on-surface hover:bg-surface-container"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>Free Certificate</span>
            </button>
          </div>
        </div>

        {/* Domain Track Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {DOMAIN_CHIPS.map((chip) => {
            const isActive = selectedDomain === chip.id
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setSelectedDomain(chip.id)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-primary-container text-white font-semibold"
                    : "bg-surface-container-lowest dark:bg-card hover:bg-surface-container-low text-on-surface-variant border border-outline-variant/30"
                }`}
              >
                {chip.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* 2. Featured Course Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#111111] text-white p-6 sm:p-8 lg:p-10 border border-white/10">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#F05A00] text-white text-xs font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">bolt</span>
                <span>Featured 2026 Bootcamp</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">terminal</span>
                <span>Interactive Code Practice</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                <span>Free Certificate</span>
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white leading-tight">
                Artificial Intelligence & Python: Build Smart Apps from Scratch
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed">
                A complete, beginner-friendly course that takes you from Python programming fundamentals to building smart, real-world AI applications with step-by-step guidance, code handbooks, and live exercises.
              </p>
            </div>

            {/* Feature Metric Badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-300">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#F05A00] text-[18px]">view_module</span>
                <span className="text-white">12 Structured Modules</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#F05A00] text-[18px]">terminal</span>
                <span className="text-white">48 Hands-on Exercises</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#F05A00] text-[18px]">menu_book</span>
                <span className="text-white">Downloadable PDF Notes</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/courses/ai-agents-specialization"
                className="px-6 py-2.5 rounded-full bg-[#F05A00] hover:bg-[#D95100] text-white text-xs font-bold transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">play_circle</span>
                <span>Start Learning Free</span>
              </Link>
              <Link
                href="/courses"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">description</span>
                <span>View Full Syllabus</span>
              </Link>
            </div>
          </div>

          {/* Course Highlight Stats Card */}
          <div className="lg:col-span-4 bg-white/5 p-5 rounded-2xl flex flex-col gap-3 text-white border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-gray-400 uppercase tracking-wider font-bold">
                Student Progress
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#F05A00]/20 text-[#F05A00] text-[11px] font-bold">
                Active Batch
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-300">Active Students</span>
              <span className="text-xl font-extrabold text-white">14,892</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-gray-400">Course Rating</span>
                <span className="text-[#F05A00] font-bold">⭐ 4.9 / 5.0</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-[#F05A00] rounded-full w-[96%]" />
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-white/5 flex items-center gap-2.5 mt-1 border border-white/5">
              <div className="w-8 h-8 rounded-full bg-[#F05A00]/20 text-[#F05A00] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">verified</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">Includes Verified Certificate</p>
                <p className="text-[11px] text-gray-400 truncate">Shareable on LinkedIn & Resumes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Content Area: Course Grid + Axel AI Daily Planner */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Primary Course Catalog (8 Columns on XL) */}
        <div className="xl:col-span-8 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-on-surface">Curated Engineering Tracks</h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-semibold">
                Showing {filteredCourses.length} Specializations
              </span>
            </div>
          </div>

          {/* Course Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCourses.slice(0, 10).map((course) => {
              const isBookmarked = bookmarkedIds.includes(course.id)
              return (
                <article
                  key={course.id}
                  className="bg-surface-container-lowest dark:bg-card rounded-2xl p-5 border border-outline-variant/30 transition-all flex flex-col justify-between group hover:-translate-y-0.5"
                >
                  <div className="space-y-3">
                    {/* Course Banner Image Mask */}
                    <div className="relative w-full h-36 rounded-xl overflow-hidden bg-surface-container-low">
                      {course.thumbnail_url ? (
                        <Image
                          src={course.thumbnail_url}
                          alt={course.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-tr from-primary/10 to-primary-container/20 flex items-center justify-center">
                          <span className="material-symbols-outlined text-[40px] text-primary/40">
                            terminal
                          </span>
                        </div>
                      )}

                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 dark:bg-card/90 backdrop-blur-md text-on-surface text-xs font-semibold">
                        {course.modules?.length || 12} Modules
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleBookmark(course.id)}
                        aria-label="Bookmark Course"
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface-container-lowest/90 dark:bg-card/90 backdrop-blur-md hover:bg-surface-container-lowest flex items-center justify-center text-on-surface-variant transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {isBookmarked ? "bookmark" : "bookmark_border"}
                        </span>
                      </button>
                    </div>

                    {/* Rating & Badge */}
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-secondary font-semibold">
                        <span className="material-symbols-outlined text-[16px] text-secondary-fixed-dim">
                          star
                        </span>
                        <span>{(course as any).rating || "4.9"}</span>
                        <span className="text-on-surface-variant font-normal">
                          ({((course as any).enrolledCount || 8200).toLocaleString()} learners)
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
                        {course.certificate ? "Free Certificate" : "Hands-On Lab"}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                        {course.title}
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-1 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                    </div>
                  </div>

                  {/* Footer CTAs */}
                  <div className="pt-4 mt-3 border-t border-outline-variant/30 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 text-primary font-bold">
                        <span className="material-symbols-outlined text-[16px]">stars</span>
                        <span>+{ (course as any).xpReward || (course.lessons * 25) || 450} XP</span>
                      </span>
                      <span className="text-on-surface-variant font-medium">
                        {course.duration_hours ? `${course.duration_hours}h` : course.weeks || "Self-Paced"} • {course.level || "Intermediate"}
                      </span>
                    </div>

                    <Link
                      href={`/courses/${course.id}`}
                      className="w-full py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1 mt-1"
                    >
                      <span>Enroll Free</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Curriculum Roadmap Banner */}
          <div className="bg-surface-container-low dark:bg-muted/40 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-outline-variant/30">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[24px]">account_tree</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-on-surface">
                  Need a custom university or corporate path?
                </h4>
                <p className="text-xs text-on-surface-variant">
                  Map entire semester syllabi to industry-certified ASCI modules with automated grading.
                </p>
              </div>
            </div>
            <Link
              href="/about"
              className="shrink-0 px-5 py-2 rounded-full bg-surface-container-lowest dark:bg-card hover:bg-surface-container text-on-surface text-xs font-semibold transition-colors border border-outline-variant/30"
            >
              Explore Academic Map
            </Link>
          </div>
        </div>

        {/* Right Sidebar: Adaptive Study Schedule Widget (4 Columns on XL) */}
        <aside className="xl:col-span-4 flex flex-col gap-4">
          <div className="bg-surface-container-lowest dark:bg-card rounded-2xl p-5 sm:p-6 border border-outline-variant/30 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-on-surface">Daily Study Goal</h3>
                  <span className="text-[11px] text-[#F05A00] font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F05A00]" />
                    <span>Daily Practice</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted/40 flex flex-col gap-1.5 border border-outline-variant/20 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant font-medium">Target Role:</span>
                <span className="font-bold text-on-surface">Software & Web Developer</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant font-medium">Daily Target:</span>
                <span className="text-on-surface font-semibold">30 Minutes / Day</span>
              </div>
            </div>

            {/* Personalized Daily 30-Minute Schedule */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-on-surface">Today&apos;s 30-Min Plan</span>
                <span className="text-[11px] text-[#F05A00] font-semibold">Day 8 of 30</span>
              </div>

              {/* Routine items */}
              <div className="flex flex-col gap-2 mt-1">
                <div className="p-2.5 rounded-xl bg-surface-container-lowest dark:bg-card border border-outline-variant/20 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-[#F05A00] text-[18px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold line-through text-on-surface-variant">
                        10 Min: Python & Logic Practice
                      </span>
                      <span className="font-mono text-[10px] text-[#F05A00] font-bold">DONE</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant truncate">Course: Python Basics • Lesson 8</p>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-surface-container-lowest dark:bg-card border border-outline-variant/20 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                    radio_button_unchecked
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-on-surface">
                        15 Min: Building Web Pages
                      </span>
                      <span className="font-mono text-[10px] text-primary font-bold">NEXT</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant truncate">Course: Web Dev • Project 2</p>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-surface-container-lowest dark:bg-card border border-outline-variant/20 flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0 mt-0.5">
                    schedule
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-on-surface">
                        5 Min: Quick Notes & Review
                      </span>
                      <span className="font-mono text-[10px] text-on-surface-variant">PENDING</span>
                    </div>
                    <p className="text-[11px] text-on-surface-variant truncate">Key terms and cheatsheet review</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
