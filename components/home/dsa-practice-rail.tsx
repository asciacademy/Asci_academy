"use client"

import React, { useMemo } from "react"
import Link from "next/link"
import { ArrowRight, Code2, Sparkles, Shield, CheckCircle2, Terminal } from "lucide-react"
import { useAuth } from "@/context/auth-context"
import { useCareerIntelligence } from "@/lib/career-intelligence"

interface DSAProblem {
  id: string
  title: string
  difficulty: "Easy" | "Medium" | "Hard"
  category: string
  relevance: string
  acceptanceRate: string
  roleCategory: "ai" | "backend" | "frontend" | "general"
  href: string
}

const DSA_PROBLEMS: DSAProblem[] = [
  // AI Engineering Focus (Tensors, Heaps, DAGs, Matrix)
  {
    id: "dsa-top-k",
    title: "Top-K Frequent Elements (Vector KNN)",
    difficulty: "Medium",
    category: "Heaps & Priority Queues",
    relevance: "Core retrieval pattern for vector similarity and token logit sampling.",
    acceptanceRate: "56%",
    roleCategory: "ai",
    href: "/practice",
  },
  {
    id: "dsa-topological",
    title: "Compute Graph Cycle Detection & Sort",
    difficulty: "Medium",
    category: "Graphs & DAGs",
    relevance: "Directly mirrors PyTorch AST scheduling and execution order.",
    acceptanceRate: "48%",
    roleCategory: "ai",
    href: "/practice",
  },
  {
    id: "dsa-matrix-rotate",
    title: "Matrix 2D In-Place Transformations",
    difficulty: "Medium",
    category: "Matrix & Tensors",
    relevance: "Fundamental indexing pattern in convolutional layers and matrix multiplication.",
    acceptanceRate: "72%",
    roleCategory: "ai",
    href: "/practice",
  },
  {
    id: "dsa-lru-cache-ai",
    title: "LRU Embedding Cache",
    difficulty: "Medium",
    category: "Design & Hash Maps",
    relevance: "Essential for caching high-dimensional embeddings and KV context tokens.",
    acceptanceRate: "42%",
    roleCategory: "ai",
    href: "/practice",
  },

  // Backend & Systems Focus (Concurrency, Sliding Windows, File Systems)
  {
    id: "dsa-lru-cache-sys",
    title: "LRU Cache Implementation",
    difficulty: "Medium",
    category: "Linked List & Hash Table",
    relevance: "Standard question for distributed cache and memory tiering implementations.",
    acceptanceRate: "42%",
    roleCategory: "backend",
    href: "/practice",
  },
  {
    id: "dsa-sliding-window",
    title: "Sliding Window Maximum",
    difficulty: "Hard",
    category: "Monotonic Queue",
    relevance: "Underpins rate-limiting counters, streaming telemetry, and sliding analytics.",
    acceptanceRate: "46%",
    roleCategory: "backend",
    href: "/practice",
  },
  {
    id: "dsa-in-memory-fs",
    title: "Design In-Memory File System",
    difficulty: "Hard",
    category: "Trie & Tree Design",
    relevance: "Requested in Unix / Linux systems and high-scale storage engineering interviews.",
    acceptanceRate: "52%",
    roleCategory: "backend",
    href: "/practice",
  },
  {
    id: "dsa-course-schedule",
    title: "Course Schedule II (Dependency Graph)",
    difficulty: "Medium",
    category: "Graph BFS / DFS",
    relevance: "Essential for build systems, job scheduling, and package dependency management.",
    acceptanceRate: "50%",
    roleCategory: "backend",
    href: "/practice",
  },

  // Frontend & Full-Stack Focus (Tries, Tree Traversal, Interval Merging)
  {
    id: "dsa-trie-autocomplete",
    title: "Implement Trie (Prefix Search)",
    difficulty: "Medium",
    category: "Design & Tries",
    relevance: "Real-world structure behind fast browser autocomplete and URL path routers.",
    acceptanceRate: "64%",
    roleCategory: "frontend",
    href: "/practice",
  },
  {
    id: "dsa-tree-level-order",
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    category: "Trees & BFS",
    relevance: "Core algorithm for Virtual DOM tree reconcilers and hierarchical UI rendering.",
    acceptanceRate: "66%",
    roleCategory: "frontend",
    href: "/practice",
  },
  {
    id: "dsa-merge-intervals",
    title: "Merge Intervals",
    difficulty: "Medium",
    category: "Arrays & Sorting",
    relevance: "Essential for interactive calendar scheduling, booking engines, and timeline editors.",
    acceptanceRate: "47%",
    roleCategory: "frontend",
    href: "/practice",
  },
  {
    id: "dsa-clone-graph",
    title: "Clone Graph with Deep References",
    difficulty: "Medium",
    category: "Graphs & Hash Maps",
    relevance: "Pattern used in state graph hydration and circular reference deep cloning.",
    acceptanceRate: "55%",
    roleCategory: "frontend",
    href: "/practice",
  },
]

