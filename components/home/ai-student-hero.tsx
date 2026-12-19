"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Bot,
  Brain,
  Zap,
  Globe,
  TrendingUp,
  Users,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Sparkles,
  Play,
  Code2,
  Cpu,
  Layers,
  Award,
  Eye,
  FileCode,
} from "lucide-react"
import { NeuralNetworkCanvas } from "@/components/visuals/neural-network-canvas"
import { HeroDomainVisualizer } from "@/components/visuals/hero-domain-visualizer"


interface AiDomain {
  id: string
  label: string
  icon: any
  tagline: string
  title: string
  description: string
  techStack: string[]
  sampleCode: string
  codeLang: string
  projectPreview: {
    title: string
    stats: string
    badge: string
  }
}

const AI_DOMAINS: AiDomain[] = [
  {
    id: "agents",
    label: "AI Agents",
    icon: Bot,
    tagline: "Autonomous Reasoning & Tool Execution",
    title: "Autonomous Multi-Agent Systems",
    description:
      "Learn to orchestrate self-directed AI agents using LangGraph, CrewAI, and Model Context Protocol (MCP). Build systems that browse documentation, write verified code, execute bash commands, and fix bugs autonomously.",
    techStack: ["LangGraph", "Python", "MCP", "CrewAI", "FastAPI"],
    codeLang: "python",
    sampleCode: `# Autonomous Research & Coding Agent with Tool Calling
from langgraph.graph import StateGraph, END
from mcp_client import LocalToolRegistry

class AgentState(TypedDict):
    task: str
    plan: list[str]
    code: str
    test_passed: bool

async def execute_tool_node(state: AgentState):
    tools = LocalToolRegistry.load_active_tools()
    result = await tools.run_compiler(code=state["code"])
    return {"test_passed": result.exit_code == 0}

workflow = StateGraph(AgentState)
workflow.add_node("planner", generate_execution_plan)
workflow.add_node("coder", synthesize_verified_code)
workflow.add_node("tester", execute_tool_node)
workflow.set_entry_point("planner")`,
    projectPreview: {
      title: "Self-Healing Bug Fixing Agent",
      stats: "94.2% Autonomous Pass Rate",
      badge: "Flagship Capstone",
    },
  },
  {
    id: "aiml",
    label: "AI & Machine Learning",
    icon: Brain,
    tagline: "Neural Networks, LLMs & RAG Pipelines",
    title: "Applied Machine Learning & Deep Learning",
    description:
      "Master machine learning from fundamentals to production: train neural networks with PyTorch, fine-tune open-weights LLMs (Llama, Mistral), and build low-latency hybrid RAG pipelines with Qdrant vector databases.",
    techStack: ["PyTorch", "Hugging Face", "RAG / Qdrant", "LoRA Fine-Tuning"],
    codeLang: "python",
    sampleCode: `# Production Hybrid RAG & Vector Search Pipeline
from sentence_transformers import SentenceTransformer
from qdrant_client import QdrantClient

embedder = SentenceTransformer("BAAI/bge-large-en-v1.5")
qdrant = QdrantClient(host="localhost", port=6333)

def query_knowledge_base(user_prompt: str, top_k: int = 4):
    dense_vec = embedder.encode(user_prompt).tolist()
    matches = qdrant.search(
        collection_name="cs_textbooks",
        query_vector=dense_vec,
        limit=top_k,
        score_threshold=0.82
    )
    return [hit.payload["content"] for hit in matches]`,
    projectPreview: {
      title: "Domain-Specific Technical Copilot",
      stats: "Sub-45ms Vector Latency",
      badge: "Applied ML Track",
    },
  },
  {
    id: "automations",
    label: "AI Automations",
    icon: Zap,
    tagline: "No-Code & Python Workflow Engineering",
    title: "Enterprise AI Workflow Automations",
    description:
      "Build production-grade automations that replace 40+ hours of manual busywork every week. Connect n8n, Zapier, Webhooks, Google Workspace, and AI LLM nodes to automate customer support, lead ops, and financial reconciliation.",
    techStack: ["n8n", "Webhooks", "Zapier", "Python Scripts", "REST APIs"],
    codeLang: "json",
    sampleCode: `// n8n Workflow Spec: Real-time Inbound Support Automation
{
  "nodes": [
    {
      "name": "Webhook Inbound",
      "type": "n8n-nodes-base.webhook",
      "parameters": { "path": "client-escalation", "method": "POST" }
    },
    {
      "name": "AI Intent Triage",
      "type": "@n8n/n8n-nodes-langchain.agent",
      "parameters": { "model": "gpt-4o-mini", "structuredOutput": true }
    },
    {
      "name": "Dispatch Resolution",
      "type": "n8n-nodes-base.slack",
      "parameters": { "channel": "#on-call-dev", "priority": "P0" }
    }
  ]
}`,
    projectPreview: {
      title: "Autonomous Customer Support Pipeline",
      stats: "Zero-Latency Human Handoff",
      badge: "High-Demand Skill",
    },
  },
  {
    id: "appdev",
    label: "Web & App Dev",
    icon: Globe,
    tagline: "Next.js, Full-Stack & AI Pair-Programming",
    title: "AI-Powered Full-Stack App Development",
    description:
      "Build and launch complete web applications 5x faster. Learn modern Next.js 15, React 19, Tailwind CSS, and Supabase while mastering AI-native pair programming workflows with Cursor, Claude Code, and GitHub Copilot.",
    techStack: ["Next.js 15", "React 19", "Tailwind CSS", "Supabase", "Cursor"],
    codeLang: "typescript",
    sampleCode: `// Next.js 15 Server Action with AI Stream Completion
"use server"

import { streamText } from "ai"
import { openai } from "@ai-sdk/openai"
import { createClient } from "@/utils/supabase/server"

export async function generateCustomRoadmap(skillGap: string[]) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const result = streamText({
    model: openai("gpt-4o"),
    system: "You are an elite Silicon Valley staff engineering mentor.",
    prompt: \`Design a 30-day curriculum addressing: \${skillGap.join(", ")}\`,
  })

  return result.toDataStreamResponse()
}`,
    projectPreview: {
      title: "Production AI SaaS with Stripe & Auth",
      stats: "Shipped in 14 Days",
      badge: "Full-Stack Portfolio",
    },
  },
  {
    id: "growth",
    label: "AI Marketing & Growth",
    icon: TrendingUp,
    tagline: "Programmatic SEO, Automated Content & Ads",
    title: "AI-Driven Digital Marketing & Growth",
    description:
      "Turn your technical skills into business leverage. Learn programmatic SEO, automated social distribution pipelines, AI copywriting psychology, and data-driven customer acquisition models that attract real paying users.",
    techStack: ["Programmatic SEO", "AI Content Engine", "Analytics", "Automation"],
    codeLang: "javascript",
    sampleCode: `// Programmatic SEO Generator: Build 500+ High-Rank Landing Pages
import { generateSEOMetadata, compilePageTemplate } from "@/lib/growth"

export async function generateAllCityPages(serviceType) {
  const cities = await getTargetGeos({ minPopulation: 100000 })
  
  return Promise.all(cities.map(async (geo) => {
    const pageContext = { service: serviceType, city: geo.name, zip: geo.primaryZip }
    const metadata = await generateSEOMetadata(pageContext)
    return compilePageTemplate({ ...pageContext, seo: metadata })
  }))
}`,
    projectPreview: {
      title: "100k Monthly Organic Traffic Engine",
      stats: "0 to 10k MRR Blueprint",
      badge: "Growth Engine",
    },
  },
]

