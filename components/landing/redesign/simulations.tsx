"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  StepBack,
  Cpu,
  Layers,
  Server,
  Database,
  ArrowRight,
  Sliders,
  CheckCircle2,
  Terminal,
  Sparkles,
  Zap,
  Activity,
  Code2,
  GitBranch,
  ShieldCheck,
  ChevronRight,
  Maximize2,
  Timer,
  Hash,
} from "lucide-react"
import { LandingContainer, SectionHeader, AsciBadge } from "./shared"
import { cn } from "@/lib/utils"

export function InteractiveSimulations() {
  const [activeTab, setActiveTab] = useState<"dsa" | "ai" | "system" | "database">("dsa")

  // =========================================================================
  // 1. DSA ALGORITHM SIMULATOR STATE
  // =========================================================================
  const dsaSteps = [
    {
      array: [12, 4, 8, 19, 3],
      i: 0,
      j: 1,
      swapped: false,
      codeLine: 4,
      message: "Compare elements at index 0 (12) and index 1 (4). 12 > 4: Swap required.",
    },
    {
      array: [4, 12, 8, 19, 3],
      i: 0,
      j: 1,
      swapped: true,
      codeLine: 5,
      message: "Swapped! Array is now [4, 12, 8, 19, 3]. Move to next pair.",
    },
    {
      array: [4, 12, 8, 19, 3],
      i: 1,
      j: 2,
      swapped: false,
      codeLine: 4,
      message: "Compare elements at index 1 (12) and index 2 (8). 12 > 8: Swap required.",
    },
    {
      array: [4, 8, 12, 19, 3],
      i: 1,
      j: 2,
      swapped: true,
      codeLine: 5,
      message: "Swapped! Array is now [4, 8, 12, 19, 3].",
    },
    {
      array: [4, 8, 12, 19, 3],
      i: 2,
      j: 3,
      swapped: false,
      codeLine: 4,
      message: "Compare elements at index 2 (12) and index 3 (19). 12 < 19: Already ordered.",
    },
    {
      array: [4, 8, 12, 19, 3],
      i: 3,
      j: 4,
      swapped: false,
      codeLine: 4,
      message: "Compare elements at index 3 (19) and index 4 (3). 19 > 3: Swap required.",
    },
    {
      array: [4, 8, 12, 3, 19],
      i: 3,
      j: 4,
      swapped: true,
      codeLine: 5,
      message: "Pass complete. Largest element (19) bubbled to end of array.",
    },
    {
      array: [3, 4, 8, 12, 19],
      i: -1,
      j: -1,
      swapped: false,
      codeLine: 8,
      message: "Algorithm finished: Complete array is fully sorted.",
    },
  ]

  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 2>(1)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (isPlaying) {
      const intervalMs = playbackSpeed === 1 ? 1400 : 700
      timer = setInterval(() => {
        setStepIndex((prev) => {
          if (prev < dsaSteps.length - 1) return prev + 1
          setIsPlaying(false)
          return prev
        })
      }, intervalMs)
    }
    return () => clearInterval(timer)
  }, [isPlaying, playbackSpeed, dsaSteps.length])

  const handleNextStep = () => {
    if (stepIndex < dsaSteps.length - 1) {
      setStepIndex((prev) => prev + 1)
    }
  }

  const handlePrevStep = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1)
    }
  }

  const handleReset = () => {
    setIsPlaying(false)
    setStepIndex(0)
  }

  // =========================================================================
  // 2. AI PIPELINE SIMULATOR STATE
  // =========================================================================
  const aiPrompts = [
    {
      query: "How do airplanes fly?",
      tokens: 5,
      embeddings: "Embedding vector: [0.124, -0.458, 0.881, 0.312... 1536 dim]",
      cosineSimilarity: "0.984 Cosine Sim",
      topKDocs: [
        { title: "Bernoulli's principle & Aerodynamics", score: "98.4%", source: "physics_handbook.pdf" },
        { title: "Wing Camber, Lift and Drag Forces", score: "94.2%", source: "flight_mechanics.md" },
        { title: "Turbofan Thrust Generation", score: "87.6%", source: "aero_engines.doc" },
      ],
      response:
        "Airplanes fly by generating aerodynamic lift. The curved shape of their wings causes air to move faster over the top surface, creating lower pressure that produces upward lift against gravity.",
    },
    {
      query: "What is photosynthesis?",
      tokens: 4,
      embeddings: "Embedding vector: [0.892, 0.114, -0.231, 0.742... 1536 dim]",
      cosineSimilarity: "0.967 Cosine Sim",
      topKDocs: [
        { title: "Chloroplast Light Reactions", score: "96.7%", source: "cellular_biology.pdf" },
        { title: "Calvin Cycle Carbon Fixation", score: "93.1%", source: "biochem_review.md" },
        { title: "Glucose & Oxygen byproducts", score: "89.5%", source: "botany_notes.txt" },
      ],
      response:
        "Photosynthesis is the biochemical process where plants convert sunlight into chemical energy. Chlorophyll absorbs solar photons to synthesize glucose from carbon dioxide and water, releasing oxygen as a byproduct.",
    },
    {
      query: "How do vector databases work?",
      tokens: 6,
      embeddings: "Embedding vector: [0.412, -0.782, 0.198, 0.903... 1536 dim]",
      cosineSimilarity: "0.991 Cosine Sim",
      topKDocs: [
        { title: "HNSW Graphs & Approximate Nearest Neighbors", score: "99.1%", source: "vector_index_paper.pdf" },
        { title: "Cosine Distance Metric in High-D Space", score: "95.8%", source: "embeddings_math.md" },
        { title: "Product Quantization & Sharded Vectors", score: "91.2%", source: "distributed_db.pdf" },
      ],
      response:
        "Vector databases index unstructured text as high-dimensional mathematical coordinates. Using Approximate Nearest Neighbor (ANN) graphs like HNSW, they find conceptually similar records in sub-millisecond query time.",
    },
  ]
  const [activePromptIdx, setActivePromptIdx] = useState(0)

  // =========================================================================
  // 3. SYSTEM DESIGN SIMULATOR STATE
  // =========================================================================
  const [rps, setRps] = useState(45000)
  const cacheHitRate = Math.min(99, Math.max(82, Math.round(97 - (rps / 100000) * 11)))
  const latencyMs = Math.round(11 + (rps / 100000) * 23)
  const activeNodes = Math.max(2, Math.min(8, Math.ceil((rps / 100000) * 7 + 1)))
  const cpuLoad = Math.min(96, Math.round((rps / (activeNodes * 14000)) * 75 + 15))

  // =========================================================================
  // 4. CODE MIRROR LINES FOR DSA TAB
  // =========================================================================
  const codeLines = [
    { line: 1, text: "function bubbleSort(arr: number[]): number[] {" },
    { line: 2, text: "  const n = arr.length;" },
    { line: 3, text: "  for (let i = 0; i < n; i++) {" },
    { line: 4, text: "    if (arr[i] > arr[i + 1]) {" },
    { line: 5, text: "      [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];" },
    { line: 6, text: "    }" },
    { line: 7, text: "  }" },
    { line: 8, text: "  return arr;" },
    { line: 9, text: "}" },
  ]

  return (
    <section id="simulations" className="w-full py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10 relative overflow-hidden">
      {/* Cinematic Ambient Atmosphere Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(0,115,230,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(0,115,230,0.14),transparent_70%)] pointer-events-none blur-3xl -z-10" />

      <LandingContainer>
        {/* Section Header */}
        <SectionHeader
          title="Interactive Visualizers & Simulations"
          description="Build visceral engineering intuition. Step through algorithms, simulate semantic RAG retrieval, and stress test distributed topologies."
          action={{
            label: "Open Full DSA Arena",
            href: "/dsa",
          }}
        />

        {/* ================================================================ */}
        {/* WORKBENCH STUDIO SHELL (Dark Glass IDE Terminal Aesthetic)       */}
        {/* ================================================================ */}
        <div className="mt-8 rounded-2xl lg:rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0E131F] shadow-[0_12px_44px_rgba(0,0,0,0.06)] dark:shadow-[0_16px_50px_rgba(0,0,0,0.45)] overflow-hidden transition-all">
          {/* Top IDE Window Titlebar & Mode Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-[#111726]/90 px-4 sm:px-6 py-3 gap-3 backdrop-blur-md">
            {/* Left: Window Controls + Active Simulator Tabs */}
            <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto no-scrollbar">
              {/* Mac-style Window Dots */}
              <div className="hidden sm:flex items-center gap-1.5 shrink-0 pr-2 border-r border-slate-200 dark:border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 dark:bg-amber-400/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#0073E6]/80 dark:bg-blue-400/60" />
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab("dsa")}
                  className={cn(
                    "flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer select-none",
                    activeTab === "dsa"
                      ? "bg-[#0073E6] text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5"
                  )}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>DSA Visualizer</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("ai")}
                  className={cn(
                    "flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer select-none",
                    activeTab === "ai"
                      ? "bg-[#0073E6] text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5"
                  )}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>AI RAG Simulator</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("system")}
                  className={cn(
                    "flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer select-none",
                    activeTab === "system"
                      ? "bg-[#0073E6] text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5"
                  )}
                >
                  <Server className="w-3.5 h-3.5" />
                  <span>System Design</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("database")}
                  className={cn(
                    "flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer select-none",
                    activeTab === "database"
                      ? "bg-[#0073E6] text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/5"
                  )}
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>DB Query Analyzer</span>
                </button>
              </div>
            </div>

            {/* Right: Simulator Badge per Section 25 */}
            <div className="flex items-center gap-2 text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400 self-end md:self-auto">
              <span className="w-2 h-2 rounded-full bg-[#0073E6]" />
              <span>Interactive Simulation</span>
            </div>
          </div>

          {/* Workbench Body */}
          <div className="p-5 sm:p-7 lg:p-8">
            {/* ============================================================ */}
            {/* TAB 1: DSA ALGORITHM & MEMORY POINTER VISUALIZER             */}
            {/* ============================================================ */}
            {activeTab === "dsa" && (
              <div className="flex flex-col gap-6">
                {/* Visualizer Top Bar & Playback Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/10">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
                        Array Sorting Animation (Bubble Sort)
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-50 dark:bg-blue-950/60 text-[#0073E6] dark:text-blue-400 border border-blue-200 dark:border-blue-900/50">
                        Memory Pointer Inspector
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      Watch how a computer sorts numbers step-by-step by comparing and swapping them.
                    </p>
                  </div>

                  {/* Glass Playback Controls */}
                  <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                    {/* Step Back */}
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      disabled={stepIndex === 0}
                      aria-label="Previous step"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 disabled:opacity-30 transition-all cursor-pointer shadow-2xs"
                    >
                      <StepBack className="w-3.5 h-3.5" />
                    </button>

                    {/* Play/Pause */}
                    <button
                      type="button"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="inline-flex items-center justify-center gap-1.5 h-8 px-4 rounded-lg bg-[#0073E6] hover:bg-[#1C49C2] text-white text-xs font-semibold shadow-sm hover:shadow transition-all cursor-pointer active:scale-95"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5 fill-current" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Play</span>
                        </>
                      )}
                    </button>

                    {/* Step Forward */}
                    <button
                      type="button"
                      onClick={handleNextStep}
                      disabled={stepIndex >= dsaSteps.length - 1}
                      aria-label="Next step"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 disabled:opacity-30 transition-all cursor-pointer shadow-2xs"
                    >
                      <StepForward className="w-3.5 h-3.5" />
                    </button>

                    {/* Speed Toggle */}
                    <button
                      type="button"
                      onClick={() => setPlaybackSpeed(playbackSpeed === 1 ? 2 : 1)}
                      className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 text-xs font-mono font-bold transition-all cursor-pointer"
                    >
                      {playbackSpeed}x
                    </button>

                    {/* Reset */}
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label="Reset simulation"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 transition-all cursor-pointer shadow-2xs"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Step Timeline Indicator */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold shrink-0 mr-2">
                    Execution Trace:
                  </span>
                  {dsaSteps.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setStepIndex(idx)}
                      className={cn(
                        "h-6 px-2.5 rounded-md text-[10px] font-mono transition-all cursor-pointer shrink-0 font-semibold",
                        idx === stepIndex
                          ? "bg-[#0073E6] text-white shadow-2xs"
                          : idx < stepIndex
                          ? "bg-blue-100/70 text-[#0073E6] dark:bg-blue-950/40 dark:text-blue-300"
                          : "bg-slate-100 dark:bg-white/5 text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10"
                      )}
                    >
                      #{idx + 1}
                    </button>
                  ))}
                </div>

                {/* Main Split Workbench: [Visual Array + Pointer Canvas] [Code Execution Mirror] */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  {/* Left Column: Animated Array & Pointers */}
                  <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-slate-50/70 dark:bg-[#0B0E14]/70 border border-slate-200/80 dark:border-white/5 relative overflow-hidden min-h-[300px]">
                    {/* Ambient Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#0073E6]/10 rounded-full blur-3xl pointer-events-none" />

                    {/* Array Elements with Heights & Animated Pointers */}
                    <div className="flex items-end justify-center gap-3 sm:gap-4 py-8 z-10">
                      <AnimatePresence mode="popLayout">
                        {dsaSteps[stepIndex].array.map((num, idx) => {
                          const isPointer = idx === dsaSteps[stepIndex].i || idx === dsaSteps[stepIndex].j
                          const isSorted = stepIndex === dsaSteps.length - 1
                          const isSwapping = isPointer && dsaSteps[stepIndex].swapped

                          return (
                            <motion.div
                              layout
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              transition={{ type: "spring", stiffness: 350, damping: 25 }}
                              key={num}
                              className="flex flex-col items-center gap-2"
                            >
                              {/* Pointer Flag Label */}
                              <div className="h-6 flex items-center justify-center">
                                {idx === dsaSteps[stepIndex].i && (
                                  <motion.span
                                    initial={{ y: -4, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#0073E6] text-white shadow-2xs"
                                  >
                                    ptr [i]
                                  </motion.span>
                                )}
                                {idx === dsaSteps[stepIndex].j && (
                                  <motion.span
                                    initial={{ y: -4, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-sky-500 text-white shadow-2xs"
                                  >
                                    ptr [j]
                                  </motion.span>
                                )}
                              </div>

                              {/* Memory Value Box */}
                              <motion.div
                                animate={{
                                  backgroundColor: isSorted
                                    ? "rgba(0, 115, 230, 0.15)"
                                    : isSwapping
                                    ? "rgba(245, 158, 11, 0.18)"
                                    : isPointer
                                    ? "rgba(0, 115, 230, 0.12)"
                                    : "",
                                  borderColor: isSorted
                                    ? "#0073E6"
                                    : isSwapping
                                    ? "#F59E0B"
                                    : isPointer
                                    ? "#0073E6"
                                    : "",
                                  scale: isSwapping ? 1.08 : isPointer ? 1.04 : 1,
                                }}
                                className={cn(
                                  "w-12 sm:w-16 rounded-2xl flex flex-col items-center justify-center font-mono font-bold text-base sm:text-xl border-2 transition-all duration-200 shadow-sm",
                                  !isSorted && !isPointer && !isSwapping
                                    ? "bg-white dark:bg-[#131B2E] border-slate-200 dark:border-white/10 text-slate-900 dark:text-white"
                                    : isSorted
                                    ? "text-[#0073E6] dark:text-[#38BDF8]"
                                    : isSwapping
                                    ? "text-amber-600 dark:text-amber-400"
                                    : "text-[#0073E6] dark:text-blue-300"
                                )}
                                style={{
                                  height: `${Math.max(60, num * 5 + 40)}px`,
                                }}
                              >
                                <span>{num}</span>
                                <div
                                  className={cn(
                                    "w-3/4 h-1 rounded-full mt-2 transition-colors",
                                    isSorted
                                      ? "bg-[#0073E6]"
                                      : isSwapping
                                      ? "bg-amber-400"
                                      : isPointer
                                      ? "bg-[#0073E6]"
                                      : "bg-slate-200 dark:bg-white/10"
                                  )}
                                />
                              </motion.div>

                              {/* Array Index Label */}
                              <span className="text-[10px] font-mono text-slate-400 font-medium">
                                [{idx}]
                              </span>
                            </motion.div>
                          )
                        })}
                      </AnimatePresence>
                    </div>

                    {/* Step Action Notification Banner */}
                    <motion.div
                      key={stepIndex}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-3.5 rounded-xl bg-white dark:bg-[#131B2E] border border-blue-200/80 dark:border-blue-900/40 text-xs font-mono shadow-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5 z-10"
                    >
                      <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-[#0073E6] dark:text-blue-300 text-[10px] font-bold shrink-0 mt-0.5">
                        Step {stepIndex + 1}/{dsaSteps.length}
                      </span>
                      <p className="leading-relaxed">
                        {dsaSteps[stepIndex].message}
                      </p>
                    </motion.div>
                  </div>

                  {/* Right Column: Code Sync Mirror & Telemetry */}
                  <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-[#090D14] border border-slate-800 text-slate-200 font-mono text-xs">
                    <div>
                      {/* Code Terminal Header */}
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1.5 text-blue-400">
                          <Code2 className="w-3.5 h-3.5" />
                          <span>bubbleSort.ts</span>
                        </span>
                        <span>JIT Synced</span>
                      </div>

                      {/* Code Execution Lines */}
                      <div className="space-y-1">
                        {codeLines.map((line) => {
                          const isCurrent = line.line === dsaSteps[stepIndex].codeLine
                          return (
                            <div
                              key={line.line}
                              className={cn(
                                "flex items-center gap-3 px-2 py-1 rounded transition-colors",
                                isCurrent
                                  ? "bg-[#0073E6]/25 border-l-2 border-[#0073E6] text-white font-bold"
                                  : "text-slate-400 hover:text-slate-300"
                              )}
                            >
                              <span className="w-4 text-right text-[10px] text-slate-600 select-none">
                                {line.line}
                              </span>
                              <pre className="font-mono text-[11px] leading-tight">
                                {line.text}
                              </pre>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Complexity & Telemetry Grid */}
                    <div className="grid grid-cols-2 gap-2 mt-5 pt-4 border-t border-slate-800/80">
                      <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                        <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-0.5">
                          Time Complexity
                        </span>
                        <span className="text-white font-bold text-xs">O(N²)</span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                        <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-0.5">
                          Space Needed
                        </span>
                        <span className="text-white font-bold text-xs">O(1) In-Place</span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-[#0073E6]/10 border border-[#0073E6]/30">
                        <span className="text-[9px] uppercase tracking-wider text-blue-300 font-bold block mb-0.5">
                          Comparisons Made
                        </span>
                        <span className="text-blue-300 font-bold text-xs">{stepIndex * 2} ops</span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                        <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block mb-0.5">
                          Method
                        </span>
                        <span className="text-blue-400 font-bold text-xs">Pointer Swap</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 2: AI RAG & VECTOR RETRIEVAL PIPELINE                    */}
            {/* ============================================================ */}
            {activeTab === "ai" && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      How AI Search Works (RAG Pipeline)
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Simulate how an AI chatbot finds factual information in a vector database before synthesizing answers.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {aiPrompts.map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActivePromptIdx(idx)}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer font-medium",
                          activePromptIdx === idx
                            ? "bg-[#0073E6] text-white shadow-xs"
                            : "bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/10"
                        )}
                      >
                        Prompt #{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {/* AI Pipeline Architecture Diagram */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Step 1: User Prompt */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111726] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                          01 • User Query
                        </span>
                        <Sparkles className="w-3.5 h-3.5 text-[#0073E6]" />
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                        &quot;{aiPrompts[activePromptIdx].query}&quot;
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 text-[11px] font-mono text-slate-500">
                      Tokens: {aiPrompts[activePromptIdx].tokens} words
                    </div>
                  </div>

                  {/* Step 2: Vector Embeddings */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111726] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                          02 • Math Embeddings
                        </span>
                        <Cpu className="w-3.5 h-3.5 text-[#0073E6]" />
                      </div>
                      <p className="text-xs font-mono text-slate-600 dark:text-slate-400 leading-relaxed break-all">
                        {aiPrompts[activePromptIdx].embeddings}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 text-[11px] font-mono text-[#0073E6] dark:text-blue-400 font-bold">
                      {aiPrompts[activePromptIdx].cosineSimilarity}
                    </div>
                  </div>

                  {/* Step 3: Top-K Vector Chunks */}
                  <div className="p-5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/50 flex flex-col justify-between shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#0073E6] dark:text-blue-300 font-bold">
                          03 • Vector Search Top-3
                        </span>
                        <Database className="w-3.5 h-3.5 text-[#0073E6]" />
                      </div>
                      <div className="space-y-2 mt-2">
                        {aiPrompts[activePromptIdx].topKDocs.map((doc, i) => (
                          <div
                            key={i}
                            className="p-2 rounded-lg bg-white dark:bg-[#0E131F] border border-blue-200/60 dark:border-blue-800/40 text-[11px]"
                          >
                            <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                              <span className="truncate">{doc.title}</span>
                              <span className="text-[10px] font-mono text-[#0073E6] dark:text-blue-300 ml-1">
                                {doc.score}
                              </span>
                            </div>
                            <span className="text-[9px] font-mono text-slate-400 block mt-0.5">
                              {doc.source}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-blue-200/80 dark:border-blue-800/40 text-[11px] font-mono text-[#0073E6] dark:text-blue-300 font-bold">
                      HNSW Graph: 1.4ms
                    </div>
                  </div>

                  {/* Step 4: Synthesized Answer */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111726] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                          04 • Synthesized Answer
                        </span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                      </div>
                      <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                        {aiPrompts[activePromptIdx].response}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 text-[11px] font-mono text-cyan-700 dark:text-cyan-400 font-bold">
                      Zero Hallucination Verified
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 3: SYSTEM DESIGN & TOPOLOGY SCALER                       */}
            {/* ============================================================ */}
            {activeTab === "system" && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      Website Traffic & Server Scaling
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Adjust incoming user traffic and watch how servers automatically add more computers to handle the load.
                    </p>
                  </div>

                  {/* Interactive Slider */}
                  <div className="flex items-center gap-3 bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-xl border border-slate-200/80 dark:border-white/10">
                    <Sliders className="w-4 h-4 text-[#0073E6] dark:text-blue-400" />
                    <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                      {rps.toLocaleString()} RPS
                    </span>
                    <input
                      type="range"
                      min="5000"
                      max="100000"
                      step="5000"
                      value={rps}
                      onChange={(e) => setRps(Number(e.target.value))}
                      className="w-28 sm:w-36 accent-[#0073E6] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Architectural Node Flow Diagram */}
                <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-[#0B0E14]/60 border border-slate-200/80 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10 shadow-2xs">
                    <Activity className="w-4 h-4 text-[#0073E6]" />
                    <div className="text-left">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Traffic Ingress</div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">{rps.toLocaleString()} req/s</div>
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-400 hidden md:block" />

                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-sky-500" />
                    <div className="text-left">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Edge CDN & WAF</div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">Cloudflare Edge</div>
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-400 hidden md:block" />

                  <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 shadow-2xs">
                    <Server className="w-4 h-4 text-[#0073E6]" />
                    <div className="text-left">
                      <div className="text-[10px] font-mono text-[#0073E6] dark:text-blue-300 uppercase">Worker Nodes</div>
                      <div className="text-xs font-bold text-[#0073E6] dark:text-blue-300">{activeNodes} Microservices</div>
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-400 hidden md:block" />

                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-white/10 shadow-2xs">
                    <Database className="w-4 h-4 text-amber-500" />
                    <div className="text-left">
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Cache Layer</div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">Redis Cluster ({cacheHitRate}%)</div>
                    </div>
                  </div>
                </div>

                {/* Telemetry Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111726] border border-slate-200/80 dark:border-white/10 shadow-2xs">
                    <div className="text-xs font-mono text-slate-500 uppercase">Data from Memory (Cache)</div>
                    <div className="text-3xl font-extrabold font-mono text-[#0073E6] dark:text-blue-400 mt-2">
                      {cacheHitRate}%
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Faster than reading from persistent disks</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111726] border border-slate-200/80 dark:border-white/10 shadow-2xs">
                    <div className="text-xs font-mono text-slate-500 uppercase">P99 Website Load Time</div>
                    <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white mt-2">
                      {latencyMs}ms
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Kept fast by dynamic node scaling</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-[#111726] border border-slate-200/80 dark:border-white/10 shadow-2xs">
                    <div className="text-xs font-mono text-slate-500 uppercase">Active Cluster Load</div>
                    <div
                      className={cn(
                        "text-3xl font-extrabold font-mono mt-2",
                        cpuLoad > 80 ? "text-amber-500" : "text-[#0073E6] dark:text-blue-400"
                      )}
                    >
                      {activeNodes} Nodes ({cpuLoad}%)
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Auto-scaling instances prevent downtime</p>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 4: DATABASE QUERY & B-TREE INDEX ANALYZER                */}
            {/* ============================================================ */}
            {activeTab === "database" && (
              <div className="flex flex-col gap-6">
                <div className="border-b border-slate-200/80 dark:border-white/10 pb-4">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Database Search: Normal vs Indexed
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Query execution benchmark: Locate a single record across 1,000,000 production user rows.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Full Table Scan */}
                  <div className="flex flex-col p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111726] border border-slate-200/80 dark:border-white/10 shadow-2xs">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono uppercase tracking-wider font-bold text-rose-600">
                        Normal Search (No Index)
                      </span>
                      <span className="text-xs font-mono text-rose-600 font-bold bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 px-2.5 py-1 rounded-md">
                        148.4ms (Seq Scan)
                      </span>
                    </div>

                    <div className="flex-1 font-mono text-xs text-slate-600 dark:text-slate-400 space-y-2 bg-slate-50 dark:bg-[#090D14] p-4 rounded-xl border border-slate-200/80 dark:border-white/5">
                      <div><span className="text-slate-400">→</span> EXPLAIN ANALYZE SELECT * FROM users;</div>
                      <div><span className="text-slate-400">→</span> Scanning table heap block 1...</div>
                      <div><span className="text-slate-400">→</span> Scanning table heap block 2...</div>
                      <div className="text-rose-600 font-bold pt-2 border-t border-slate-200 dark:border-white/5">
                        &nbsp;&nbsp;Scanned all 1,000,000 rows (Disk I/O Bound)
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                      Reads every single disk page sequentially until it finds a match. Like reading an entire dictionary from page 1 to find one word.
                    </p>
                  </div>

                  {/* B-Tree Index Scan */}
                  <div className="flex flex-col p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#111726] border border-blue-200/90 dark:border-blue-900/60 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-[#0073E6]/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="flex items-center justify-between mb-4 relative">
                      <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#0073E6] dark:text-blue-400">
                        Indexed Search (B-Tree Map)
                      </span>
                      <span className="text-xs font-mono text-[#0073E6] dark:text-blue-300 font-bold bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 px-2.5 py-1 rounded-md">
                        0.8ms (Index Scan)
                      </span>
                    </div>

                    <div className="flex-1 font-mono text-xs text-slate-800 dark:text-slate-200 space-y-2 bg-blue-50/50 dark:bg-[#090D14] p-4 rounded-xl border border-blue-200/70 dark:border-blue-900/40 relative">
                      <div><span className="text-[#0073E6]">→</span> Root Node Index Key [0x7F]</div>
                      <div><span className="text-[#0073E6]">→</span> Branch Node Key Match in 2 hops</div>
                      <div className="text-[#0073E6] dark:text-blue-400 font-bold pt-2 border-t border-blue-200/60 dark:border-white/5 flex items-center justify-between">
                        <span>&nbsp;&nbsp;Direct Row Pointer Hit</span>
                        <span className="text-[10px] bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/80 px-2 py-0.5 rounded font-bold">
                          185x Faster
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 mt-4 leading-relaxed relative">
                      Traverses logarithmic B-Tree pointers directly to the disk block address. Constant $O(\log N)$ performance.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}
