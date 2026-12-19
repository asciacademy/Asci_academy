"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
  Database,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import {
  LANGUAGE_BRIDGE_CONFIGS,
  type ConceptTab,
  type CourseBridgeCard,
} from "@/lib/academy/lesson-bridge-data"

interface LessonCourseBridgeProps {
  languageSlug: string
  languageName: string
  currentLessonSlug: string
  courseHref?: string | null
}

const PYTHON_CURRICULUM_PARTS = [
  {
    part: "Part I",
    title: "Python Foundations & Core Mechanics",
    chapters: [
      { num: 1, title: "CPython Architecture & Name Bindings", active: true, tag: "Current Domain", href: "/courses/python/learn" },
      { num: 2, title: "Primitive Types, Small Int Cache & Mutability", href: "/courses/python/learn" },
      { num: 3, title: "Advanced Control Flow & Pattern Matching", href: "/courses/python/learn" },
      { num: 4, title: "High-Performance Collections & Slicing", href: "/courses/python/learn" },
      { num: 5, title: "Functions, Closures & Lexical Scopes", href: "/courses/python/learn" },
      { num: 6, title: "OOP Data Model & Magic Dunder Methods", href: "/courses/python/learn" },
      { num: 7, title: "Iterators, Generators & Memory Streaming", href: "/courses/python/learn" },
      { num: 8, title: "Robust Error Handling & Exception Hierarchies", href: "/courses/python/learn" },
    ],
  },
  {
    part: "Part II",
    title: "Advanced Architecture & Concurrency",
    chapters: [
      { num: 9, title: "Metaprogramming, Descriptors & Property Protocols", href: "/courses/python/learn" },
      { num: 10, title: "Context Managers & Resource Lifecycles (__enter__)", href: "/courses/python/learn" },
      { num: 11, title: "Asyncio Event Loops & Non-Blocking I/O", href: "/courses/python/learn" },
      { num: 12, title: "Concurrency: Threads, Processes & GIL Bypasses", href: "/courses/python/learn" },
      { num: 13, title: "Free-Threaded Python 3.13 (nogil) & MIMalloc", href: "/courses/python/learn" },
      { num: 14, title: "Profiling, Memory Optimization & Tracemalloc", href: "/courses/python/learn" },
      { num: 15, title: "Modern Packaging, Poetry & PyPI Publishing", href: "/courses/python/learn" },
      { num: 16, title: "Low-Level Sockets & Network Protocols", href: "/courses/python/learn" },
    ],
  },
  {
    part: "Part III",
    title: "Enterprise Production Systems",
    chapters: [
      { num: 17, title: "Production Microservices with FastAPI & Pydantic", href: "/courses/python/learn" },
      { num: 18, title: "High-Performance Databases with AsyncPG & SQLAlchemy", href: "/courses/python/learn" },
      { num: 19, title: "Event-Driven Architectures with Redis Streams", href: "/courses/python/learn" },
      { num: 20, title: "Enterprise Testing with Pytest & Testcontainers", href: "/courses/python/learn" },
      { num: 21, title: "Containerization & Docker Multi-Stage Optimization", href: "/courses/python/learn" },
      { num: 22, title: "Application Security, Cryptography & JWTs", href: "/courses/python/learn" },
      { num: 23, title: "Production CI/CD Pipelines & Static Analysis", href: "/courses/python/learn" },
      { num: 24, title: "Capstone: High-Throughput Trading API Gateway", href: "/courses/python/learn" },
    ],
  },
]

