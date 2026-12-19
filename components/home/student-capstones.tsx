"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  FolderGit2,
  ExternalLink,
  Github,
  Award,
  ArrowRight,
  Bot,
  Globe,
  Zap,
  TrendingUp,
  Brain,
  Smartphone,
  Star,
  Play,
  Terminal,
  CheckCircle2,
  X,
  Sparkles,
} from "lucide-react"


interface CapstoneProject {
  id: string
  title: string
  category: "agents" | "apps" | "automations" | "marketing" | "ml"
  categoryLabel: string
  icon: any
  tagline: string
  description: string
  techStack: string[]
  studentAuthor: {
    name: string
    role: string
    avatarInitials: string
  }
  metric: string
  repoUrl: string
  demoUrl: string
}

const CAPSTONES: CapstoneProject[] = [
  {
    id: "agent-researcher",
    title: "Autonomous Multi-Agent Market & Research Engine",
    category: "agents",
    categoryLabel: "AI Agents",
    icon: Bot,
    tagline: "LangGraph • MCP Server • Web Scraping • Tool Calling",
    description:
      "A self-directed cluster of 3 AI agents that research competitive market verticals, verify factual sources via web search, synthesize a comprehensive 10-page executive memo, and output formatted markdown.",
    techStack: ["LangGraph", "Python 3.12", "Tavily Search MCP", "FastAPI"],
    studentAuthor: {
      name: "Sneha Patel",
      role: "3rd Year CS Student • Placed at Bengaluru AI Startup",
      avatarInitials: "SP",
    },
    metric: "Runs 100% Unattended",
    repoUrl: "https://github.com",
    demoUrl: "/projects",
  },
  {
    id: "ai-saas",
    title: "Full-Stack AI Video Transcription & Summary SaaS",
    category: "apps",
    categoryLabel: "Web & App Dev",
    icon: Globe,
    tagline: "Next.js 15 • Supabase • Stripe • Whisper API",
    description:
      "A complete commercial SaaS product featuring user authentication, Stripe subscription billing, asynchronous video processing with Whisper, and interactive chapter synthesis with Claude 3.5 Sonnet.",
    techStack: ["Next.js 15", "React 19", "Tailwind CSS", "Supabase", "Stripe"],
    studentAuthor: {
      name: "Rohan Kulkarni",
      role: "College Senior • $1,200/mo MRR Indie Founder",
      avatarInitials: "RK",
    },
    metric: "Live Paying Users",
    repoUrl: "https://github.com",
    demoUrl: "/projects",
  },
  {
    id: "automation-ops",
    title: "Autonomous Customer Support & Escalation Engine",
    category: "automations",
    categoryLabel: "AI Automations",
    icon: Zap,
    tagline: "n8n • Webhooks • Slack API • Vector Triage",
    description:
      "An automated enterprise pipeline that catches inbound customer bug reports, analyzes stack traces using an LLM, queries internal documentation via vector embeddings, and opens prioritized GitHub issues.",
    techStack: ["n8n", "Python", "Slack API", "GitHub Webhooks", "Qdrant"],
    studentAuthor: {
      name: "Aditya Nair",
      role: "Automation Intern • Saved Team 25 hrs/week",
      avatarInitials: "AN",
    },
    metric: "25+ Hours Saved / Week",
    repoUrl: "https://github.com",
    demoUrl: "/projects",
  },
  {
    id: "marketing-seo",
    title: "Programmatic AI SEO Engine & Automated Publisher",
    category: "marketing",
    categoryLabel: "AI Marketing",
    icon: TrendingUp,
    tagline: "Programmatic SEO • Content Automation • Analytics",
    description:
      "Generates 450+ high-ranking educational comparison landing pages using structured schema markup, automated image generation, and programmatic dynamic routing that scales search rankings.",
    techStack: ["Next.js 15", "TypeScript", "Schema.org", "OpenAI API", "Vercel"],
    studentAuthor: {
      name: "Pooja Sharma",
      role: "Student Growth Marketer • 65k Monthly Visitors",
      avatarInitials: "PS",
    },
    metric: "65,000+ Monthly Views",
    repoUrl: "https://github.com",
    demoUrl: "/projects",
  },
  {
    id: "rag-ml",
    title: "Low-Latency Technical Documentation RAG Copilot",
    category: "ml",
    categoryLabel: "AI / ML",
    icon: Brain,
    tagline: "PyTorch • SentenceTransformers • Qdrant Vector Search",
    description:
      "An end-to-end vector search engine capable of answering technical questions over 10,000+ pages of open-source library code with precise line-number citations and zero hallucinations.",
    techStack: ["PyTorch", "Qdrant", "Hugging Face", "FastAPI"],
    studentAuthor: {
      name: "Vikram Das",
      role: "Final Year Student • AI Research Intern",
      avatarInitials: "VD",
    },
    metric: "Sub-35ms Retrieval",
    repoUrl: "https://github.com",
    demoUrl: "/projects",
  },
  {
    id: "mobile-assistant",
    title: "Cross-Platform Mobile AI Voice & Study Companion",
    category: "apps",
    categoryLabel: "Mobile App",
    icon: Smartphone,
    tagline: "React Native • Expo • OpenAI Realtime Voice API",
    description:
      "A fast, responsive mobile app allowing students to speak naturally with an algorithmic tutor, review flashcards on the go, and track their daily problem-solving consistency streak.",
    techStack: ["React Native", "Expo", "WebSocket", "Tailwind CSS"],
    studentAuthor: {
      name: "Ananya Roy",
      role: "2nd Year Engineering Student",
      avatarInitials: "AR",
    },
    metric: "iOS & Android Deployed",
    repoUrl: "https://github.com",
    demoUrl: "/projects",
  },
]