export function DSAPracticeRail() {
  const { user, isAuthenticated } = useAuth()
  const { preferences, isOnboarded, careerProfile } = useCareerIntelligence()

  const targetRole = useMemo(() => {
    return preferences.targetRoles?.[0] || careerProfile?.target_roles?.[0] || "AI Engineering"
  }, [preferences.targetRoles, careerProfile?.target_roles])

  const userRoleKey = useMemo(() => {
    const r = targetRole.toLowerCase()
    if (r.includes("ai") || r.includes("ml") || r.includes("data")) return "ai"
    if (r.includes("back") || r.includes("sys") || r.includes("devops")) return "backend"
    if (r.includes("front") || r.includes("full") || r.includes("web")) return "frontend"
    return "general"
  }, [targetRole])

  const recommendedProblems = useMemo(() => {
    if (!isOnboarded) {
      return [DSA_PROBLEMS[0], DSA_PROBLEMS[4], DSA_PROBLEMS[8], DSA_PROBLEMS[1]]
    }
    const matching = DSA_PROBLEMS.filter((p) => p.roleCategory === userRoleKey)
    if (matching.length >= 4) return matching.slice(0, 4)
    const others = DSA_PROBLEMS.filter((p) => p.roleCategory !== userRoleKey)
    return [...matching, ...others].slice(0, 4)
  }, [isOnboarded, userRoleKey])

  return (
    <section aria-labelledby="dsa-practice-heading" className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-border/70 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2
              id="dsa-practice-heading"
              className="font-sans text-2xl sm:text-[28px] font-bold tracking-tight text-foreground"
            >
              {isOnboarded ? `DSA Practice for ${targetRole}` : "Targeted Algorithm Practice"}
            </h2>
            {isOnboarded && (
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                Role Calibrated
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            {isOnboarded
              ? `High-frequency interview problems prioritized based on technical screening data for ${targetRole} candidates.`
              : "Master high-frequency algorithmic problem patterns tested by leading engineering teams."}
          </p>
        </div>
        <Link
          href="/dsa"
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>All 470+ Problems</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Empty Profile Callout */}
      {isAuthenticated && !isOnboarded && (
        <div className="p-4 sm:p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase">
                Role-Relevant DSA Screening
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-foreground">
              Personalize your ASCI experience
            </h3>
            <p className="text-xs text-muted-foreground max-w-xl">
              Different engineering roles test vastly different algorithmic topics (e.g. Heaps &amp; Graph DAGs for AI; Monotonic Queues &amp; Concurrency for Systems). Set your target role to unlock targeted practice.
            </p>
          </div>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs sm:text-sm font-semibold transition-all shadow-xs shrink-0 cursor-pointer"
          >
            <span>Build my career profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Problem Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {recommendedProblems.map((prob) => (
          <div
            key={prob.id}
            className="group flex flex-col justify-between p-4 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/30 transition-all shadow-xs space-y-3"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                  {prob.category}
                </span>
                <span
                  className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    prob.difficulty === "Hard"
                      ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
                      : prob.difficulty === "Medium"
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                      : "bg-primary/10 text-primary border-primary/20"
                  }`}
                >
                  {prob.difficulty}
                </span>
              </div>

              <div>
                <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {prob.title}
                </h3>
                <div className="text-[11px] font-mono text-muted-foreground mt-1">
                  Acceptance: {prob.acceptanceRate}
                </div>
              </div>

              {isOnboarded && (
                <div className="p-2 rounded-xl bg-secondary/50 border border-border/70 text-[10px] text-muted-foreground leading-tight space-y-1">
                  <span className="text-primary font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Target Role Relevance
                  </span>
                  <p>{prob.relevance}</p>
                </div>
              )}
            </div>

            <div className="pt-2.5 border-t border-border/70 flex items-center justify-between text-xs">
              <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                <Terminal className="w-3 h-3" />
                LeetCode Pattern
              </span>

              <Link
                href={prob.href}
                className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground font-semibold text-xs transition-all cursor-pointer"
              >
                <span>Solve</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Privacy Notice */}
      <div className="flex items-center gap-2 pt-1 text-[11px] text-muted-foreground">
        <Shield className="w-3 h-3 text-primary shrink-0" />
        <span>
          DSA problem recommendations are calibrated to the technical screening expectations of your target role ({targetRole}).
        </span>
      </div>
    </section>
  )
}