export function AiStudentHero() {
  const [activeTabId, setActiveTabId] = useState("agents")
  const [viewMode, setViewMode] = useState<"visual" | "code">("visual")
  const currentDomain = AI_DOMAINS.find((d) => d.id === activeTabId) || AI_DOMAINS[0]

  return (
    <section className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-border/60 bg-gradient-to-b from-background via-background to-secondary/30 dark:from-[#0B0E14] dark:via-[#0E121A] dark:to-[#0B0E14]">
      {/* 3D Three.js Interactive Neural Particle Mesh Backdrop */}
      <div className="absolute inset-0 w-full h-[620px] pointer-events-none opacity-45 dark:opacity-55 -z-10 [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_75%)] overflow-hidden">
        <NeuralNetworkCanvas domainId={activeTabId} className="w-full h-full" />
      </div>

      {/* Background Soft Glow Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-[#0D6EFD]/10 dark:bg-[#0D6EFD]/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">

        {/* ==============================================================
            1. TOP HERO BADGE & HEADLINE
        ============================================================== */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#0D6EFD]/30 bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#3B82F6] text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>Built for Students & Young Builders • The Modern Tech & AI Era</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-[1.12]">
            Master AI, Build Real Apps &amp; Automate Everything with{" "}
            <span className="text-[#0D6EFD] dark:text-[#38BDF8]">1-on-1 Mentorship.</span>
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            The simplest, most practical academy for students. Master Autonomous AI Agents, Machine Learning, Workflow Automations, and Full-Stack App Development through live interactive workshops and personalized guidance.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-7 py-3 rounded-[9px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white font-semibold text-sm transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <span>Start Learning Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#mentorship"
              className="w-full sm:w-auto px-6 py-3 rounded-[9px] border border-border dark:border-white/10 bg-card hover:bg-secondary dark:hover:bg-[#161D2B] text-foreground font-semibold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Users className="w-4 h-4 text-[#0D6EFD]" />
              <span>Explore Live Classes &amp; Mentorship</span>
            </a>
          </div>

          {/* Student Trust Checklist */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-y-2 gap-x-5 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>100% Free Starter Path</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Weekly Live Interactive Classes</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Personal 1-on-1 Code Reviews</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Portfolio Proof to Land Jobs</span>
            </div>
          </div>
        </div>

        {/* ==============================================================
            2. INTERACTIVE AI TECH PLAYGROUND (HERO BENTO)
        ============================================================== */}
        <div className="rounded-[16px] border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0F141E]/90 backdrop-blur-xl shadow-xl overflow-hidden">
          {/* Domain Tabs Navigation */}
          <div className="p-2 sm:p-3 border-b border-border/60 dark:border-white/10 bg-secondary/40 dark:bg-[#121824] flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {AI_DOMAINS.map((domain) => {
              const Icon = domain.icon
              const isActive = domain.id === activeTabId
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveTabId(domain.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-[9px] text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0D6EFD] text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/70 dark:hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{domain.label}</span>
                </button>
              )
            })}
          </div>

          {/* Interactive Domain Overview Bento Body */}
          <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: Domain Description & Project Showcase */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0D6EFD] uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#0D6EFD]" />
                <span>{currentDomain.tagline}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight leading-snug">
                {currentDomain.title}
              </h2>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {currentDomain.description}
              </p>

              {/* Technologies Learned */}
              <div className="space-y-1.5 pt-1">
                <div className="text-[11px] font-mono uppercase text-muted-foreground font-semibold">
                  Technologies You Will Master:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentDomain.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-[6px] text-xs font-mono font-medium bg-secondary dark:bg-[#161D2B] border border-border/80 dark:border-white/10 text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Capstone Project Preview Card */}
              <div className="p-3.5 rounded-[12px] border border-border/80 dark:border-white/10 bg-secondary/30 dark:bg-[#141A26] flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold text-foreground">
                      {currentDomain.projectPreview.title}
                    </span>
                  </div>
                  <div className="text-[11px] text-muted-foreground font-mono">
                    {currentDomain.projectPreview.stats}
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded-[6px] text-[10px] font-mono font-semibold bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/25 whitespace-nowrap">
                  {currentDomain.projectPreview.badge}
                </span>
              </div>
            </div>

            {/* Right: Live Interactive Visual Architecture / Code Preview Box */}
            <div className="lg:col-span-6 rounded-[14px] border border-border/80 dark:border-white/10 bg-[#0B0E14] text-slate-100 shadow-xl overflow-hidden flex flex-col font-mono text-xs">
              {/* Window Header with Visual Mode Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-white/[0.03] border-b border-white/10 text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[10px] text-slate-400 hidden sm:inline">
                    {activeTabId}.flow
                  </span>
                </div>

                {/* View Mode Segment Switcher */}
                <div className="flex items-center p-0.5 rounded-[7px] bg-white/[0.06] border border-white/10">
                  <button
                    onClick={() => setViewMode("visual")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] text-[10px] font-semibold transition-all cursor-pointer ${
                      viewMode === "visual"
                        ? "bg-[#0D6EFD] text-white shadow-xs"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Eye className="w-3 h-3" />
                    <span>Visual Architecture</span>
                  </button>

                  <button
                    onClick={() => setViewMode("code")}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-[5px] text-[10px] font-semibold transition-all cursor-pointer ${
                      viewMode === "code"
                        ? "bg-[#0D6EFD] text-white shadow-xs"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <FileCode className="w-3 h-3" />
                    <span>Source Code</span>
                  </button>
                </div>
              </div>

              {/* Dynamic View Body */}
              <div className="min-h-[290px] flex flex-col justify-center">
                {viewMode === "visual" ? (
                  <HeroDomainVisualizer domainId={activeTabId} />
                ) : (
                  <div className="p-4 space-y-2">
                    <pre className="overflow-x-auto text-[11px] leading-relaxed text-slate-300 py-1 font-mono selection:bg-[#0D6EFD]/40 max-h-[250px] scrollbar-thin">
                      <code>{currentDomain.sampleCode}</code>
                    </pre>
                  </div>
                )}
              </div>

              {/* Bottom Interactive Terminal Status */}
              <div className="p-3 bg-white/[0.02] border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#0D6EFD]" />
                  <span>Interactive Sandboxes &amp; Real-Time Execution</span>
                </span>
                <Link
                  href="/courses"
                  className="text-[#38BDF8] hover:underline font-semibold flex items-center gap-1"
                >
                  <span>Explore Curriculum</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
