"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Play,
  RotateCcw,
  CheckCircle2,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  Database,
  Server,
  Zap,
  Network,
  Share2,
  GitBranch,
  Search,
  ArrowDownUp,
  RefreshCw,
  Laptop,
} from "lucide-react"

// Types
type AlgorithmType = "searching" | "sorting" | "graph" | "trees"

export function LandingSimulationLearningSection() {
  // -------------------------------------------------------------------------
  // 1. ALGORITHMS ENGINE STATE & LOGIC
  // -------------------------------------------------------------------------
  const [algoTab, setAlgoTab] = useState<AlgorithmType>("searching")

  // --- Searching (Binary Search) ---
  const searchArray = [4, 9, 15, 23, 42, 58, 77, 91]
  const [searchTarget, setSearchTarget] = useState<number>(42)
  const [searchStep, setSearchStep] = useState<number>(0)

  const getBinarySearchState = (step: number, target: number) => {
    if (target === 42) {
      if (step === 0) return { l: 0, r: 7, mid: 3, val: 23, text: "nums[mid=3] = 23 < 42 → Target in upper half. Set Low = mid + 1 (4)." }
      if (step === 1) return { l: 4, r: 7, mid: 5, val: 58, text: "nums[mid=5] = 58 > 42 → Target in lower half. Set High = mid - 1 (4)." }
      return { l: 4, r: 4, mid: 4, val: 42, text: "nums[mid=4] = 42 == 42 → Match confirmed! Terminated in 3 iterations (O(log 8))." }
    } else if (target === 15) {
      if (step === 0) return { l: 0, r: 7, mid: 3, val: 23, text: "nums[mid=3] = 23 > 15 → Target in lower half. Set High = mid - 1 (2)." }
      if (step === 1) return { l: 0, r: 2, mid: 1, val: 9, text: "nums[mid=1] = 9 < 15 → Target in upper sub-half. Set Low = mid + 1 (2)." }
      return { l: 2, r: 2, mid: 2, val: 15, text: "nums[mid=2] = 15 == 15 → Match confirmed! Terminated in 3 iterations." }
    } else {
      if (step === 0) return { l: 0, r: 7, mid: 3, val: 23, text: "nums[mid=3] = 23 < 77 → Target in upper half. Set Low = mid + 1 (4)." }
      if (step === 1) return { l: 4, r: 7, mid: 5, val: 58, text: "nums[mid=5] = 58 < 77 → Target in upper sub-half. Set Low = mid + 1 (6)." }
      return { l: 6, r: 7, mid: 6, val: 77, text: "nums[mid=6] = 77 == 77 → Match confirmed! Terminated in 3 iterations." }
    }
  }
  const currentSearch = getBinarySearchState(searchStep, searchTarget)

  // --- Sorting (QuickSort Partitioning) ---
  const [sortStep, setSortStep] = useState<number>(0)
  const sortStages = [
    {
      arr: [48, 12, 86, 34, 19, 62, 5],
      pivotIdx: 3,
      desc: "Initial array. Pivot selected at index 3 (value = 34). Begin Lomuto/Hoare partition.",
    },
    {
      arr: [12, 19, 5, 34, 48, 86, 62],
      pivotIdx: 3,
      desc: "Partitioned: items < 34 moved left [12, 19, 5]; items > 34 moved right [48, 86, 62].",
    },
    {
      arr: [5, 12, 19, 34, 48, 62, 86],
      pivotIdx: 3,
      desc: "Recursive sub-arrays partitioned and merged. Array fully sorted in O(N log N) average time.",
    },
  ]

  // --- Graph Traversal (Breadth-First Search) ---
  const [graphStep, setGraphStep] = useState<number>(0)
  const graphNodes = [
    { id: "A", x: 70, y: 70, level: 0 },
    { id: "B", x: 190, y: 35, level: 1 },
    { id: "C", x: 190, y: 105, level: 1 },
    { id: "D", x: 310, y: 35, level: 2 },
    { id: "E", x: 310, y: 105, level: 2 },
    { id: "F", x: 420, y: 70, level: 3 },
  ]
  const graphEdges = [
    { from: "A", to: "B" },
    { from: "A", to: "C" },
    { from: "B", to: "D" },
    { from: "C", to: "E" },
    { from: "D", to: "F" },
    { from: "E", to: "F" },
  ]
  const graphStepsData = [
    { visited: ["A"], queue: ["A"], current: "A", desc: "Initialize queue with root node [A]. Distance = 0." },
    { visited: ["A", "B", "C"], queue: ["B", "C"], current: "A", desc: "Dequeue A. Explore neighbors [B, C]. Push to FIFO queue." },
    { visited: ["A", "B", "C", "D", "E"], queue: ["D", "E"], current: "B", desc: "Dequeue B & C. Explore level-2 neighbors [D, E]." },
    { visited: ["A", "B", "C", "D", "E", "F"], queue: ["F"], current: "F", desc: "Target node F reached via shortest path (3 hops). Traversal complete." },
  ]

  // --- Trees (AVL / Red-Black Rotation) ---
  const [treeBalanced, setTreeBalanced] = useState<boolean>(false)

  // -------------------------------------------------------------------------
  // 2. SYSTEMS ENGINE STATE & LOGIC
  // -------------------------------------------------------------------------
  const [systemRequestMode, setSystemRequestMode] = useState<"read-cache" | "write-queue">("read-cache")
  const [systemStep, setSystemStep] = useState<number>(0)
  const [isSystemActive, setIsSystemActive] = useState<boolean>(false)

  const handleRunSystemSim = (mode: "read-cache" | "write-queue") => {
    if (isSystemActive) return
    setSystemRequestMode(mode)
    setIsSystemActive(true)
    setSystemStep(1) // Client -> LB

    setTimeout(() => setSystemStep(2), 500)
    setTimeout(() => setSystemStep(3), 1000)
    setTimeout(() => setSystemStep(4), 1500)
    setTimeout(() => {
      setSystemStep(5)
      setIsSystemActive(false)
    }, 2000)
  }

  // -------------------------------------------------------------------------
  // 3. AI INFERENCE ENGINE STATE & LOGIC
  // -------------------------------------------------------------------------
  const [aiStep, setAiStep] = useState<number>(0)
  const [isAiRunning, setIsAiRunning] = useState<boolean>(false)

  const aiQueries = [
    {
      id: "q1",
      label: "RAG: Raft Safety Theorem",
      query: "How does Raft guarantee State Machine Safety across leader terms?",
      vectorSample: "[0.0412, -0.1983, 0.8841, ... 1536 dims]",
      similarity: "Cosine: 0.942",
      docSnippet: "Section 5.4.3: Leader Completeness guarantees that a leader contains all committed entries from prior terms.",
      response: "Grounded context confirmed: Raft ensures that if a log entry is committed in a given term, that entry will be present in the logs of the leaders for all higher-numbered terms.",
    },
    {
      id: "q2",
      label: "Vector Index: HNSW Search",
      query: "Why does HNSW use skip-list layers for nearest neighbor search?",
      vectorSample: "[0.1294, 0.6512, -0.3421, ... 1536 dims]",
      similarity: "Cosine: 0.918",
      docSnippet: "Hierarchical Navigable Small World graphs employ multi-layer proximity graphs with logarithmic search scaling.",
      response: "Grounded context confirmed: HNSW achieves O(log N) search complexity by navigating coarse long-range edges at higher layers before descending to fine-grained clusters.",
    },
  ]
  const [selectedAiQuery, setSelectedAiQuery] = useState(aiQueries[0])

  const handleRunAiSim = () => {
    if (isAiRunning) return
    setIsAiRunning(true)
    setAiStep(1) // Source Chunk
    setTimeout(() => setAiStep(2), 450) // Embedding
    setTimeout(() => setAiStep(3), 900) // ANN Retrieval
    setTimeout(() => setAiStep(4), 1350) // LLM Context
    setTimeout(() => {
      setAiStep(5) // Grounded Output
      setIsAiRunning(false)
    }, 1800)
  }

  return (
    <section id="simulations" className="py-16 sm:py-20 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E2E2E2] dark:border-[#232D3F] transition-colors">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        
        {/* ===================================================================
            SECTION HEADER: Compact & Editorial
            =================================================================== */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#1F1F1F] dark:text-[#0073E6] bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] px-2.5 py-0.5 rounded-md">
              SIMULATION-FIRST LEARNING
            </span>
          </div>

          <h2 className="font-sans font-bold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#1F1F1F] dark:text-[#FFFFFF]">
            Understand systems by watching them execute.
          </h2>

          <p className="font-sans text-[15px] sm:text-[16px] leading-relaxed text-[#383838] dark:text-[#D1D5DB] max-w-2xl">
            ASCI transforms difficult technical concepts into interactive experiences that students can explore, manipulate, and understand in real time.
          </p>
        </div>

        {/* ===================================================================
            SIMULATION CATEGORY 01 — ALGORITHMS & DATA STRUCTURES (Compact Card)
            =================================================================== */}
        <div className="rounded-2xl bg-[#F2F8FE]/60 dark:bg-[#111722]/70 border border-[#E2E8F0] dark:border-[#232D3F] p-5 sm:p-6 lg:p-7 space-y-5 shadow-xs">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E2E2E2] dark:border-[#232D3F]">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white font-mono text-[10.5px] font-bold uppercase tracking-wider">
                  01 // ALGORITHMS &amp; DATA STRUCTURES
                </span>
                <span className="font-mono text-[11.5px] text-[#727272] dark:text-[#727272]">Interactive Step-Through</span>
              </div>
              <h3 className="font-sans font-bold text-[22px] sm:text-[26px] text-[#1F1F1F] dark:text-[#FFFFFF] leading-tight">
                Inspect pointer state transitions, loop invariants, and asymptotic scaling.
              </h3>
            </div>

            {/* Algorithm Switcher Tabs: Compact */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E2E2] dark:border-[#232D3F]">
              {[
                { id: "searching", label: "Searching", icon: Search },
                { id: "sorting", label: "Sorting", icon: ArrowDownUp },
                { id: "graph", label: "Graph BFS", icon: Share2 },
                { id: "trees", label: "Balanced Trees", icon: GitBranch },
              ].map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setAlgoTab(tab.id as AlgorithmType)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-mono transition-all cursor-pointer ${
                      algoTab === tab.id
                        ? "bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white shadow-xs font-bold border border-[#0073E6]/40"
                        : "text-[#727272] dark:text-[#727272] hover:text-[#1F1F1F] dark:hover:text-[#FFFFFF]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Interactive Simulation Viewport: Compact */}
          <div>
            {/* SUB-VIEW 1: SEARCHING (Binary Search) */}
            {algoTab === "searching" && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#1F1F1F] dark:text-[#0073E6] uppercase">
                      Binary Search // Halves the search space
                    </span>
                    <p className="text-[13px] text-[#383838] dark:text-[#D1D5DB]">
                      O(log N) time complexity by comparing midpoint against target value.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSearchStep((prev) => Math.min(prev + 1, 2))}
                      disabled={searchStep >= 2}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B0E14] hover:bg-[#111722] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white text-[12px] font-semibold disabled:opacity-40 transition-all cursor-pointer shadow-2xs border border-[#0073E6]/30"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Next Step</span>
                    </button>
                    <button
                      onClick={() => setSearchStep(0)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] text-[#1F1F1F] dark:text-[#FFFFFF] text-[12px] font-medium hover:bg-[#F2F8FE] transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3 text-[#727272]" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* Target Value Picker */}
                <div className="flex items-center gap-2 text-[11.5px] font-mono">
                  <span className="text-[#727272] dark:text-[#727272] uppercase font-bold text-[10.5px]">Select Target:</span>
                  {[15, 42, 77].map((num) => (
                    <button
                      key={num}
                      onClick={() => {
                        setSearchTarget(num)
                        setSearchStep(0)
                      }}
                      className={`px-2.5 py-0.5 rounded-md border transition-all cursor-pointer ${
                        searchTarget === num
                          ? "bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white border-[#0073E6] font-bold shadow-2xs"
                          : "bg-[#FFFFFF] dark:bg-[#111722] text-[#383838] dark:text-[#D1D5DB] border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0073E6]/60"
                      }`}
                    >
                      target = {num}
                    </button>
                  ))}
                </div>

                {/* Array Visualization Canvas: Compact */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E2E2] dark:border-[#232D3F] space-y-3">
                  <div className="flex items-center justify-between text-[10.5px] font-mono text-[#727272] dark:text-[#727272] uppercase">
                    <span>Array Window: [{currentSearch.l} .. {currentSearch.r}]</span>
                    <span>Iteration {searchStep + 1} of 3</span>
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {searchArray.map((val, idx) => {
                      const isMid = idx === currentSearch.mid
                      const isLeft = idx === currentSearch.l
                      const isRight = idx === currentSearch.r
                      const inRange = idx >= currentSearch.l && idx <= currentSearch.r
                      const isFound = isMid && searchStep === 2 && val === searchTarget

                      return (
                        <div key={idx} className="flex flex-col items-center space-y-1">
                          <div className="h-4 font-mono text-[10.5px] font-bold">
                            {isMid ? (
                              <span className="text-[#0073E6] font-bold">MID</span>
                            ) : isLeft && isRight ? (
                              <span className="text-[#1F1F1F] dark:text-[#FFFFFF]">L=R</span>
                            ) : isLeft ? (
                              <span className="text-[#727272] dark:text-[#727272]">L</span>
                            ) : isRight ? (
                              <span className="text-[#727272] dark:text-[#727272]">R</span>
                            ) : null}
                          </div>

                          <div
                            className={`w-full h-11 rounded-lg border flex flex-col items-center justify-center font-mono font-bold transition-all duration-200 ${
                              isFound
                                ? "bg-[#0073E6] border-[#0073E6] text-white shadow-xs scale-105"
                                : isMid
                                ? "bg-[#F2F8FE] dark:bg-[#161D2B] border-[#0073E6] text-[#1F1F1F] dark:text-[#0073E6] scale-105 ring-1 ring-[#0073E6]/40"
                                : inRange
                                ? "bg-white dark:bg-[#111722] border-[#E2E2E2] dark:border-[#232D3F] text-[#1F1F1F] dark:text-[#FFFFFF]"
                                : "bg-[#E2E2E2]/50 dark:bg-[#0B0E14]/40 border-[#E2E2E2]/60 dark:border-[#232D3F]/40 text-[#727272] opacity-40"
                            }`}
                          >
                            <span className="text-[15px]">{val}</span>
                          </div>

                          <span className="text-[9.5px] font-mono text-[#727272] dark:text-[#727272]">[{idx}]</span>
                        </div>
                      )
                    })}
                  </div>

                  {/* Terminal Log */}
                  <div className="p-3 rounded-lg bg-[#07090E] text-[#E2E8F0] font-mono text-[11.5px] flex flex-wrap items-center justify-between gap-2 border border-[#232D3F]">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-[#0073E6]" />
                      <span>{currentSearch.text}</span>
                    </div>
                    <span className="text-[#0073E6] dark:text-[#38bdf8] text-[10.5px] font-semibold">
                      Window: {Math.max(1, currentSearch.r - currentSearch.l + 1)} elements
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-VIEW 2: SORTING (QuickSort Lomuto Partition) */}
            {algoTab === "sorting" && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#1F1F1F] dark:text-[#0073E6] uppercase">
                      QuickSort Partitioning // Divide and Conquer
                    </span>
                    <p className="text-[13px] text-[#383838] dark:text-[#D1D5DB]">
                      Selects a pivot element and partitions sub-arrays such that smaller values sit to its left.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSortStep((prev) => Math.min(prev + 1, 2))}
                      disabled={sortStep >= 2}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B0E14] hover:bg-[#111722] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white text-[12px] font-semibold disabled:opacity-40 transition-all cursor-pointer shadow-2xs border border-[#0073E6]/30"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Partition Step</span>
                    </button>
                    <button
                      onClick={() => setSortStep(0)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] text-[#1F1F1F] dark:text-[#FFFFFF] text-[12px] font-medium hover:bg-[#F2F8FE] transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3 text-[#727272]" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* Bar Chart Visualization: Compact */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E2E2] dark:border-[#232D3F] space-y-3">
                  <div className="flex items-center justify-between text-[10.5px] font-mono text-[#727272] dark:text-[#727272] uppercase">
                    <span>Array Bar Heights (Lomuto Partition)</span>
                    <span>Stage {sortStep + 1} of 3</span>
                  </div>

                  <div className="flex items-end justify-center gap-3 h-36 pt-2 pb-2 border-b border-[#E2E2E2] dark:border-[#232D3F]">
                    {sortStages[sortStep].arr.map((val, idx) => {
                      const isPivot = idx === sortStages[sortStep].pivotIdx
                      const heightPercent = Math.max(15, (val / 90) * 100)

                      return (
                        <div key={idx} className="flex flex-col items-center gap-1.5 flex-1 max-w-[48px]">
                          <span className="font-mono text-[10.5px] font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">{val}</span>
                          <motion.div
                            layout
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            style={{ height: `${heightPercent}%` }}
                            className={`w-full rounded-t-md transition-colors ${
                              isPivot
                                ? "bg-[#0073E6]"
                                : sortStep === 2
                                ? "bg-[#0073E6]"
                                : "bg-[#0B0E14] dark:bg-[#161D2B]"
                            }`}
                          />
                          <span className="text-[9.5px] font-mono text-[#727272] dark:text-[#727272]">
                            {isPivot ? "PIVOT" : `[${idx}]`}
                          </span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="p-3 rounded-lg bg-[#07090E] text-[#E2E8F0] font-mono text-[11.5px] flex items-center justify-between border border-[#232D3F]">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-[#0073E6]" />
                      <span>{sortStages[sortStep].desc}</span>
                    </div>
                    <span className="text-[#0073E6] dark:text-[#38bdf8] text-[10.5px] font-semibold">O(N log N) Avg</span>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-VIEW 3: GRAPH TRAVERSAL (BFS Queue Wave) */}
            {algoTab === "graph" && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#1F1F1F] dark:text-[#0073E6] uppercase">
                      Breadth-First Search (BFS) // Shortest Path
                    </span>
                    <p className="text-[13px] text-[#383838] dark:text-[#D1D5DB]">
                      Expands layer-by-layer using a FIFO queue to guarantee shortest path discovery.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setGraphStep((prev) => Math.min(prev + 1, 3))}
                      disabled={graphStep >= 3}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B0E14] hover:bg-[#111722] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white text-[12px] font-semibold disabled:opacity-40 transition-all cursor-pointer shadow-2xs border border-[#0073E6]/30"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Expand Wave</span>
                    </button>
                    <button
                      onClick={() => setGraphStep(0)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] text-[#1F1F1F] dark:text-[#FFFFFF] text-[12px] font-medium hover:bg-[#F2F8FE] transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3 text-[#727272]" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* SVG Graph Canvas: Compact */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E2E2] dark:border-[#232D3F] space-y-3">
                  <div className="flex items-center justify-between text-[10.5px] font-mono text-[#727272] dark:text-[#727272] uppercase">
                    <span>Directed Graph Topology (A → F Target)</span>
                    <span>Frontier Level: {graphStep}</span>
                  </div>

                  <div className="flex justify-center py-2 overflow-x-auto">
                    <svg viewBox="0 0 500 130" className="w-full max-w-[460px] h-[120px] overflow-visible">
                      {graphEdges.map((edge, i) => {
                        const fromNode = graphNodes.find((n) => n.id === edge.from)!
                        const toNode = graphNodes.find((n) => n.id === edge.to)!
                        const isTraversed =
                          graphStepsData[graphStep].visited.includes(edge.from) &&
                          graphStepsData[graphStep].visited.includes(edge.to)

                        return (
                          <line
                            key={i}
                            x1={fromNode.x}
                            y1={fromNode.y}
                            x2={toNode.x}
                            y2={toNode.y}
                            stroke={isTraversed ? "#0073E6" : "#CBD5E1"}
                            strokeWidth={isTraversed ? 2.5 : 1.5}
                            strokeDasharray={isTraversed ? "none" : "3 3"}
                            className="transition-all duration-300"
                          />
                        )
                      })}

                      {graphNodes.map((node) => {
                        const isVisited = graphStepsData[graphStep].visited.includes(node.id)
                        const isCurrent = graphStepsData[graphStep].current === node.id

                        return (
                          <g key={node.id} className="cursor-pointer">
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r={16}
                              fill={isCurrent ? "#0B0E14" : isVisited ? "#0073E6" : "#FFFFFF"}
                              stroke={isCurrent ? "#0073E6" : isVisited ? "#0073E6" : "#E2E2E2"}
                              strokeWidth={2}
                              className="transition-all duration-300"
                            />
                            <text
                              x={node.x}
                              y={node.y + 4}
                              textAnchor="middle"
                              fill={isCurrent || isVisited ? "#FFFFFF" : "#0B0E14"}
                              fontSize={11}
                              fontFamily="monospace"
                              fontWeight="bold"
                            >
                              {node.id}
                            </text>
                          </g>
                        )
                      })}
                    </svg>
                  </div>

                  <div className="p-3 rounded-lg bg-[#07090E] text-[#E2E8F0] font-mono text-[11.5px] flex flex-wrap items-center justify-between gap-2 border border-[#232D3F]">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-[#0073E6]" />
                      <span>{graphStepsData[graphStep].desc}</span>
                    </div>
                    <span className="text-[#0073E6] text-[10.5px] font-semibold">
                      Queue: [{graphStepsData[graphStep].queue.join(", ")}]
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-VIEW 4: TREES (AVL Tree Balancing) */}
            {algoTab === "trees" && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-[#1F1F1F] dark:text-[#0073E6] uppercase">
                      Balanced Trees // AVL Left-Right Rotation
                    </span>
                    <p className="text-[13px] text-[#383838] dark:text-[#D1D5DB]">
                      Maintains strict O(log N) depth by rotating imbalanced subtrees when balance factor exceeds ±1.
                    </p>
                  </div>

                  <button
                    onClick={() => setTreeBalanced((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B0E14] hover:bg-[#111722] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white text-[12px] font-semibold transition-all cursor-pointer shadow-2xs border border-[#0073E6]/30"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{treeBalanced ? "Unbalance (Insert 25)" : "Perform AVL Rotation"}</span>
                  </button>
                </div>

                {/* SVG Tree Canvas: Compact */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E2E2] dark:border-[#232D3F] space-y-3">
                  <div className="flex items-center justify-between text-[10.5px] font-mono text-[#727272] dark:text-[#727272] uppercase">
                    <span>
                      {treeBalanced
                        ? "Tree Status: Balanced (Height = 2, Depth = O(log N))"
                        : "Tree Status: Right-Heavy Imbalance (Height = 3, Left-Right Rotation Required)"}
                    </span>
                    <span className={treeBalanced ? "text-[#0073E6] dark:text-[#38bdf8] font-bold" : "text-[#B91C1C] font-bold"}>
                      {treeBalanced ? "Balanced (BF = 0)" : "Imbalanced (BF = +2)"}
                    </span>
                  </div>

                  <div className="flex justify-center py-2">
                    <svg viewBox="0 0 340 120" className="w-full max-w-[320px] h-[110px] overflow-visible">
                      {treeBalanced ? (
                        <g>
                          <line x1={170} y1={25} x2={100} y2={85} stroke="#0073E6" strokeWidth={2} />
                          <line x1={170} y1={25} x2={240} y2={85} stroke="#0073E6" strokeWidth={2} />
                          
                          <circle cx={170} cy={25} r={16} fill="#0073E6" stroke="#0073E6" strokeWidth={2} />
                          <text x={170} y={29} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontFamily="monospace" fontWeight="bold">25</text>

                          <circle cx={100} cy={85} r={14} fill="#0B0E14" />
                          <text x={100} y={89} textAnchor="middle" fill="#FFFFFF" fontSize={10} fontFamily="monospace" fontWeight="bold">10</text>

                          <circle cx={240} cy={85} r={14} fill="#0B0E14" />
                          <text x={240} y={89} textAnchor="middle" fill="#FFFFFF" fontSize={10} fontFamily="monospace" fontWeight="bold">40</text>
                        </g>
                      ) : (
                        <g>
                          <line x1={100} y1={25} x2={200} y2={60} stroke="#B91C1C" strokeWidth={2} strokeDasharray="3 3" />
                          <line x1={200} y1={60} x2={170} y2={105} stroke="#B91C1C" strokeWidth={2} strokeDasharray="3 3" />

                          <circle cx={100} cy={25} r={16} fill="#0B0E14" />
                          <text x={100} y={29} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontFamily="monospace" fontWeight="bold">10</text>

                          <circle cx={200} cy={60} r={16} fill="#0B0E14" />
                          <text x={200} y={64} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontFamily="monospace" fontWeight="bold">40</text>

                          <circle cx={170} cy={105} r={14} fill="#B91C1C" />
                          <text x={170} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={10} fontFamily="monospace" fontWeight="bold">25</text>
                        </g>
                      )}
                    </svg>
                  </div>

                  <div className="p-3 rounded-lg bg-[#07090E] text-[#E2E8F0] font-mono text-[11.5px] flex items-center justify-between border border-[#232D3F]">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-[#0073E6]" />
                      <span>
                        {treeBalanced
                          ? "Right rotation completed. Node 25 promoted to root. Max lookup cost capped at 2 hops."
                          : "Imbalance detected at root node 10. Left-child height (0) vs right-child height (2) exceeds AVL threshold."}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ===================================================================
            SIMULATION CATEGORY 02 — SYSTEMS (Compact Card)
            =================================================================== */}
        <div className="rounded-2xl bg-[#F2F8FE]/60 dark:bg-[#111722]/70 border border-[#E2E8F0] dark:border-[#232D3F] p-5 sm:p-6 lg:p-7 space-y-5 shadow-xs">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E2E2E2] dark:border-[#232D3F]">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white font-mono text-[10.5px] font-bold uppercase tracking-wider">
                  02 // SYSTEMS ARCHITECTURE
                </span>
                <span className="font-mono text-[11.5px] text-[#727272] dark:text-[#727272]">Animated Request Paths</span>
              </div>
              <h3 className="font-sans font-bold text-[22px] sm:text-[26px] text-[#1F1F1F] dark:text-[#FFFFFF] leading-tight">
                Trace real distributed requests through the infrastructure stack.
              </h3>
            </div>

            {/* Interactive Traffic Dispatchers */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleRunSystemSim("read-cache")}
                disabled={isSystemActive}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-mono font-semibold transition-all cursor-pointer shadow-2xs border ${
                  systemRequestMode === "read-cache" && isSystemActive
                    ? "bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white ring-2 ring-[#0073E6]/40 border-[#0073E6]"
                    : "bg-[#0B0E14] hover:bg-[#111722] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white border-[#0073E6]/30 disabled:opacity-50"
                }`}
              >
                Send GET (Cache Fast-Path)
              </button>
              <button
                onClick={() => handleRunSystemSim("write-queue")}
                disabled={isSystemActive}
                className={`px-3 py-1.5 rounded-lg border text-[12px] font-mono font-medium transition-all cursor-pointer ${
                  systemRequestMode === "write-queue" && isSystemActive
                    ? "bg-[#FFFFFF] dark:bg-[#07090E] text-[#1F1F1F] dark:text-[#0073E6] border-[#0073E6] font-bold"
                    : "bg-[#FFFFFF] dark:bg-[#111722] border-[#E2E2E2] dark:border-[#232D3F] text-[#1F1F1F] dark:text-[#FFFFFF] hover:bg-[#F2F8FE] disabled:opacity-50"
                }`}
              >
                Send POST (Async Queue + DB)
              </button>
            </div>
          </div>

          {/* Architecture Pipeline Canvas with Compact Nodes */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E2E2] dark:border-[#232D3F] space-y-4">
            
            <div className="flex items-center justify-between text-[10.5px] font-mono text-[#727272] dark:text-[#727272] uppercase">
              <span>Distributed Request Topology (Client → API → Server → Storage)</span>
              <span>
                Status: {isSystemActive ? "Simulating Ingress Packets..." : "Idle (Ready for Traffic)"}
              </span>
            </div>

            {/* 7-Node Architecture Grid: Compact */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {[
                { step: 1, role: "Origin", label: "Client", spec: "HTTP/2 TLS" },
                { step: 2, role: "Ingress", label: "Load Balancer", spec: "HAProxy / L4" },
                { step: 3, role: "Gateway", label: "API Gateway", spec: "Auth / Token" },
                { step: 4, role: "Compute", label: "App Server", spec: "Tokio Worker" },
                { step: 5, role: "Cache Layer", label: "Redis Cache", spec: systemRequestMode === "read-cache" && systemStep >= 4 ? "HIT (1.8ms)" : "In-Memory RAM" },
                { step: 5, role: "Buffer", label: "Kafka Queue", spec: "Partition #03" },
                { step: 5, role: "Storage", label: "PostgreSQL", spec: "ACID WAL" },
              ].map((node, i) => {
                const isActive = (i === 0 && systemStep === 1) ||
                  (i === 1 && (systemStep === 1 || systemStep === 2)) ||
                  (i === 2 && (systemStep === 2 || systemStep === 3)) ||
                  (i === 3 && systemStep === 3) ||
                  (i === 4 && systemStep >= 4 && systemRequestMode === "read-cache") ||
                  (i === 5 && systemStep >= 4 && systemRequestMode === "write-queue") ||
                  (i === 6 && systemStep >= 5 && systemRequestMode === "write-queue")

                return (
                  <div
                    key={i}
                    className={`p-2.5 rounded-lg border transition-all text-center space-y-0.5 ${
                      isActive
                        ? "bg-[#F2F8FE] dark:bg-[#161D2B] border-[#0073E6] text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold ring-1 ring-[#0073E6]/40 scale-102"
                        : "bg-white dark:bg-[#111722] border-[#E2E2E2] dark:border-[#232D3F] text-[#727272] dark:text-[#727272]"
                    }`}
                  >
                    <span className="font-mono text-[9px] font-bold text-[#727272] dark:text-[#727272] uppercase block">{node.role}</span>
                    <div className="font-sans font-bold text-[13px] text-[#1F1F1F] dark:text-[#FFFFFF]">{node.label}</div>
                    <span className="text-[9.5px] font-mono block opacity-80">{node.spec}</span>
                  </div>
                )
              })}
            </div>

            {/* Live Telemetry Bar */}
            <div className="p-3 rounded-lg bg-[#07090E] text-[#E2E8F0] font-mono text-[11.5px] flex flex-wrap items-center justify-between gap-2 border border-[#232D3F]">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isSystemActive ? "bg-[#0073E6] animate-ping" : "bg-[#0073E6]"}`} />
                <span>
                  {systemRequestMode === "read-cache"
                    ? "GET /api/v1/sessions/current → Cache HIT in 1.8ms • Avoided DB thread lock contention."
                    : "POST /api/v1/orders/checkout → 202 Accepted • Pushed to Kafka Queue • DB committed asynchronously."}
                </span>
              </div>
              <span className="text-[#727272] text-[10.5px]">P99 SLA: &lt;10ms</span>
            </div>

          </div>
        </div>

        {/* ===================================================================
            SIMULATION CATEGORY 03 — AI PIPELINE (Compact Card)
            =================================================================== */}
        <div className="rounded-2xl bg-[#F2F8FE]/60 dark:bg-[#111722]/70 border border-[#E2E8F0] dark:border-[#232D3F] p-5 sm:p-6 lg:p-7 space-y-5 shadow-xs">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E2E2E2] dark:border-[#232D3F]">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white font-mono text-[10.5px] font-bold uppercase tracking-wider">
                  03 // AI INFERENCE PIPELINE
                </span>
                <span className="font-mono text-[11.5px] text-[#727272] dark:text-[#727272]">Vector Cosine Space &amp; Grounding</span>
              </div>
              <h3 className="font-sans font-bold text-[22px] sm:text-[26px] text-[#1F1F1F] dark:text-[#FFFFFF] leading-tight">
                Trace high-dimensional embeddings and contextual LLM inference.
              </h3>
            </div>

            {/* Pipeline Trigger */}
            <button
              onClick={handleRunAiSim}
              disabled={isAiRunning}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B0E14] hover:bg-[#111722] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white text-[12px] font-mono font-semibold disabled:opacity-50 transition-all cursor-pointer shrink-0 shadow-2xs border border-[#0073E6]/30"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#0073E6] dark:text-[#1F1F1F]" />
              <span>{isAiRunning ? "Tracing Vectors..." : "Run AI Pipeline"}</span>
            </button>
          </div>

          {/* Prompt Selector: Compact */}
          <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-mono">
            <span className="text-[#727272] dark:text-[#727272] uppercase font-bold text-[10.5px]">Select Technical Prompt:</span>
            {aiQueries.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedAiQuery(item)
                  setAiStep(0)
                }}
                className={`px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                  selectedAiQuery.id === item.id
                    ? "bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white border-[#0073E6] font-bold shadow-2xs"
                    : "bg-[#FFFFFF] dark:bg-[#111722] text-[#383838] dark:text-[#D1D5DB] border-[#E2E8F0] dark:border-[#232D3F] hover:border-[#0073E6]/60"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* 5-Stage Pipeline Visualizer: Compact */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E8F0] dark:border-[#232D3F] space-y-4">
            
            <div className="flex items-center justify-between text-[10.5px] font-mono text-[#727272] dark:text-[#727272] uppercase">
              <span>RAG Pipeline Architecture: Data → Embedding → Retrieval → LLM → Response</span>
              <span>Stage: {aiStep === 0 ? "Ready" : `${aiStep} of 5`}</span>
            </div>

            {/* 5 Sequential Pipeline Stages */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {[
                { num: "01. Source", title: "Data Chunk", sub: "RFC / Specs", activeStep: 1 },
                { num: "02. Vectorize", title: "Embedding", sub: "1536-Dim Space", activeStep: 2 },
                { num: "03. ANN Match", title: "Retrieval", sub: "Cosine > 0.94", activeStep: 3 },
                { num: "04. Reasoning", title: "LLM Reasoner", sub: "Augmented Context", activeStep: 4 },
                { num: "05. Output", title: "Verified Result", sub: "Zero Hallucination", activeStep: 5 },
              ].map((st) => {
                const isCurrent = aiStep === st.activeStep
                const isDone = aiStep > st.activeStep || (aiStep === 5 && st.activeStep === 5)

                return (
                  <div
                    key={st.num}
                    className={`p-3 rounded-lg border transition-all text-center space-y-0.5 ${
                      isCurrent
                        ? "bg-[#F2F8FE] dark:bg-[#161D2B] border-[#0073E6] text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold ring-1 ring-[#0073E6]/40 scale-102"
                        : isDone
                        ? "bg-[#111722]/30 border-[#0073E6] text-[#0073E6] dark:text-[#38bdf8]"
                        : "bg-white dark:bg-[#111722] border-[#E2E8F0] dark:border-[#232D3F] text-[#727272] dark:text-[#727272]"
                    }`}
                  >
                    <span className="font-mono text-[9px] font-bold uppercase block">{st.num}</span>
                    <div className="font-sans font-bold text-[13px] text-[#1F1F1F] dark:text-[#FFFFFF]">{st.title}</div>
                    <span className="text-[10px] font-mono block opacity-80">{st.sub}</span>
                  </div>
                )
              })}
            </div>

            {/* Live Terminal Output: Compact */}
            <div className="p-3.5 rounded-lg bg-[#07090E] text-[#E2E8F0] font-mono text-[11.5px] space-y-2 border border-[#232D3F]">
              <div className="flex flex-wrap items-center justify-between text-[#727272] pb-1.5 border-b border-[#232D3F] text-[10.5px] gap-2">
                <span>Prompt: &quot;{selectedAiQuery.query}&quot;</span>
                <span className="text-[#0073E6] dark:text-[#38bdf8] font-semibold">{selectedAiQuery.similarity}</span>
              </div>

              <div className="space-y-1 text-[#D1D5DB] text-[11px] leading-relaxed">
                <div>
                  &gt; Vector Embedding: <span className="text-[#0073E6]">{selectedAiQuery.vectorSample}</span>
                </div>
                <div>
                  &gt; Grounded Excerpt: <span className="text-[#FFFFFF] italic">{selectedAiQuery.docSnippet}</span>
                </div>
                <div className="pt-1 text-[#0073E6] dark:text-[#38bdf8] leading-relaxed border-t border-[#232D3F]">
                  &gt; {selectedAiQuery.response}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
