"use client"

import React, { useState } from "react"
import { CheckCircle2, Lock, Sparkles, ArrowRight, Zap, Target, BookOpen } from "lucide-react"

interface SkillNode {
  id: string
  name: string
  level: string
  status: "mastered" | "in_progress" | "next_up" | "locked"
  progress: number
  description: string
  projects: string[]
  unlockedOpportunities: string[]
  x: number // percentage
  y: number // percentage
}

const SKILL_NODES: SkillNode[] = [
  {
    id: "python",
    name: "PYTHON",
    level: "Core Foundation",
    status: "mastered",
    progress: 100,
    description: "Object-oriented architecture, type hints, async IO, and high-throughput vector processing.",
    projects: ["CLI Task Engine", "Async HTTP Parser"],
    unlockedOpportunities: ["Python Microservices Intern", "Junior Backend Fellow"],
    x: 50,
    y: 86,
  },
  {
    id: "llm",
    name: "LLM FOUNDATIONS",
    level: "Core Architecture",
    status: "mastered",
    progress: 100,
    description: "Transformer mechanics, tokenization, embeddings, context window management, and inference optimization.",
    projects: ["Prompt Benchmark Suite", "Token Latency Profiler"],
    unlockedOpportunities: ["LLM Applications Intern"],
    x: 32,
    y: 62,
  },
  {
    id: "vectordb",
    name: "VECTOR DB",
    level: "Core Storage",
    status: "mastered",
    progress: 100,
    description: "HNSW indexing, cosine similarity, pgvector, hybrid search, and semantic metadata filtering.",
    projects: ["Vector Similarity Indexer", "FastAPI Semantic Search"],
    unlockedOpportunities: ["Pinecone / Weaviate Developer Fellow"],
    x: 68,
    y: 62,
  },
  {
    id: "rag",
    name: "RAG SYSTEMS",
    level: "Advanced Pipeline",
    status: "in_progress",
    progress: 72,
    description: "Reciprocal rank fusion, semantic chunking, re-ranking models, and hallucination guardrails.",
    projects: ["Enterprise Docs RAG System", "Multi-hop Q&A Pipeline"],
    unlockedOpportunities: ["Acme Labs AI Engineer Intern", "Microsoft AI Challenge 2026"],
    x: 36,
    y: 38,
  },
  {
    id: "mcp",
    name: "MCP PROTOCOL",
    level: "Protocol Spec",
    status: "next_up",
    progress: 15,
    description: "Model Context Protocol tools, resource servers, client bridges, and agentic capability schemas.",
    projects: ["Custom MCP Filesystem Server", "Database Connector Tool"],
    unlockedOpportunities: ["Agent Infrastructure Engineer", "Claude Ecosystem Fellow"],
    x: 64,
    y: 38,
  },
  {
    id: "agents",
    name: "AI AGENTS",
    level: "Capstone Target",
    status: "locked",
    progress: 0,
    description: "Autonomous planning loops, tool use execution, reflection cycles, and multi-agent consensus protocols.",
    projects: ["Autonomous SWE Agent", "Multi-Agent Research Council"],
    unlockedOpportunities: ["AI Engineer Role (₹18-24 LPA)", "Global Agentic Hackathon Grand Prize"],
    x: 50,
    y: 12,
  },
]