export function LessonCourseBridge({
  languageSlug,
  languageName,
  currentLessonSlug,
  courseHref,
}: LessonCourseBridgeProps) {
  const normalizedSlug = languageSlug.toLowerCase()
  const config = LANGUAGE_BRIDGE_CONFIGS[normalizedSlug] || LANGUAGE_BRIDGE_CONFIGS.python
  const isPython = normalizedSlug === "python"

  const [activeTabId, setActiveTabId] = useState(config.tabs[0]?.id || "tab-0")
  const [curriculumExpanded, setCurriculumExpanded] = useState(false)

  // Ensure active tab corresponds to the current language's tabs
  const activeTopic: ConceptTab =
    config.tabs.find((t) => t.id === activeTabId) || config.tabs[0]

  return (
    <section
      aria-labelledby="course-bridge-heading"
      className="space-y-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] sm:p-8"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0D6EFD] dark:bg-[#0D6EFD]/10 dark:text-[#60A5FA]">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D6EFD] dark:text-[#60A5FA]">
              Deep-Dive Curriculum & Career Tracks
            </span>
          </div>
          <h2 id="course-bridge-heading" className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
            Expand Beyond the Basics into Full Courses
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={courseHref || `/courses?language=${languageSlug}`}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:text-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white dark:hover:text-[#60A5FA]"
          >
            <span>Browse {languageName} Courses</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <p className="text-sm leading-7 text-[#667085] dark:text-[#A7B0BF]">
        {config.intro}
      </p>

      {/* Connected Courses Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {config.connectedCourses.map((course: CourseBridgeCard) => (
          <div
            key={course.title}
            className="group relative flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F5F9FF] p-6 transition-all duration-200 hover:border-[#0D6EFD]/40 hover:shadow-sm dark:border-[#232D3F] dark:bg-[#0B0E14]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold ${
                  course.isMasterTrack
                    ? "border border-[#BFDBFE] bg-[#EFF6FF] text-[#0D6EFD] dark:border-[#0D6EFD]/30 dark:bg-[#0D6EFD]/10 dark:text-[#60A5FA]"
                    : "border border-[#E2E8F0] bg-white text-[#0F172A] dark:border-[#232D3F] dark:bg-[#111722] dark:text-[#E2E8F0]"
                }`}>
                  {course.isMasterTrack ? (
                    <Cpu className="size-3" aria-hidden="true" />
                  ) : (
                    <Database className="size-3 text-[#0D6EFD]" aria-hidden="true" />
                  )}
                  {course.track}
                </span>
                <span className="font-mono text-xs text-[#8C95A6] dark:text-[#667085]">
                  {course.weeks} · {course.hours}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-[#0F172A] group-hover:text-[#0D6EFD] transition-colors dark:text-white">
                <Link href={course.href}>{course.title}</Link>
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#667085] dark:text-[#A7B0BF]">
                {course.description}
              </p>

              <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-3.5 dark:border-[#232D3F] dark:bg-[#111722]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D6EFD] dark:text-[#60A5FA]">
                  {course.directConnection}
                </p>
                <p className="mt-1 text-xs font-medium text-[#0F172A] dark:text-white">
                  {course.directConnectionDetail}
                </p>
                <p className="mt-1 text-[11px] text-[#667085] dark:text-[#A7B0BF]">
                  {course.directConnectionSub}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
              <Link
                href={course.learnHref}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0D6EFD] px-4 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#0B5ED7] active:scale-[0.98]"
              >
                <span>Jump into Course Curriculum</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={course.href}
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:text-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white"
              >
                Course Overview
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Architecture & System Mechanics Visualizer */}
      {config.tabs.length > 0 && (
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F5F9FF] p-5 dark:border-[#232D3F] dark:bg-[#0B0E14] sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D6EFD] dark:text-[#60A5FA]">
                Deep-Dive Technical Concept Explorer
              </p>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                {languageName} Systems Architecture & Memory Mechanics
              </h3>
            </div>
            <span className="font-mono text-xs text-[#8C95A6] dark:text-[#667085]">
              Interactive Preview
            </span>
          </div>

          {/* Concept Tabs */}
          <div className="mt-5 flex flex-wrap gap-2">
            {config.tabs.map((tab: ConceptTab) => {
              const isActive = tab.id === activeTopic.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`inline-flex min-h-10 items-center rounded-xl px-3.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#0F172A] text-white shadow-xs dark:bg-[#0D6EFD] dark:text-white"
                      : "bg-white text-[#667085] hover:bg-[#E2E8F0]/60 hover:text-[#0F172A] dark:bg-[#111722] dark:text-[#A7B0BF] dark:hover:bg-[#1A2230] dark:hover:text-white border border-[#E2E8F0] dark:border-[#232D3F]"
                  }`}
                >
                  {tab.title}
                </button>
              )
            })}
          </div>

          {/* Active Tab Content */}
          <div className="mt-5 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">{activeTopic.title}</h4>
              <p className="mt-1 text-xs text-[#667085] dark:text-[#A7B0BF]">{activeTopic.summary}</p>
            </div>

            {/* Architecture / Diagram Box */}
            <div className="rounded-xl border border-[#262626] bg-[#111111] p-4 text-white">
              <div className="mb-2 flex items-center justify-between border-b border-[#262626] pb-2 text-[11px] font-mono text-[#A7B0BF]">
                <span className="flex items-center gap-1.5 text-[#0D6EFD]">
                  <Terminal className="size-3.5" aria-hidden="true" />
                  Memory Visualizer & Contract
                </span>
                <span>ASCII Representation</span>
              </div>
              <pre
                tabIndex={0}
                className="overflow-x-auto font-mono text-xs leading-5 text-[#E2E8F0] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0D6EFD]"
              >
                {activeTopic.diagram}
              </pre>
            </div>

            <p className="text-xs leading-6 text-[#0F172A] dark:text-[#E2E8F0]">{activeTopic.explanation}</p>

            {/* Code Snippet */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 dark:border-[#232D3F] dark:bg-[#111722]">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#667085] dark:text-[#A7B0BF]">
                Production Code Demonstration
              </p>
              <pre
                tabIndex={0}
                className="overflow-x-auto rounded-lg bg-[#F5F9FF] p-3 font-mono text-xs leading-6 text-[#0F172A] dark:bg-[#0B0E14] dark:text-[#E2E8F0]"
              >
                <code>{activeTopic.codeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* 24-Chapter Full Course Syllabus Explorer (for Python) */}
      {isPython && (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D6EFD] dark:text-[#60A5FA]">
                Full Career Syllabus
              </p>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                Production Python Engineering — 24 Chapter Roadmap
              </h3>
              <p className="text-xs text-[#667085] dark:text-[#A7B0BF]">
                From your first variable to CPython internals, async event loops, and high-frequency trading gateways.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCurriculumExpanded(!curriculumExpanded)}
              className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] px-3.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:text-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white sm:self-auto"
            >
              <span>{curriculumExpanded ? "Collapse Roadmap" : "Expand All 24 Chapters"}</span>
              {curriculumExpanded ? (
                <ChevronUp className="size-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Curriculum Accordion / Grid */}
          <div className="mt-6 space-y-6">
            {PYTHON_CURRICULUM_PARTS.map((partBlock, pIdx) => {
              // Show only first part by default, or all if expanded
              if (!curriculumExpanded && pIdx > 0) return null
              return (
                <div key={partBlock.part} className="rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] p-4 dark:border-[#232D3F] dark:bg-[#0B0E14]">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5 dark:border-[#232D3F]">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#0D6EFD] dark:text-[#60A5FA]">
                        {partBlock.part}
                      </span>
                      <h4 className="text-sm font-bold text-[#0F172A] dark:text-white">{partBlock.title}</h4>
                    </div>
                    <span className="font-mono text-[11px] text-[#8C95A6] dark:text-[#667085]">
                      8 Chapters
                    </span>
                  </div>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {partBlock.chapters.map((ch) => (
                      <Link
                        key={ch.num}
                        href={ch.href}
                        className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border p-2.5 text-xs transition-colors ${
                          ch.active
                            ? "border-[#0D6EFD] bg-[#EFF6FF] font-semibold text-[#0F172A] dark:border-[#0D6EFD]/50 dark:bg-[#0D6EFD]/10 dark:text-white"
                            : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#CBD5E1] hover:text-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#111722] dark:text-[#E2E8F0] dark:hover:text-white"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="font-mono text-[11px] text-[#8C95A6] dark:text-[#667085]">
                            Ch {ch.num}
                          </span>
                          <span className="truncate">{ch.title}</span>
                        </div>
                        {ch.tag ? (
                          <span className="shrink-0 rounded bg-[#0D6EFD] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                            {ch.tag}
                          </span>
                        ) : (
                          <ArrowRight className="size-3 shrink-0 text-[#8C95A6]" aria-hidden="true" />
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {!curriculumExpanded && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setCurriculumExpanded(true)}
                className="text-xs font-semibold text-[#0D6EFD] hover:underline dark:text-[#60A5FA]"
              >
                + View remaining 16 chapters in Parts II & III (Concurrency, GIL, Microservices)
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
