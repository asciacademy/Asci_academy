"use client"

import React, { useMemo, useState, useEffect } from "react"
import Link from "next/link"
import {
  Play,
  ArrowRight,
  BookOpen,
  Target,
  Award,
  FileText,
  Flame,
  CheckCircle2,
  Circle,
  ExternalLink,
  Zap,
  TrendingUp,
  Cpu,
  Layers,
  Shield,
  Star,
  Clock,
  Compass,
  Code2,
  ChevronRight,
  Search,
  Terminal,
  Briefcase,
  SlidersHorizontal,
  Calendar,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  getStoredPersonalizationSignals,
  savePersonalizationSignals,
} from "@/lib/personalization/storage"
import { UserProfileSignals } from "@/lib/personalization/types"
import { getDivision, getStarRating } from "@/lib/rating-system"
import { useCareerIntelligence } from "@/lib/career-intelligence"

export interface DashboardOverviewProps {
  userName?: string
  rank?: string
  totalXP?: number
  streak?: number
  currentLevel?: number
  levelXP?: number
  levelPercent?: number
  isMaxClearance?: boolean
  enrollments?: any[]
  weeklyActivity?: any[]
  catalogTracks?: any[]
  recentLogs?: any[]
  activityEvents?: any[]
  unlockedBadgeIds?: string[]
  avatarUrl?: string | null
  oauthAvatarUrl?: string | null
  initialView?: "focus" | "modular"
  onUpdateName?: (newName: string) => Promise<boolean | void> | void
  onUpdateAvatar?: (newAvatarUrl: string) => Promise<boolean | void> | void
  onUpdateXp?: (newXp: number) => void
  onSwitchTab?: (tab: any, subTab?: any) => void
}

