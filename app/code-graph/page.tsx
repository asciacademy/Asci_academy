"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Network, GitFork, Workflow, FileText, RefreshCw } from "lucide-react"

type ViewTab = "graph" | "tree" | "callflow" | "report"

const VIEW_URLS: Record<ViewTab, string> = {
  graph: "/code-graph/graph.html",
  tree: "/code-graph/tree.html",
  callflow: "/code-graph/callflow.html",
  report: "",
}

export default function CodebaseVisualizerPage() {
  const [activeTab, setActiveTab] = useState<ViewTab>("graph")

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#FAFAF8] text-[#171717] font-sans">
      {/* Top Header */}
      <header className="h-14 bg-[#111111] text-white px-5 flex items-center justify-between border-b border-[#222222] shrink-0 z-20">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#A0A0A0] hover:text-white transition-colors mr-2 px-2 py-1 rounded bg-[#1C1C1E] border border-[#2C2C2E]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Academy</span>
          </Link>

          <span className="bg-[#F05A00] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
            ASCI Engine
          </span>
          <h1 className="text-sm font-semibold tracking-tight text-white hidden sm:inline-block">
            Codebase Knowledge Graph &amp; Architecture
          </h1>
        </div>

        {/* Stats Pill */}
        <div className="hidden md:flex items-center gap-4 text-xs font-mono text-[#A0A0A0] bg-[#1C1C1E] px-3.5 py-1.5 rounded-full border border-[#2C2C2E]">
          <span>Nodes: <strong className="text-white">7,268</strong></span>
          <span className="text-[#444]">•</span>
          <span>Edges: <strong className="text-white">22,701</strong></span>
          <span className="text-[#444]">•</span>
          <span>Communities: <strong className="text-white">226</strong></span>
          <span className="text-[#444]">•</span>
          <span className="text-[#F05A00]">99% Extracted</span>
        </div>
      </header>

      {/* Navigation Sub-bar */}
      <nav className="h-12 bg-white border-b border-[#E6E6E3] px-4 flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab("graph")}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === "graph"
                ? "bg-[#F05A00]/10 text-[#F05A00] font-semibold border border-[#F05A00]/30"
                : "text-[#667085] hover:text-[#171717] hover:bg-[#F4F4F2] border border-transparent"
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Force Network Graph</span>
          </button>

          <button
            onClick={() => setActiveTab("tree")}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === "tree"
                ? "bg-[#F05A00]/10 text-[#F05A00] font-semibold border border-[#F05A00]/30"
                : "text-[#667085] hover:text-[#171717] hover:bg-[#F4F4F2] border border-transparent"
            }`}
          >
            <GitFork className="w-3.5 h-3.5" />
            <span>Hierarchy Tree</span>
          </button>

          <button
            onClick={() => setActiveTab("callflow")}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === "callflow"
                ? "bg-[#F05A00]/10 text-[#F05A00] font-semibold border border-[#F05A00]/30"
                : "text-[#667085] hover:text-[#171717] hover:bg-[#F4F4F2] border border-transparent"
            }`}
          >
            <Workflow className="w-3.5 h-3.5" />
            <span>Architecture &amp; Call Flows</span>
          </button>

          <button
            onClick={() => setActiveTab("report")}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === "report"
                ? "bg-[#F05A00]/10 text-[#F05A00] font-semibold border border-[#F05A00]/30"
                : "text-[#667085] hover:text-[#171717] hover:bg-[#F4F4F2] border border-transparent"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Architecture Report</span>
          </button>
        </div>

        {activeTab !== "report" && (
          <a
            href={VIEW_URLS[activeTab]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[#667085] hover:text-[#171717] px-2.5 py-1 rounded border border-[#E6E6E3] hover:border-[#CCCCCC] bg-white transition-colors"
          >
            <span>Open in Full Tab</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </nav>

      {/* Main View Area */}
      <main className="flex-1 relative bg-black">
        {activeTab !== "report" ? (
          <iframe
            key={activeTab}
            src={VIEW_URLS[activeTab]}
            title={`Codebase View - ${activeTab}`}
            className="w-full h-full border-none block"
          />
        ) : (
          <div className="absolute inset-0 bg-[#FAFAF8] overflow-y-auto p-6 md:p-12">
            <div className="max-w-4xl mx-auto bg-white border border-[#E6E6E3] rounded-xl p-6 md:p-10 shadow-sm">
              <div className="border-b border-[#E6E6E3] pb-6 mb-8">
                <span className="text-xs font-mono font-medium text-[#F05A00] uppercase tracking-wider">
                  Automated Extraction
                </span>
                <h2 className="text-2xl font-bold text-[#171717] mt-1 tracking-tight">
                  ASCI Academy Architecture Intelligence
                </h2>
                <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                  Deterministic AST extraction over 1,634 code files using Graphify. Maps functions, hooks, state stores, database migrations, and testing boundaries.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                <div className="p-4 rounded-lg bg-[#FAFAF8] border border-[#E6E6E3]">
                  <div className="text-2xl font-bold font-mono text-[#F05A00]">7,268</div>
                  <div className="text-xs text-[#667085] mt-1 font-medium">Syntactic Nodes</div>
                </div>
                <div className="p-4 rounded-lg bg-[#FAFAF8] border border-[#E6E6E3]">
                  <div className="text-2xl font-bold font-mono text-[#F05A00]">22,701</div>
                  <div className="text-xs text-[#667085] mt-1 font-medium">Dependency Edges</div>
                </div>
                <div className="p-4 rounded-lg bg-[#FAFAF8] border border-[#E6E6E3]">
                  <div className="text-2xl font-bold font-mono text-[#F05A00]">226</div>
                  <div className="text-xs text-[#667085] mt-1 font-medium">Communities</div>
                </div>
                <div className="p-4 rounded-lg bg-[#FAFAF8] border border-[#E6E6E3]">
                  <div className="text-2xl font-bold font-mono text-[#F05A00]">1,634</div>
                  <div className="text-xs text-[#667085] mt-1 font-medium">Analyzed Files</div>
                </div>
              </div>

              {/* Key Hubs */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-[#171717] mb-3">Core Navigational Hubs</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "cn (utility)",
                    "useAuthSession",
                    "OpportunityIntelligence",
                    "normalization-pipeline.ts",
                    "system-store.ts",
                    "readiness-engine.ts",
                    "code-runner.ts",
                    "practice-catalog-data.ts",
                    "unified-course-player.tsx",
                    "growth-crm-os",
                  ].map((hub) => (
                    <span
                      key={hub}
                      className="px-2.5 py-1 rounded bg-[#F4F4F2] border border-[#E6E6E3] font-mono text-xs text-[#333333]"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>

              {/* Shortcuts to other views */}
              <div>
                <h3 className="text-sm font-semibold text-[#171717] mb-3">Launch Visual Explorers</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => setActiveTab("graph")}
                    className="p-4 rounded-lg bg-[#FAFAF8] border border-[#E6E6E3] hover:border-[#F05A00] hover:bg-white text-left transition-all group"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#171717] group-hover:text-[#F05A00]">
                      <Network className="w-4 h-4 text-[#F05A00]" />
                      <span>Network Graph</span>
                    </div>
                    <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                      Force-directed node graph. Search any component, zoom, and isolate clusters.
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveTab("tree")}
                    className="p-4 rounded-lg bg-[#FAFAF8] border border-[#E6E6E3] hover:border-[#F05A00] hover:bg-white text-left transition-all group"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#171717] group-hover:text-[#F05A00]">
                      <GitFork className="w-4 h-4 text-[#F05A00]" />
                      <span>Hierarchy Tree</span>
                    </div>
                    <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                      D3 collapsible component tree showing deep modular relationships.
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveTab("callflow")}
                    className="p-4 rounded-lg bg-[#FAFAF8] border border-[#E6E6E3] hover:border-[#F05A00] hover:bg-white text-left transition-all group"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#171717] group-hover:text-[#F05A00]">
                      <Workflow className="w-4 h-4 text-[#F05A00]" />
                      <span>Call Flows</span>
                    </div>
                    <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">
                      Interactive Mermaid diagrams showing execution flow and data pathways.
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
