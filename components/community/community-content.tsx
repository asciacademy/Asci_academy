"use client"

import React, { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import {
  MessageSquare,
  Github,
  Users,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  ThumbsUp,
  MessageCircle,
  FolderGit2,
  HelpCircle,
  CheckCircle2,
  Plus,
  Search,
  Sparkles,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

export type CommunityTabId = "feed" | "questions" | "projects" | "discussions"

export interface CommunityQuestion {
  id: string
  title: string
  author: string
  authorAvatar: string
  tags: string[]
  votes: number
  answersCount: number
  isSolved: boolean
  createdAt: string
}

export interface CommunityProject {
  id: string
  title: string
  author: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  likes: number
  commentsCount: number
  createdAt: string
}

export interface CommunityFeedItem {
  id: string
  author: string
  avatar: string
  badge?: string
  content: string
  type: "achievement" | "streak" | "project" | "milestone"
  timeAgo: string
  reactions: number
}

export const FEED_ITEMS: CommunityFeedItem[] = [
  {
    id: "f-1",
    author: "Elena Rostova",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    badge: "Systems Architect",
    content: "Just deployed my High-Throughput Distributed Cache with consistent hashing in Go! All 4 milestones passed with 99.8% cache hit ratio under stress tests.",
    type: "project",
    timeAgo: "12m ago",
    reactions: 34,
  },
  {
    id: "f-2",
    author: "Vikram Malhotra",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    badge: "Streak Master",
    content: "Hit a 30-Day Engineering Streak on ASCI Academy! Solved 64 LeetCode & Striver A2Z problems across DP and Graphs.",
    type: "streak",
    timeAgo: "45m ago",
    reactions: 58,
  },
  {
    id: "f-3",
    author: "Priya Sharma",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    badge: "AI Fellow",
    content: "Passed Round 2 interview with Acme Labs for AI Systems Engineer! The ASCI RAG Capstone was the central discussion topic with the panel.",
    type: "milestone",
    timeAgo: "2h ago",
    reactions: 89,
  },
  {
    id: "f-4",
    author: "David Chen",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    badge: "Recruit",
    content: "Earned the verified Enterprise Java & Concurrency Certificate with cryptographic hash! Ready for high-volume backend challenges.",
    type: "achievement",
    timeAgo: "4h ago",
    reactions: 23,
  },
]

export const SAMPLE_QUESTIONS: CommunityQuestion[] = [
  {
    id: "q-1",
    title: "How to handle lock-free queues in C++20 without false sharing across CPU cache lines?",
    author: "Arjun K.",
    authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    tags: ["Systems", "C++", "Concurrency"],
    votes: 42,
    answersCount: 7,
    isSolved: true,
    createdAt: "3 hours ago",
  },
  {
    id: "q-2",
    title: "Why does PyTorch DataLoader pin_memory=True trigger CUDA OOM on Windows with shared GPU memory?",
    author: "Sophie Miller",
    authorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
    tags: ["AI/ML", "PyTorch", "CUDA"],
    votes: 28,
    answersCount: 4,
    isSolved: false,
    createdAt: "5 hours ago",
  },
  {
    id: "q-3",
    title: "Optimal strategy for Tree DP (All-Nodes Distance K) without recalculating subtrees?",
    author: "Rahul Verma",
    authorAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop",
    tags: ["DSA", "Dynamic Programming", "Trees"],
    votes: 19,
    answersCount: 6,
    isSolved: true,
    createdAt: "1 day ago",
  },
  {
    id: "q-4",
    title: "Next.js 15 Server Actions vs Route Handlers for high-frequency binary uploads?",
    author: "Zainab Ali",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    tags: ["Next.js", "Full-Stack", "Architecture"],
    votes: 35,
    answersCount: 11,
    isSolved: true,
    createdAt: "2 days ago",
  },
]

export const SAMPLE_PROJECTS: CommunityProject[] = [
  {
    id: "p-1",
    title: "Loom: Distributed Message Broker in Rust",
    author: "Marcus Aurelius B.",
    description: "Append-only commit log with zero-copy network transmissions via sendfile and Raft consensus.",
    techStack: ["Rust", "Tokio", "Raft", "Docker"],
    githubUrl: "https://github.com",
    liveUrl: "https://loom-broker.dev",
    likes: 54,
    commentsCount: 12,
    createdAt: "1 day ago",
  },
  {
    id: "p-2",
    title: "Synapse: Real-Time Vector Similarity Visualizer",
    author: "Ananya Deshmukh",
    description: "Interactive WebGL visualization of 1536-dimensional OpenAI embeddings projected using t-SNE and UMAP.",
    techStack: ["TypeScript", "WebGL", "Three.js", "Python"],
    githubUrl: "https://github.com",
    likes: 82,
    commentsCount: 19,
    createdAt: "3 days ago",
  },
  {
    id: "p-3",
    title: "Aether: Mini Docker Container Runtime from Scratch",
    author: "Tariq Mansoor",
    description: "Implements Linux namespaces (PID, NET, MNT), cgroups v2 resource quotas, and overlayfs rootfs.",
    techStack: ["Go", "Linux", "Syscalls", "Networking"],
    githubUrl: "https://github.com",
    likes: 96,
    commentsCount: 24,
    createdAt: "5 days ago",
  },
]

export const DISCUSSIONS = [
  {
    id: "d-1",
    title: "System Design Saturday: Designing a 10M QPS Ad Click Aggregator with Druid & Kafka",
    participants: 142,
    category: "System Design Club",
    lastActive: "15m ago",
    badge: "Live Discussion",
  },
  {
    id: "d-2",
    title: "FAANG / Tier-1 Interview Prep Circle: Dynamic Programming Patterns Demystified",
    participants: 98,
    category: "Interview Prep",
    lastActive: "1h ago",
    badge: "Weekly Circle",
  },
  {
    id: "d-3",
    title: "Open Source Contributor Sprint: Fixing Memory Leaks in LLM Inference Runtimes",
    participants: 67,
    category: "Open Source",
    lastActive: "3h ago",
    badge: "Hack Sprint",
  },
]

interface CommunityContentProps {
  embedded?: boolean
}

export function CommunityContent({ embedded = false }: CommunityContentProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const queryTab = searchParams.get("tab") as CommunityTabId | null
  const [activeTab, setActiveTab] = useState<CommunityTabId>(
    queryTab && ["feed", "questions", "projects", "discussions"].includes(queryTab)
      ? queryTab
      : "feed"
  )

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTag, setSelectedTag] = useState("All")

  useEffect(() => {
    if (!queryTab || !["feed", "questions", "projects", "discussions"].includes(queryTab)) return
    let active = true
    queueMicrotask(() => { if (active) setActiveTab(queryTab) })
    return () => { active = false }
  }, [queryTab])

  const handleTabChange = (tabId: CommunityTabId) => {
    setActiveTab(tabId)
    if (!embedded) {
      const params = new URLSearchParams(searchParams.toString())
      params.set("tab", tabId)
      router.replace(`/community?${params.toString()}`, { scroll: false })
    }
  }

  const tags = ["All", "Systems", "DSA", "AI/ML", "Next.js", "C++", "Concurrency"]

  const filteredQuestions = useMemo(() => {
    return SAMPLE_QUESTIONS.filter((q) => {
      const matchesSearch =
        q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesTag = selectedTag === "All" || q.tags.includes(selectedTag)
      return matchesSearch && matchesTag
    })
  }, [searchQuery, selectedTag])

  return (
    <div className={`w-full mx-auto space-y-6 ${embedded ? "" : "max-w-[1240px] px-4 sm:px-6 lg:px-8 py-6 sm:py-10"}`}>
      {/* ── 1. CONTEXT / HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          {!embedded && (
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono mb-1.5">
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-semibold">Community</span>
              <ChevronRight className="h-3 w-3" />
              <span className="text-primary font-bold capitalize">{activeTab}</span>
            </nav>
          )}

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary dark:text-[#38bdf8]">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-sans font-bold text-foreground tracking-tight">
                Peer Engineering Network
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                Collaborate with aspiring systems architects, share capstone proofs, debug complex algorithmic challenges, and prepare for interviews.
              </p>
            </div>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://discord.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-border bg-card hover:bg-secondary text-xs font-semibold transition-colors"
          >
            <MessageSquare className="h-3.5 w-3.5 text-indigo-500" />
            <span>Join Discord</span>
            <ExternalLink className="h-3 w-3 text-muted-foreground" />
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary text-white hover:bg-primary/90 text-xs font-semibold transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>ASCI GitHub</span>
          </a>
        </div>
      </div>

      {/* ── 2. SUB-NAVIGATION TABS (4 CANONICAL SUB-AREAS) ── */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-secondary/60 border border-border w-full sm:w-fit overflow-x-auto scrollbar-none">
        <button
          type="button"
          onClick={() => handleTabChange("feed")}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "feed"
              ? "bg-card text-foreground border border-border/80"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
          }`}
        >
          <TrendingUp className="h-3.5 w-3.5 text-primary dark:text-[#38bdf8]" />
          <span>Activity Feed</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-[#38bdf8] animate-pulse" />
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("questions")}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "questions"
              ? "bg-card text-foreground border border-border/80"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5 text-blue-500" />
          <span>Questions &amp; Q&amp;A</span>
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono rounded-md">
            {SAMPLE_QUESTIONS.length}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("projects")}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "projects"
              ? "bg-card text-foreground border border-border/80"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
          }`}
        >
          <FolderGit2 className="h-3.5 w-3.5 text-purple-500" />
          <span>Peer Projects</span>
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono rounded-md">
            {SAMPLE_PROJECTS.length}
          </Badge>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("discussions")}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === "discussions"
              ? "bg-card text-foreground border border-border/80"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
          }`}
        >
          <MessageCircle className="h-3.5 w-3.5 text-amber-500" />
          <span>Discussions</span>
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-mono rounded-md">
            {DISCUSSIONS.length}
          </Badge>
        </button>
      </div>

      {/* ── 3. SUB-VIEW PANELS ── */}
      <div>
        {/* SUB-VIEW 1: ACTIVITY FEED */}
        {activeTab === "feed" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <h2 className="text-base font-bold font-sans text-foreground">
                  Student Milestone Pulse
                </h2>
                <span className="text-xs font-mono text-muted-foreground">Live Updates</span>
              </div>

              <div className="space-y-3.5">
                {FEED_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 sm:p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.avatar}
                          alt={item.author}
                          className="w-9 h-9 rounded-full object-cover border border-border"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-foreground">{item.author}</span>
                            {item.badge && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-primary/10 text-primary dark:text-[#38bdf8] font-bold">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-muted-foreground font-mono">{item.timeAgo}</span>
                        </div>
                      </div>

                      <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
                        <ThumbsUp className="h-3.5 w-3.5 text-primary" />
                        {item.reactions}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right rail: Study Circles */}
            <div className="space-y-5">
              <div className="p-5 rounded-xl border border-border bg-card space-y-3.5">
                <h3 className="text-sm font-bold font-sans text-foreground flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary dark:text-[#38bdf8]" />
                  <span>Featured Study Circles</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Join structured weekly voice and chat sessions with fellow engineers.
                </p>

                <div className="space-y-2.5 pt-1">
                  {DISCUSSIONS.map((d) => (
                    <div key={d.id} className="p-3 rounded-lg bg-secondary/50 border border-border/70 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-primary dark:text-[#38bdf8] font-semibold">{d.category}</span>
                        <span className="text-muted-foreground">{d.participants} joined</span>
                      </div>
                      <h4 className="text-xs font-bold text-foreground line-clamp-1">{d.title}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-VIEW 2: QUESTIONS (Q&A) */}
        {activeTab === "questions" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-card border border-border">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions by keyword or topic..."
                  className="w-full pl-9 pr-4 py-1.5 text-xs sm:text-sm rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:border-primary"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {tags.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTag(t)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      selectedTag === t
                        ? "bg-primary text-white font-semibold"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredQuestions.map((q) => (
                <div
                  key={q.id}
                  className="p-4 sm:p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {q.isSolved && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 text-primary dark:text-[#38bdf8] text-[10px] font-mono font-bold">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>Solved</span>
                        </span>
                      )}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {q.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-secondary text-foreground text-[10px] font-mono"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-foreground hover:text-primary transition-colors cursor-pointer">
                      {q.title}
                    </h3>

                    <p className="text-[11px] text-muted-foreground font-mono">
                      Asked by {q.author} • {q.createdAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 text-xs font-mono text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="h-3.5 w-3.5 text-primary" />
                      {q.votes} votes
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5 text-blue-500" />
                      {q.answersCount} answers
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUB-VIEW 3: PEER PROJECTS */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
              <div>
                <h2 className="text-base sm:text-lg font-bold font-sans text-foreground">
                  Peer Showcase Gallery
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Production codebases built by students. Explore architectures, request code reviews, or collaborate.
                </p>
              </div>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary text-white hover:bg-primary/90 text-xs font-semibold transition-colors shrink-0"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Submit Your Repo</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SAMPLE_PROJECTS.map((p) => (
                <div
                  key={p.id}
                  className="p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-foreground">{p.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {p.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-secondary text-foreground text-[10px] font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-border/60 flex items-center justify-between text-xs font-mono">
                    <span className="text-muted-foreground">By {p.author}</span>
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary dark:text-[#38bdf8] font-semibold hover:underline"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUB-VIEW 4: DISCUSSIONS */}
        {activeTab === "discussions" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DISCUSSIONS.map((d) => (
                <div
                  key={d.id}
                  className="p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono text-primary dark:text-[#38bdf8] font-bold uppercase tracking-wider">
                        {d.category}
                      </span>
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {d.badge}
                      </Badge>
                    </div>

                    <h3 className="text-sm font-bold text-foreground">{d.title}</h3>
                  </div>

                  <div className="pt-2.5 border-t border-border/60 flex items-center justify-between text-xs font-mono text-muted-foreground">
                    <span>{d.participants} engineers</span>
                    <span className="text-primary dark:text-[#38bdf8] font-semibold">Join Group →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