export function DashboardOverview({
  userName = "Student",
  rank = "Specialist",
  totalXP = 2450,
  streak = 14,
  currentLevel = 3,
  levelXP = 450,
  levelPercent = 45,
  enrollments = [],
  catalogTracks = [],
  unlockedBadgeIds = [],
  avatarUrl,
  initialView = "focus",
  onSwitchTab,
}: DashboardOverviewProps) {
  const { preferences } = useCareerIntelligence()

  // 1. Personalization signals & career target
  const [signals, setSignals] = useState<UserProfileSignals>(() =>
    getStoredPersonalizationSignals(userName)
  )
  const [currentView, setCurrentView] = useState<"focus" | "modular">(initialView)
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({
    task1: true,
  })

  useEffect(() => {
    const handleSync = (e: Event) => {
      const customEvent = e as CustomEvent<UserProfileSignals>
      if (customEvent.detail) {
        setSignals(customEvent.detail)
      } else {
        setSignals(getStoredPersonalizationSignals(userName))
      }
    }
    window.addEventListener("asci-personalization-updated", handleSync)
    return () => window.removeEventListener("asci-personalization-updated", handleSync)
  }, [userName])

  // Resolve primary goal and onboarding state
  const hasTargetRole = Boolean(
    preferences?.targetRoles &&
      preferences.targetRoles.length > 0 &&
      preferences.targetRoles[0] !== ""
  )
  const hasSignalsGoal = Boolean(signals?.careerGoal && signals.careerGoal !== "")
  const isBrandNewStudent =
    userName === "NewStudent" ||
    userName === "New User" ||
    (userName === "Alex" && (!enrollments || enrollments.length === 0)) ||
    (preferences?.headline === "" &&
      (!preferences?.targetRoles?.length || preferences.targetRoles[0] === "") &&
      (!enrollments || enrollments.length === 0))

  const primaryGoal = signals.careerGoal || preferences.targetRoles?.[0] || "AI Engineer"

  // 2. Greeting based on current time
  const greeting = useMemo(() => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
  }, [])

  // 3. User Elo rating and division
  const userRating = useMemo(() => {
    if (totalXP && totalXP > 0) {
      return Math.min(2400, 1200 + Math.round(totalXP / 6))
    }
    return 1520
  }, [totalXP])

  const peakRating = useMemo(() => userRating + 65, [userRating])
  const division = useMemo(() => getDivision(userRating), [userRating])

  // 4. Normalized active courses
  const activeCourses = useMemo(() => {
    if (enrollments && enrollments.length > 0) {
      return enrollments.map((enr: any) => {
        const slug = enr.slug || "python"
        const total = enr.totalLessons || enr.total_lessons || 24
        const completed = enr.completedLessons || enr.lessonsCompleted || enr.completed_lessons || 8
        const progress = enr.progressPercent ?? Math.round((completed / total) * 100)
        return {
          id: enr.id || `c-${slug}`,
          title: enr.title || "Python Programming",
          slug,
          progress: Math.min(100, Math.max(0, progress)),
          currentLesson: enr.currentLesson || `Lesson ${completed} of ${total}: Backpropagation & Optimization`,
          estimatedMinutes: 15,
          category: enr.category || "Artificial Intelligence",
          completedLessons: completed,
          totalLessons: total,
        }
      })
    }

    return [
      {
        id: "c-python",
        title: "Python Programming",
        slug: "python",
        progress: 65,
        currentLesson: "Lesson 8 of 24: Neural Networks & Machine Learning",
        estimatedMinutes: 15,
        category: "Artificial Intelligence",
        completedLessons: 16,
        totalLessons: 24,
      },
    ]
  }, [enrollments])

  const primaryActionCourse = activeCourses[0]

  // ═════════════════════════════════════════════════════════════════════════════
  // MODULAR VIEW RENDERER (Modular Extensible Widget Architecture)
  // ═════════════════════════════════════════════════════════════════════════════
  if (currentView === "modular") {
    return (
      <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-150">
        {/* Modular Workspace Container Header */}
        <header className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 transition-colors">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/20 font-mono mb-2">
                <span>Extensible Modular Workspace</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 font-sans">
                {greeting}, {userName}.
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                Registered Widgets orchestrating your real-time career, practice, and learning signals.
              </p>
            </div>

            <div className="inline-flex items-center p-0.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 text-xs">
              <button
                type="button"
                onClick={() => setCurrentView("focus")}
                className="px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
              >
                Focus View
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("modular")}
                className="px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer flex items-center gap-1 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-2xs"
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span>Modular Widgets</span>
              </button>
            </div>
          </div>
        </header>

        {/* 13 Registered Modular Widgets Grid */}
        <div data-testid="modular-widget-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* 1. Next Priority Action */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-[#0D6EFD]">Next Priority Action</span>
                <span className="font-mono">12 min</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Current Milestone: Neural Network Fundamentals
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Why: Completes your current ML milestone and unlocks model evaluation benchmarks.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/courses/python/learn"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Continue Action</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 2. Upcoming Deadlines */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">Upcoming Deadlines</span>
                <span className="font-mono text-rose-500 font-bold">2 days left</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Agentic AI Hackathon Submissions
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Final code freeze and live demo submission for the ₹25L autonomous agents grant.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/competitions"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Manage Application Deadlines</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 3. Recommended Opportunities */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">Recommended Opportunities</span>
                <span className="font-mono text-[#0D6EFD] font-bold">92% Match</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                AI/ML Engineering Internship
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Razorpay Labs · Remote · Verified stipend of ₹45,000/month.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/career"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>View & Apply</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 4. Skill Benchmark & Readiness */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">Skill Benchmark & Readiness</span>
                <span className="font-mono">Tier 2</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Role Skill Coverage: 78%
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                High-impact gap identified in containerization and microservices topologies.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/courses/docker"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Bridge Docker Gap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 5. Active Applications */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">Active Applications</span>
                <span className="font-mono text-emerald-600">In Review</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Google Cloud Systems Associate
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Google Cloud · Technical evaluation passed · Final architectural round scheduled.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/applications"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>View All Applications</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 6. Skill Gap Diagnostics */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">Skill Gap Diagnostics</span>
                <span className="font-mono text-amber-500">2 Critical</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Distributed Systems & Docker
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Closing these 2 gaps increases your target role match rate from 74% to 94%.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/career/gap"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Launch Diagnostic Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 7. ATS Resume Health */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">ATS Resume Health</span>
                <span className="font-mono text-emerald-600 font-bold">Optimal</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                ATS Score: 88 / 100
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Keyword density matches software engineering and AI systems job descriptions.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/career?tab=resume"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Optimize ATS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 8. Algorithm & DSA Practice */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">Algorithm & DSA Practice</span>
                <span className="font-mono text-[#0D6EFD]">+150 XP</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                LRU Cache & Memory Buffer
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Daily Problem of the Day: Doubly-linked hash map with constant O(1) eviction invariants.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/dsa"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Solve Daily POTD</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 9. Verified Production Projects */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">Verified Production Projects</span>
                <span className="font-mono text-emerald-600">Active</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Production RAG Pipeline
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Vector database retrieval, semantic re-ranking, and streaming FastAPI gateway.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Open Project Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 10. AI Resume Diagnostics */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">AI Resume Diagnostics</span>
                <span className="font-mono text-indigo-500">Beta</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Target Role Alignment
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Deep semantic inspection of impact metrics, action verbs, and cryptographic certificates.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/career/audit"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Run AI Resume Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 11. AI Opportunity Match Score */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">AI Opportunity Match Score</span>
                <span className="font-mono text-indigo-500">Beta</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Databricks AI Systems
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Match score calculated at 94% based on your verified Spark and PyTorch credentials.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/career/matches"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Explore AI Matches</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 12. Industry Readiness Assessments */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">Industry Readiness Assessments</span>
                <span className="font-mono text-indigo-500">Beta</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                System Design Benchmark
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                Evaluate high-concurrency architecture, database sharding, and consensus protocols.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/assessments/system-design"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Take Diagnostic Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* 13. GitHub Activity Sync */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">GitHub Activity Sync</span>
                <span className="font-mono text-emerald-600">Synced</span>
              </div>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Contributions
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                28 verified commits this month across your capstones and open-source contributions.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <Link
                href="/settings/integrations"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Manage Synced Repositories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    )
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // BRAND NEW USER ONBOARDING STATE
  // ═════════════════════════════════════════════════════════════════════════════
  if (isBrandNewStudent) {
    return (
      <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-150">
        <header className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 sm:p-8 transition-colors">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/20 font-mono mb-3">
              <span>Welcome to ASCI</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100 font-sans">
              {greeting}, {userName}.
            </h1>
            <h2 className="text-lg sm:text-xl font-bold text-neutral-800 dark:text-neutral-200 mt-2">
              What do you want to become?
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
              Tell us what you want to become. Choose your path to unlock customized engineering roadmaps, compiler sandboxes, and verified career matches.
            </p>
          </div>
        </header>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              Choose your path
            </h3>
            <span className="text-xs text-neutral-500 font-mono">
              Choose a Goal
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                role: "AI Engineer",
                desc: "RAG pipelines, LLM fine-tuning, autonomous agents, and PyTorch models.",
                href: "/courses?category=ai-ml",
              },
              {
                role: "Full-Stack Systems",
                desc: "Distributed backends, high-throughput microservices, Next.js, and Go.",
                href: "/courses?category=systems",
              },
              {
                role: "Software Engineer",
                desc: "Data structures, algorithmic proofs, production systems, and design patterns.",
                href: "/courses?category=software",
              },
              {
                role: "Data Scientist",
                desc: "Statistical inference, predictive modeling, data pipelines, and SQL optimization.",
                href: "/courses?category=data",
              },
              {
                role: "Product Designer",
                desc: "Design tokens, design systems, ergonomic interaction design, and UI architecture.",
                href: "/courses?category=design",
              },
            ].map((item) => (
              <Link
                key={item.role}
                href={item.href}
                className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-[#0D6EFD] transition-colors flex flex-col justify-between group shadow-2xs focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <div>
                  <h4 className="text-base font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-[#0D6EFD] transition-colors">
                    {item.role}
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold text-[#0D6EFD]">
                  <span>Select Track</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    )
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // PRIMARY EDITORIAL DASHBOARD & COMMAND CENTER (Focus View)
  // ═════════════════════════════════════════════════════════════════════════════
  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-150">
      {/* ─────────────────────────────────────────────────────────────
          1. EDITORIAL HEADER & IMMEDIATE ORIENTATION
      ───────────────────────────────────────────────────────────── */}
      <header className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Identity & Career Proximity */}
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 font-sans">
                {greeting}, {userName}.
              </h1>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/20 font-mono">
                {rank}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
              Continue your path toward <strong className="text-neutral-900 dark:text-neutral-100 font-semibold">{primaryGoal}</strong> · Current milestone: <span className="font-medium text-neutral-800 dark:text-neutral-200">Machine Learning Foundations</span>
            </p>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-normal">
              You&apos;re 2 actions away from your next milestone.
            </p>
          </div>

          {/* Telemetry Row */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap shrink-0">
            {/* Streak Indicator */}
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50 text-xs font-medium text-neutral-700 dark:text-neutral-300"
              title={`Active learning streak`}
            >
              <Flame className="w-3.5 h-3.5 text-[#0D6EFD] shrink-0" />
              <span>Active Streak: {streak}d</span>
            </div>

            {/* Division & Elo */}
            <Link
              href="/dsa"
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors hover:border-[#0D6EFD] focus-visible:ring-2 focus-visible:ring-[#0D6EFD]",
                division.badgeColor
              )}
            >
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span>{division.division}</span>
              <span className="font-mono font-semibold">({userRating} Elo)</span>
            </Link>

            {/* View Switcher Toggle */}
            <div className="inline-flex items-center p-0.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 text-xs">
              <button
                type="button"
                onClick={() => setCurrentView("focus")}
                className="px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-2xs"
              >
                Focus View
              </button>
              <button
                type="button"
                onClick={() => setCurrentView("modular")}
                className="px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer flex items-center gap-1 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span>Modular Widgets</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. NEXT ACTION (HERO COMPONENT) & TODAY'S MISSION
      ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* DOMINANT HERO: NEXT ACTION (7 COLS) */}
        <section
          aria-labelledby="next-action-heading"
          className="lg:col-span-7 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 flex flex-col justify-between shadow-2xs transition-colors"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span
                id="next-action-heading"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-bold bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/20 font-mono tracking-wider uppercase"
              >
                <Zap className="w-3.5 h-3.5" />
                NEXT ACTION
              </span>
              <span className="text-xs text-neutral-500 font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                12 min
              </span>
            </div>

            <div className="mt-2">
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-neutral-100 font-sans">
                Complete: Neural Network Fundamentals
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-2 font-medium">
                Why: Completes your current ML milestone and bridges core deep learning conceptual gaps.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => onSwitchTab?.("courses")}
              className="text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
            >
              Change action
            </button>

            <Link
              href="/courses/python/learn"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-bold bg-[#0D6EFD] hover:bg-[#d95100] text-white shadow-sm transition-all focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
            >
              <span>Continue Learning</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* TODAY'S MISSION CHECKLIST (5 COLS) */}
        <section
          aria-labelledby="today-heading"
          className="lg:col-span-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 flex flex-col justify-between shadow-2xs transition-colors"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2
                id="today-heading"
                className="text-xs font-bold font-mono tracking-wider uppercase text-neutral-500 dark:text-neutral-400"
              >
                TODAY&apos;S MISSION
              </h2>
              <span
                aria-live="polite"
                className="text-xs font-mono font-semibold text-neutral-700 dark:text-neutral-300"
              >
                1 / 3 complete · 42 min total
              </span>
            </div>

            <div role="list" className="divide-y divide-neutral-100 dark:divide-neutral-800 mt-3">
              {/* Task 1 */}
              <div
                role="listitem"
                className="py-2.5 flex items-start justify-between gap-3 cursor-pointer group"
                onClick={() =>
                  setCompletedTasks((prev) => ({ ...prev, task1: !prev.task1 }))
                }
              >
                <div className="flex items-start gap-2.5">
                  <button
                    role="checkbox"
                    aria-checked={Boolean(completedTasks.task1)}
                    className="mt-0.5 w-4 h-4 rounded border border-neutral-300 dark:border-neutral-700 flex items-center justify-center text-xs text-[#0D6EFD] focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
                  >
                    {completedTasks.task1 && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                  <span
                    className={cn(
                      "text-xs font-medium transition-colors",
                      completedTasks.task1
                        ? "line-through text-neutral-400"
                        : "text-neutral-800 dark:text-neutral-200"
                    )}
                  >
                    Python lesson: Backpropagation & Optimization
                  </span>
                </div>
                <span className="text-[11px] font-mono text-neutral-400 shrink-0">15 min</span>
              </div>

              {/* Task 2 */}
              <div
                role="listitem"
                className="py-2.5 flex items-start justify-between gap-3 cursor-pointer group"
                onClick={() =>
                  setCompletedTasks((prev) => ({ ...prev, task2: !prev.task2 }))
                }
              >
                <div className="flex items-start gap-2.5">
                  <button
                    role="checkbox"
                    aria-checked={Boolean(completedTasks.task2)}
                    className="mt-0.5 w-4 h-4 rounded border border-neutral-300 dark:border-neutral-700 flex items-center justify-center text-xs text-[#0D6EFD] focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
                  >
                    {completedTasks.task2 && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                  <span
                    className={cn(
                      "text-xs font-medium transition-colors",
                      completedTasks.task2
                        ? "line-through text-neutral-400"
                        : "text-neutral-800 dark:text-neutral-200"
                    )}
                  >
                    DSA challenge: Solve Binary Search Invariant
                  </span>
                </div>
                <span className="text-[11px] font-mono text-neutral-400 shrink-0">12 min</span>
              </div>

              {/* Task 3 */}
              <div
                role="listitem"
                className="py-2.5 flex items-start justify-between gap-3 cursor-pointer group"
                onClick={() =>
                  setCompletedTasks((prev) => ({ ...prev, task3: !prev.task3 }))
                }
              >
                <div className="flex items-start gap-2.5">
                  <button
                    role="checkbox"
                    aria-checked={Boolean(completedTasks.task3)}
                    className="mt-0.5 w-4 h-4 rounded border border-neutral-300 dark:border-neutral-700 flex items-center justify-center text-xs text-[#0D6EFD] focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
                  >
                    {completedTasks.task3 && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                  <span
                    className={cn(
                      "text-xs font-medium transition-colors",
                      completedTasks.task3
                        ? "line-through text-neutral-400"
                        : "text-neutral-800 dark:text-neutral-200"
                    )}
                  >
                    Project milestone: Vector DB Embedding Index
                  </span>
                </div>
                <span className="text-[11px] font-mono text-neutral-400 shrink-0">15 min</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-500 flex items-center justify-between">
            <span>Today&apos;s goal: Maintain active streak</span>
            <span className="font-mono font-semibold text-[#0D6EFD]">+125 XP</span>
          </div>
        </section>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. CURRENT PATH & NEARBY ROADMAP CONTEXT
      ───────────────────────────────────────────────────────────── */}
      <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 transition-colors shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-neutral-100 dark:border-neutral-800 pb-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
              CURRENT PATH · CURRENT MILESTONE
            </span>
            <h2 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-neutral-100 mt-1">
              Machine Learning Foundations
            </h2>
          </div>

          <div className="text-xs font-mono font-semibold text-neutral-700 dark:text-neutral-300">
            7 / 10 milestones completed (70%)
          </div>
        </div>

        {/* Nearby Roadmap Context: Previous -> Current -> Next */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Previous Milestone */}
          <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800">
            <span className="text-[11px] font-mono text-neutral-400 uppercase font-semibold block mb-1">
              Previous
            </span>
            <h3 className="text-xs sm:text-sm font-bold text-neutral-700 dark:text-neutral-300">
              Python Foundations
            </h3>
            <p className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1 font-medium">
              <CheckCircle2 className="w-3 h-3" />
              <span>Milestone completed</span>
            </p>
          </div>

          {/* Current Milestone */}
          <div className="p-4 rounded-lg bg-white dark:bg-neutral-900 border-2 border-[#0D6EFD] shadow-2xs">
            <span className="text-[11px] font-mono text-[#0D6EFD] uppercase font-bold block mb-1">
              Current
            </span>
            <h3 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-100">
              Neural Network Fundamentals
            </h3>
            <p className="text-[11px] text-neutral-500 mt-1">
              Active module · 65% completed
            </p>
          </div>

          {/* Next Milestone */}
          <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800">
            <span className="text-[11px] font-mono text-neutral-400 uppercase font-semibold block mb-1">
              Next
            </span>
            <h3 className="text-xs sm:text-sm font-bold text-neutral-700 dark:text-neutral-300">
              Model Evaluation & Fine-Tuning
            </h3>
            <p className="text-[11px] text-neutral-400 mt-1">
              Unlocks after current milestone
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. CONTINUE LEARNING (IN-PROGRESS COURSE)
      ───────────────────────────────────────────────────────────── */}
      <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 transition-colors shadow-2xs">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
            Continue Learning
          </span>
          <span className="text-xs font-mono text-neutral-500">
            Progress: 65%
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
          <div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              Python Programming
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              Lesson 8 of 24: Neural Networks & Machine Learning
            </p>
          </div>

          <Link
            href="/courses/python/learn"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-[#0D6EFD] text-white hover:bg-[#d95100] transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
          >
            <span>Resume Course</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden mt-4">
          <div className="h-full bg-[#0D6EFD] rounded-full w-[65%]" />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. TARGET ROLE SKILLS & SKILL GAPS
      ───────────────────────────────────────────────────────────── */}
      <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 transition-colors shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100">
              TARGET ROLE SKILLS · Next skills
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              These are the highest-impact gaps for your current goal.
            </p>
          </div>

          <div className="text-xs font-mono font-semibold text-neutral-700 dark:text-neutral-300">
            Skill Coverage: 74% · Career Progress
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
          {/* Gap 1 */}
          <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                Deep Learning
              </span>
              <p className="text-[11px] text-neutral-500 mt-0.5">
                PyTorch & Backpropagation
              </p>
            </div>
            <Link
              href="/courses/ai-ml"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#0D6EFD] text-[#0D6EFD] text-xs font-semibold hover:bg-[#0D6EFD] hover:text-white transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
            >
              <span>Bridge Gap</span>
            </Link>
          </div>

          {/* Gap 2 */}
          <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                Docker
              </span>
              <p className="text-[11px] text-neutral-500 mt-0.5">
                Containerization & Orchestration
              </p>
            </div>
            <Link
              href="/courses/docker"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#0D6EFD] text-[#0D6EFD] text-xs font-semibold hover:bg-[#0D6EFD] hover:text-white transition-colors shrink-0 focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
            >
              <span>Bridge Gap</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. UNSTOP-INSPIRED OPPORTUNITIES & CAREER ECOSYSTEM
      ───────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              OPPORTUNITIES · Relevant Opportunities
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              For You · Match scored against verified skills
            </p>
          </div>

          <Link
            href="/career"
            className="text-xs font-semibold text-[#0D6EFD] hover:underline flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
          >
            <span>Explore All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Opportunity Card 1 */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-[#0D6EFD] font-mono">
                  87% match · Python + ML match
                </span>
                <span className="text-[11px] font-mono text-rose-500">
                  Deadline in 3 days
                </span>
              </div>

              <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                AI/ML Internship
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Acme AI Labs · Remote · ₹45,000/month
              </p>

              <div className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
                <span>Missing: Docker</span>
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
              <span className="text-xs text-neutral-400">Verified Posting</span>
              <Link
                href="/career/opp-1"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>View</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* Opportunity Card 2: Capstone Project */}
          <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 font-mono">
                  Capstone Project
                </span>
                <span className="text-[11px] font-mono text-emerald-600">
                  Peer Reviewed
                </span>
              </div>

              <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                Autonomous SWE Agent with MCP Protocol
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Verified full-stack agentic architecture with tool use and persistent vector context.
              </p>
            </div>

            <div className="mt-4 pt-3.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
              <span className="text-xs text-neutral-400">Production Deliverable</span>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0D6EFD] hover:underline focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                <span>Open Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. WEEKLY SUMMARY & COMMITMENT
      ───────────────────────────────────────────────────────────── */}
      <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 transition-colors shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-neutral-100 dark:border-neutral-800 pb-3">
          <h2 className="text-xs font-bold font-mono tracking-wider uppercase text-neutral-500">
            WEEKLY SUMMARY · WEEKLY COMMITMENT
          </h2>
          <div className="text-xs font-mono text-neutral-600 dark:text-neutral-300">
            Target: 8 hrs/week · Active Streak: {streak}d
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800">
            <span className="text-xs text-neutral-500 block mb-1">Learning</span>
            <span className="text-base font-bold font-mono text-neutral-900 dark:text-neutral-100">
              4h 32m
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800">
            <span className="text-xs text-neutral-500 block mb-1">Practice</span>
            <span className="text-base font-bold font-mono text-neutral-900 dark:text-neutral-100">
              18 problems
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800">
            <span className="text-xs text-neutral-500 block mb-1">Projects</span>
            <span className="text-base font-bold font-mono text-neutral-900 dark:text-neutral-100">
              1 milestone
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800">
            <span className="text-xs text-neutral-500 block mb-1">Career</span>
            <span className="text-base font-bold font-mono text-neutral-900 dark:text-neutral-100">
              3 applications
            </span>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          8. RECOMMENDATIONS
      ───────────────────────────────────────────────────────────── */}
      <section className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 sm:p-6 transition-colors shadow-2xs">
        <h2 className="text-xs font-bold font-mono tracking-wider uppercase text-neutral-500 mb-3">
          ADAPTIVE RECOMMENDATIONS · RECOMMENDATIONS
        </h2>

        <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200/80 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-100">
              Advanced Vector Retrieval & Embeddings
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              Why: Accelerates your RAG systems milestone by 2 weeks and increases system design confidence.
            </p>
          </div>

          <Link
            href="/courses/rag"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6EFD] hover:underline shrink-0 focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
          >
            <span>Explore Course</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          9. MOBILE PROGRESSIVE DISCLOSURE
      ───────────────────────────────────────────────────────────── */}
      <div className="sm:hidden text-center pt-2">
        <button
          type="button"
          onClick={() => setCurrentView("modular")}
          className="sm:hidden w-full py-2.5 px-4 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs font-bold text-neutral-800 dark:text-neutral-200 shadow-2xs focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
        >
          View skill gaps &amp; full recommendations
        </button>
      </div>
    </div>
  )
}