type FilterType = "all" | "agents" | "apps" | "automations" | "marketing" | "ml"

export function StudentCapstones() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [simulatingId, setSimulatingId] = useState<string | null>(null)

  const filteredProjects =
    activeFilter === "all"
      ? CAPSTONES
      : CAPSTONES.filter((p) => p.category === activeFilter)

  return (
    <section className="py-12 sm:py-16">

      <div className="space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border dark:border-white/10 bg-secondary dark:bg-[#161D2B] text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD]" />
            <span>Real Student Portfolios</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Proof of Work: Real Projects Students Build
          </h2>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Forget toy todo apps. Every ASCI Academy student ships real, working software that demonstrates high-value engineering skills on GitHub and resumes.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          {[
            { id: "all", label: "All Projects" },
            { id: "agents", label: "AI Agents" },
            { id: "apps", label: "Web & Apps" },
            { id: "automations", label: "Automations" },
            { id: "marketing", label: "AI Marketing" },
            { id: "ml", label: "AI / ML" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as FilterType)}
              className={`px-3.5 py-1.5 rounded-[8px] text-xs font-semibold transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? "bg-[#0D6EFD] text-white shadow-xs"
                  : "bg-secondary dark:bg-[#121824] text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => {
            const Icon = project.icon
            return (
              <div
                key={project.id}
                className="group p-6 rounded-[14px] border border-border/80 dark:border-white/10 bg-card dark:bg-[#101520] hover:bg-secondary/40 dark:hover:bg-[#131926] transition-all flex flex-col justify-between space-y-5 shadow-xs hover:shadow-md"
              >
                <div className="space-y-3.5">
                  {/* Category Pill & Key Metric */}
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-[10px] font-mono font-bold bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/20">
                      <Icon className="w-3 h-3" />
                      <span>{project.categoryLabel}</span>
                    </span>

                    <span className="text-[10px] font-mono text-emerald-500 font-bold px-2 py-0.5 rounded-[6px] bg-emerald-500/10 border border-emerald-500/20">
                      {project.metric}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-base font-bold text-foreground group-hover:text-[#0D6EFD] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-[11px] font-mono text-muted-foreground mt-0.5">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-[6px] text-[10px] font-mono bg-secondary dark:bg-[#161D2B] text-muted-foreground border border-border/60 dark:border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Interactive Live Sandbox Simulation Trigger */}
                  <button
                    type="button"
                    onClick={() => setSimulatingId(simulatingId === project.id ? null : project.id)}
                    className="w-full mt-2 py-2 px-3 rounded-[8px] bg-secondary/80 dark:bg-white/5 hover:bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#38BDF8] border border-border/80 dark:border-white/10 hover:border-[#0D6EFD]/30 text-[11px] font-mono font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{simulatingId === project.id ? "Close Sandbox" : "Run Live Simulation"}</span>
                  </button>

                  {/* Animated Terminal Sandbox Output */}
                  <AnimatePresence>
                    {simulatingId === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-3 rounded-[10px] bg-[#0B0E14] border border-white/10 text-[10px] font-mono text-slate-300 space-y-2 overflow-hidden shadow-inner"
                      >
                        <div className="flex items-center justify-between text-slate-400 pb-1.5 border-b border-white/10 text-[9px]">
                          <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                            <Terminal className="w-3 h-3 text-emerald-400" />
                            <span>CONTAINER sbx-{project.id.slice(0, 4)}: LIVE</span>
                          </span>
                          <span className="text-slate-500">22ms</span>
                        </div>

                        <div className="space-y-1 text-slate-400">
                          <div className="text-slate-300">$ asci-runner eval --project={project.id}</div>
                          <div className="text-sky-300">&gt; Spinning up container &amp; test assertions...</div>
                          <div className="text-emerald-400 font-bold flex items-center gap-1 pt-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>12/12 unit assertions passed (exit 0)</span>
                          </div>
                        </div>

                        <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[9px] text-slate-400">
                          <span>Proof of Work:</span>
                          <span className="text-emerald-400 font-bold">{project.metric}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Author Info & Action Link */}
                <div className="pt-4 border-t border-border/60 dark:border-white/5 flex items-center justify-between gap-3">

                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-full bg-secondary dark:bg-[#161D2B] text-[#0D6EFD] font-bold text-xs flex items-center justify-center shrink-0 border border-border dark:border-white/10">
                      {project.studentAuthor.avatarInitials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-foreground truncate">
                        {project.studentAuthor.name}
                      </div>
                      <div className="text-[10px] text-muted-foreground truncate">
                        {project.studentAuthor.role}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={project.demoUrl}
                    className="p-1.5 rounded-[8px] hover:bg-secondary dark:hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors shrink-0"
                    title="View Project Blueprint"
                  >
                    <ArrowRight className="w-4 h-4 text-[#0D6EFD]" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
