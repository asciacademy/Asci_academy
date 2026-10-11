"use client"

import React from "react"
import Link from "next/link"
import {
  Bot,
  Brain,
  Zap,
  Globe,
  TrendingUp,
  Users,
  ArrowRight,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2,
  Calendar,
  MessageSquare,
} from "lucide-react"

const DOMAIN_CARDS = [
  {
    id: "agents",
    title: "Autonomous AI Agents",
    subtitle: "LangGraph, CrewAI & Model Context Protocol (MCP)",
    badge: "Most In-Demand",
    badgeColor: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    description:
      "Build autonomous agents that don't just chat, but actually do real work: browsing documentation, running terminals, calling external APIs, and self-healing when code fails.",
    skills: ["Multi-Agent Orchestration", "Dynamic Tool Calling", "MCP Servers", "Durable State Checkpointing"],
    sampleProject: "Autonomous Bug-Fixing & Testing Agent",
    href: "/courses",
    icon: Bot,
    accentBorder: "group-hover:border-[#0073E6]/60",
    iconBg: "bg-[#0073E6]/10 text-[#0073E6]",
  },
  {
    id: "aiml",
    title: "AI & Machine Learning",
    subtitle: "PyTorch, LLMs, Fine-Tuning & Vector RAG",
    badge: "Core Engineering",
    badgeColor: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    description:
      "Go deep into real machine learning. Understand neural networks from scratch, fine-tune open-source models with LoRA/QLoRA, and build enterprise RAG pipelines with vector databases.",
    skills: ["PyTorch Tensor Ops", "LoRA & QLoRA Fine-Tuning", "Vector Search & Embeddings", "Model Evaluation & Benchmarking"],
    sampleProject: "Domain-Specific Technical Knowledge Copilot",
    href: "/courses",
    icon: Brain,
    accentBorder: "group-hover:border-purple-500/60",
    iconBg: "bg-purple-500/10 text-purple-500",
  },
  {
    id: "automations",
    title: "AI Workflow Automations",
    subtitle: "n8n, Python Automation, Webhooks & APIs",
    badge: "High-Leverage",
    badgeColor: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    description:
      "Automate hours of daily busywork for real businesses. Connect n8n, Python scripts, Google Workspace, CRMs, and AI LLM nodes to build reliable autonomous business workflows.",
    skills: ["n8n Node Workflows", "Webhook Event Listeners", "Error Handling & Retries", "API Data Transformation"],
    sampleProject: "End-to-End Client Escalation & Triage Engine",
    href: "/courses",
    icon: Zap,
    accentBorder: "group-hover:border-amber-500/60",
    iconBg: "bg-amber-500/10 text-amber-500",
  },
  {
    id: "appdev",
    title: "Web & App Dev with AI",
    subtitle: "Next.js 15, React 19, Supabase & Cursor",
    badge: "Ship 5x Faster",
    badgeColor: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    description:
      "Build modern web and mobile apps that real users love. Learn full-stack development while integrating AI-native workflows (Cursor, Claude Code) to build production SaaS in days instead of months.",
    skills: ["Full-Stack App Architecture", "Authentication & Databases", "Stripe Payment Integration", "AI-Assisted Pair Programming"],
    sampleProject: "Full-Stack AI Productivity SaaS",
    href: "/courses",
    icon: Globe,
    accentBorder: "group-hover:border-emerald-500/60",
    iconBg: "bg-emerald-500/10 text-emerald-500",
  },
  {
    id: "growth",
    title: "AI Digital Marketing & Growth",
    subtitle: "Programmatic SEO, Automated Content & Ads",
    badge: "Monetize Skills",
    badgeColor: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    description:
      "Coding is half the equation—getting users is the other half. Learn how to generate organic traffic at scale with programmatic SEO, automated social distribution, and data-backed analytics.",
    skills: ["Programmatic Page Generation", "AI Content Strategy", "Conversion Rate Optimization", "Growth Data Pipelines"],
    sampleProject: "Autonomous SEO Engine (10k+ Monthly Visits)",
    href: "/career",
    icon: TrendingUp,
    accentBorder: "group-hover:border-rose-500/60",
    iconBg: "bg-rose-500/10 text-rose-500",
  },
  {
    id: "mentorship",
    title: "Live Classes & 1-on-1 Mentorship",
    subtitle: "Weekly Interactive Labs & Senior Mentors",
    badge: "Personal Growth",
    badgeColor: "bg-[#0073E6]/10 text-[#0073E6] border-[#0073E6]/20",
    description:
      "Never get stuck staring at a compiler error alone. Attend weekly live interactive classes, book 1-on-1 private mentor calls, get comprehensive code reviews, and build a resume that gets you hired.",
    skills: ["Weekly Hands-On Live Labs", "1-on-1 Code & Architecture Reviews", "Personal Career Roadmap", "Mock Interviews & Job Referrals"],
    sampleProject: "1-on-1 Mentor Pairing & Career Sprint",
    href: "#mentorship",
    icon: Users,
    accentBorder: "group-hover:border-[#0073E6]/60",
    iconBg: "bg-[#0073E6]/10 text-[#0073E6]",
  },
]

export function AiDomainsGrid() {
  return (
    <section className="py-12 sm:py-16">
      <div className="space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border dark:border-white/10 bg-secondary dark:bg-[#161D2B] text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6]" />
            <span>Structured Domains for the AI Era</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Everything You Need to Master Modern Tech &amp; AI
          </h2>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            No outdated theory from 2012. Each domain is built around real-world skills, practical tooling, and tangible portfolio projects that tech companies actually hire for.
          </p>
        </div>

        {/* 6-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {DOMAIN_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.id}
                className={`group p-6 rounded-[14px] border border-border/80 dark:border-white/10 bg-card dark:bg-[#101520] hover:bg-secondary/40 dark:hover:bg-[#131926] transition-all duration-200 flex flex-col justify-between shadow-xs hover:shadow-md ${card.accentBorder}`}
              >
                <div className="space-y-4">
                  {/* Top Bar: Icon + Badge */}
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${card.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-[6px] text-[10px] font-mono font-bold uppercase tracking-wider border ${card.badgeColor}`}>
                      {card.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-[#0073E6] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>

                  {/* Key Skills Checklist */}
                  <div className="space-y-1.5 pt-2 border-t border-border/60 dark:border-white/5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold block">
                      Core Competencies:
                    </span>
                    <ul className="space-y-1">
                      {card.skills.map((skill) => (
                        <li key={skill} className="flex items-center gap-1.5 text-xs text-foreground/90 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Footer: Real Project + Action Link */}
                <div className="pt-4 mt-5 border-t border-border/60 dark:border-white/5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono text-muted-foreground block truncate">
                      Build: {card.sampleProject}
                    </span>
                  </div>

                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0073E6] hover:text-[#005CB8] shrink-0"
                  >
                    <span>View Track</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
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
