"use client"

import React, { useState } from "react"
import Link from "next/link"
import { CheckCircle2, Lock, Zap, Sparkles, ArrowRight, Target } from "lucide-react"
import {
  HandDrawnArrow,
  SquiggleUnderline,
  SparkStar,
  EditorialStamp,
} from "./doodle-library"

interface DagNode {
  id: string
  name: string
  status: "mastered" | "in_progress" | "next_up" | "locked"
  progress: number
  desc: string
  unlockedRole: string
  x: number
  y: number
}

const DAG_NODES: DagNode[] = [
  {
    id: "python",
    name: "PYTHON",
    status: "mastered",
    progress: 100,
    desc: "Loops, functions, classes, and working with data.",
    unlockedRole: "Python Developer",
    x: 50,
    y: 86,
  },
  {
    id: "llm",
    name: "LLM FOUNDATIONS",
    status: "mastered",
    progress: 100,
    desc: "How language models work, prompts, and text generation.",
    unlockedRole: "AI Prompt Specialist",
    x: 32,
    y: 62,
  },
  {
    id: "vectordb",
    name: "VECTOR DB",
    status: "mastered",
    progress: 100,
    desc: "Searching through documents and text at high speed.",
    unlockedRole: "Search Systems Developer",
    x: 68,
    y: 62,
  },
  {
    id: "rag",
    name: "RAG SYSTEMS",
    status: "in_progress",
    progress: 72,
    desc: "Connecting AI models to private notes and PDF documents.",
    unlockedRole: "AI Engineer Intern",
    x: 36,
    y: 38,
  },
  {
    id: "mcp",
    name: "MCP PROTOCOL",
    status: "next_up",
    progress: 15,
    desc: "Giving AI models access to tools, files, and web APIs.",
    unlockedRole: "AI Integrations Specialist",
    x: 64,
    y: 38,
  },
  {
    id: "agents",
    name: "AI AGENTS",
    status: "locked",
    progress: 0,
    desc: "Building autonomous AI assistants that solve multi-step problems.",
    unlockedRole: "AI Software Engineer (₹24 - 32 LPA)",
    x: 50,
    y: 12,
  },
]

export function EditorialSkillGraphSection() {
  const [selectedNode, setSelectedNode] = useState<DagNode>(DAG_NODES[3])

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F9FF] dark:bg-[#111827] border-b border-[#E2E8F0] dark:border-white/10" data-purpose="editorial-skill-graph-section">
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#E2E8F0] dark:border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EditorialStamp>05 / ROADMAP</EditorialStamp>
              <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest">
                {"//"} YOUR LEARNING PROGRESS
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black text-[#111827] dark:text-white tracking-tight uppercase leading-[0.95]">
              DYNAMIC SKILL <br />
              <span className="text-[#1C49C2] dark:text-[#0D6EFD]">GRAPH.</span>
            </h2>

            <div className="flex items-center gap-2 mt-3">
              <p className="font-mono text-sm sm:text-base font-bold text-gray-700 dark:text-gray-300">
                Track your progress clearly. See what you have learned and what comes next.
              </p>
              <SparkStar className="w-4 h-4 text-[#FACC15]" />
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono font-bold">
            <span className="flex items-center gap-1.5 text-emerald-600">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Mastered
            </span>
            <span className="flex items-center gap-1.5 text-[#1C49C2] dark:text-[#F97316]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1C49C2] dark:bg-[#F97316] animate-ping" />
              In Progress
            </span>
            <span className="flex items-center gap-1.5 text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
              Locked Target
            </span>
          </div>
        </div>

        {/* Graph + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Visual DAG Canvas */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#161C26] border-2 border-gray-900/20 dark:border-white/20 p-6 sm:p-8 relative min-h-[440px] overflow-hidden">
            {/* SVG Connecting Edges */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              {/* Python -> LLM */}
              <line x1="50%" y1="86%" x2="32%" y2="62%" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4 2" />
              {/* Python -> Vector DB */}
              <line x1="50%" y1="86%" x2="68%" y2="62%" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4 2" />
              {/* LLM -> RAG */}
              <line x1="32%" y1="62%" x2="36%" y2="38%" stroke="#1C49C2" strokeWidth="3" />
              {/* Vector DB -> RAG */}
              <line x1="68%" y1="62%" x2="36%" y2="38%" stroke="#1C49C2" strokeWidth="2.5" />
              {/* Vector DB -> MCP */}
              <line x1="68%" y1="62%" x2="64%" y2="38%" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="3 3" />
              {/* RAG -> AI Agents */}
              <line x1="36%" y1="38%" x2="50%" y2="12%" stroke="#F97316" strokeWidth="3" strokeDasharray="4 4" />
              {/* MCP -> AI Agents */}
              <line x1="64%" y1="38%" x2="50%" y2="12%" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="3 3" />
            </svg>

            {/* Nodes */}
            <div className="relative w-full h-96">
              {DAG_NODES.map((node) => {
                const isSelected = selectedNode.id === node.id

                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 font-mono text-xs font-bold transition-all cursor-pointer ${
                      isSelected ? "scale-110 z-20" : "hover:scale-105 z-10"
                    }`}
                  >
                    <div
                      className={`px-3.5 py-1.5 rounded-xl border-2 flex items-center gap-2 ${
                        node.status === "mastered"
                          ? "bg-emerald-500 text-white border-emerald-600"
                          : node.status === "in_progress"
                          ? "bg-[#1C49C2] dark:bg-[#F97316] text-white border-white animate-pulse"
                          : node.status === "next_up"
                          ? "bg-amber-400 text-gray-950 border-amber-500"
                          : "bg-gray-200 dark:bg-gray-800 text-gray-500 border-gray-300 dark:border-gray-700"
                      }`}
                    >
                      {node.status === "mastered" ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : node.status === "in_progress" ? (
                        <Zap className="w-3.5 h-3.5" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                      <span>{node.name}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Detail Card */}
          <div className="lg:col-span-5 p-7 rounded-3xl bg-white dark:bg-[#161C26] border-2 border-gray-900/20 dark:border-white/20 font-mono space-y-4">
            <div className="flex items-center justify-between pb-3 border-b-2 border-gray-900/10 dark:border-white/10">
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-bold">NODE TELEMETRY</span>
                <h3 className="text-xl font-black text-[#111827] dark:text-white">{selectedNode.name}</h3>
              </div>
              <span className="text-2xl font-black text-[#1C49C2] dark:text-[#F97316]">
                {selectedNode.progress}%
              </span>
            </div>

            <p className="text-xs text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
              {selectedNode.desc}
            </p>

            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/30 text-xs">
              <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400 block mb-0.5">
                UNLOCKED CAREER TARGET:
              </span>
              <span className="font-bold text-gray-900 dark:text-white">{selectedNode.unlockedRole}</span>
            </div>

            <Link
              href="/practice"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold bg-[#1C49C2] hover:bg-[#0D6EFD] text-white uppercase tracking-wider"
            >
              <span>Practice This Node</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