export function SkillGraph() {
  const [selectedNode, setSelectedNode] = useState<SkillNode>(SKILL_NODES[3]) // Default to RAG (in-progress)

  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-white dark:bg-[#0B0E14] border-t border-gray-200 dark:border-gray-800" data-purpose="skill-graph-section">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-[#1C49C2]/10 dark:bg-[#F05A00]/10 text-[#1C49C2] dark:text-[#F05A00] mb-2 border border-[#1C49C2]/20 dark:border-[#F05A00]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SIGNATURE ASCI CAPABILITY GRAPH</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              Your Dynamic Skill Dependency Graph
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1.5 max-w-xl">
              Forget flat percentage bars. See exactly what you know, your prerequisite dependencies, and the precise capability you need to unlock top-tier roles.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Mastered
            </span>
            <span className="flex items-center gap-1.5 text-[#1C49C2] dark:text-[#F05A00]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1C49C2] dark:bg-[#F05A00] animate-pulse" />
              In Progress
            </span>
            <span className="flex items-center gap-1.5 text-amber-500">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              Next Up
            </span>
            <span className="flex items-center gap-1.5 text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-gray-700" />
              Locked Target
            </span>
          </div>
        </div>

        {/* 2-Column Layout: Visual DAG on Left, Skill Telemetry on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT: SVG Visual DAG Graph */}
          <div className="lg:col-span-7 rounded-2xl bg-gray-50/70 dark:bg-[#121620] border border-gray-200 dark:border-gray-800 p-6 sm:p-8 relative min-h-[460px] flex items-center justify-center overflow-hidden">
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#1C49C2_1px,transparent_1px)] dark:bg-[radial-gradient(#F05A00_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

            {/* SVG Connecting Edges */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="edge-active" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#1C49C2" />
                </linearGradient>
                <linearGradient id="edge-target" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#1C49C2" />
                  <stop offset="100%" stopColor="#F05A00" />
                </linearGradient>
              </defs>

              {/* Python -> LLM */}
              <line x1="50%" y1="86%" x2="32%" y2="62%" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4 2" />
              {/* Python -> Vector DB */}
              <line x1="50%" y1="86%" x2="68%" y2="62%" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4 2" />
              {/* LLM -> RAG */}
              <line x1="32%" y1="62%" x2="36%" y2="38%" stroke="url(#edge-active)" strokeWidth="3" />
              {/* Vector DB -> RAG */}
              <line x1="68%" y1="62%" x2="36%" y2="38%" stroke="url(#edge-active)" strokeWidth="2.5" />
              {/* Vector DB -> MCP */}
              <line x1="68%" y1="62%" x2="64%" y2="38%" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="3 3" />
              {/* RAG -> AI Agents */}
              <line x1="36%" y1="38%" x2="50%" y2="12%" stroke="url(#edge-target)" strokeWidth="3" strokeDasharray="4 4" />
              {/* MCP -> AI Agents */}
              <line x1="64%" y1="38%" x2="50%" y2="12%" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="3 3" />
            </svg>

            {/* Interactive Graph Nodes */}
            <div className="relative w-full h-96">
              {SKILL_NODES.map((node) => {
                const isSelected = selectedNode.id === node.id

                const nodeStatusStyles = {
                  mastered: "bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.35)] border-emerald-400",
                  in_progress: "bg-[#1C49C2] dark:bg-[#F05A00] text-white shadow-[0_0_20px_rgba(28,73,194,0.4)] border-white animate-pulse",
                  next_up: "bg-amber-500 text-white border-amber-300 shadow-md",
                  locked: "bg-gray-200 dark:bg-gray-800 text-gray-500 border-gray-300 dark:border-gray-700",
                }[node.status]

                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-transform duration-200 ${
                      isSelected ? "scale-110 z-20" : "hover:scale-105 z-10"
                    }`}
                  >
                    <div
                      className={`px-3 py-1.5 rounded-xl border-2 flex items-center gap-2 font-mono font-bold text-xs tracking-wider transition-all ${nodeStatusStyles} ${
                        isSelected ? "ring-4 ring-[#1C49C2]/30 dark:ring-[#F05A00]/40" : ""
                      }`}
                    >
                      {node.status === "mastered" ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : node.status === "in_progress" ? (
                        <Zap className="w-3.5 h-3.5" />
                      ) : node.status === "next_up" ? (
                        <Sparkles className="w-3.5 h-3.5" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                      <span>{node.name}</span>
                      {node.progress > 0 && node.progress < 100 && (
                        <span className="text-[10px] font-sans opacity-90">{node.progress}%</span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* RIGHT: Selected Skill Telemetry Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#121620] border border-gray-200 dark:border-gray-800 p-6 sm:p-7 shadow-sm flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-400">
                    {selectedNode.level}
                  </span>
                  <h3 className="text-xl font-black text-gray-900 dark:text-white mt-0.5">
                    {selectedNode.name}
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-2xl font-black text-[#1C49C2] dark:text-[#F05A00]">
                    {selectedNode.progress}%
                  </span>
                  <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    MASTERY
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden mt-4">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    selectedNode.status === "mastered"
                      ? "bg-emerald-500"
                      : "bg-[#1C49C2] dark:bg-[#F05A00]"
                  }`}
                  style={{ width: `${selectedNode.progress}%` }}
                />
              </div>

              <p className="text-xs text-gray-600 dark:text-gray-300 mt-4 leading-relaxed">
                {selectedNode.description}
              </p>

              {/* Verifiable Projects */}
              <div className="mt-5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2">
                  VERIFIED CAPSTONE PROJECTS
                </span>
                <div className="space-y-1.5">
                  {selectedNode.projects.map((proj) => (
                    <div
                      key={proj}
                      className="flex items-center gap-2 text-xs font-semibold text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-800/60 px-3 py-1.5 rounded-lg border border-gray-200/60 dark:border-gray-700"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1C49C2] dark:bg-[#F05A00]" />
                      <span>{proj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Unlocked Opportunities */}
              <div className="mt-5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2">
                  UNLOCKED CAREER OPPORTUNITIES
                </span>
                <div className="space-y-1.5">
                  {selectedNode.unlockedOpportunities.map((opp) => (
                    <div
                      key={opp}
                      className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800/40"
                    >
                      <Target className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{opp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3">
              <span className="text-xs text-gray-500">
                Ready for next milestone?
              </span>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1C49C2] hover:bg-[#143796] dark:bg-[#F05A00] dark:hover:bg-[#D44F00] text-white shadow-sm transition-all"
              >
                <span>Launch Practice Lab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
