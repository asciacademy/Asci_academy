"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  Terminal,
  Info,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface NodePosition {
  id: string
  label: string
  sublabel: string
  x: number
  y: number
}

interface EdgeDefinition {
  id: string
  from: string
  to: string
}

interface TraversalStep {
  stepNumber: number // 1-indexed display step
  algorithm: string
  title: string
  activeNode: string
  visitedNodes: string[]
  queue: string[]
  activeEdges: string[]
  pathEdges: string[]
  currentPath: string[]
  whyItHappened: string
  codeLine: number
  codeOperation: string
}

const NODES: NodePosition[] = [
  { id: "A", label: "A", sublabel: "Root", x: 65, y: 130 },
  { id: "B", label: "B", sublabel: "Level 1", x: 185, y: 65 },
  { id: "C", label: "C", sublabel: "Level 1", x: 185, y: 195 },
  { id: "D", label: "D", sublabel: "Level 2", x: 315, y: 65 },
  { id: "E", label: "E", sublabel: "Level 2", x: 315, y: 195 },
  { id: "F", label: "F", sublabel: "Target", x: 445, y: 130 },
]

const EDGES: EdgeDefinition[] = [
  { id: "A-B", from: "A", to: "B" },
  { id: "A-C", from: "A", to: "C" },
  { id: "B-D", from: "B", to: "D" },
  { id: "B-E", from: "B", to: "E" },
  { id: "C-E", from: "C", to: "E" },
  { id: "D-F", from: "D", to: "F" },
  { id: "E-F", from: "E", to: "F" },
]

const BFS_STEPS: TraversalStep[] = [
  {
    stepNumber: 1,
    algorithm: "BFS",
    title: "Initialize Source Vertex A",
    activeNode: "A",
    visitedNodes: ["A"],
    queue: ["A"],
    activeEdges: [],
    pathEdges: [],
    currentPath: ["A"],
    whyItHappened:
      "Source root A is pushed to the FIFO queue. Marking visited[A] = true prevents re-traversal and establishes the level-0 frontier.",
    codeLine: 3,
    codeOperation: "q.push(start); visited[start] = true;",
  },
  {
    stepNumber: 2,
    algorithm: "BFS",
    title: "Dequeue A & Discover Level 1 (B, C)",
    activeNode: "A",
    visitedNodes: ["A", "B", "C"],
    queue: ["B", "C"],
    activeEdges: ["A-B", "A-C"],
    pathEdges: ["A-B", "A-C"],
    currentPath: ["A"],
    whyItHappened:
      "Pop A from queue front. Inspect adjacent vertices B and C. Both are unvisited; they are marked visited and enqueued.",
    codeLine: 8,
    codeOperation: "visited[next] = true; q.push(next);",
  },
  {
    stepNumber: 3,
    algorithm: "BFS",
    title: "Dequeue B & Explore Neighbors",
    activeNode: "B",
    visitedNodes: ["A", "B", "C", "D", "E"],
    queue: ["C", "D", "E"],
    activeEdges: ["B-D", "B-E"],
    pathEdges: ["A-B", "A-C", "B-D", "B-E"],
    currentPath: ["A", "B"],
    whyItHappened:
      "The algorithm visits neighboring nodes before continuing deeper.",
    codeLine: 5,
    codeOperation: "int curr = q.front(); q.pop();",
  },
  {
    stepNumber: 4,
    algorithm: "BFS",
    title: "Dequeue C & Skip Already Visited Vertex E",
    activeNode: "C",
    visitedNodes: ["A", "B", "C", "D", "E"],
    queue: ["D", "E"],
    activeEdges: ["C-E"],
    pathEdges: ["A-B", "A-C", "B-D", "B-E"],
    currentPath: ["A", "C"],
    whyItHappened:
      "Vertex E was already marked visited via B. C skips re-enqueuing E to avoid cycles and maintain O(V + E) complexity.",
    codeLine: 7,
    codeOperation: "if (!visited[next]) { ... }",
  },
  {
    stepNumber: 5,
    algorithm: "BFS",
    title: "Dequeue D & Discover Target Vertex F",
    activeNode: "D",
    visitedNodes: ["A", "B", "C", "D", "E", "F"],
    queue: ["E", "F"],
    activeEdges: ["D-F"],
    pathEdges: ["A-B", "A-C", "B-D", "B-E", "D-F"],
    currentPath: ["A", "B", "D", "F"],
    whyItHappened:
      "Pop D from queue. Inspect neighbor F (target). F is unvisited; mark visited[F] = true and push to queue at hop distance 3.",
    codeLine: 8,
    codeOperation: "visited[next] = true; q.push(next);",
  },
  {
    stepNumber: 6,
    algorithm: "BFS",
    title: "Target Reached (Shortest Path Verified)",
    activeNode: "F",
    visitedNodes: ["A", "B", "C", "D", "E", "F"],
    queue: [],
    activeEdges: ["A-B", "B-D", "D-F"],
    pathEdges: ["A-B", "B-D", "D-F"],
    currentPath: ["A", "B", "D", "F"],
    whyItHappened:
      "Target F dequeued. In an unweighted graph, BFS guarantees the first path reaching target is the shortest: A → B → D → F.",
    codeLine: 11,
    codeOperation: "return shortest_path;",
  },
]

const CODE_LINES_CPP = [
  { line: 1, text: "void bfs(int start, const vector<vector<int>>& adj) {" },
  { line: 2, text: "    queue<int> q; vector<bool> visited(V, false);" },
  { line: 3, text: "    q.push(start); visited[start] = true;" },
  { line: 4, text: "    while (!q.empty()) {" },
  { line: 5, text: "        int curr = q.front(); q.pop();" },
  { line: 6, text: "        for (int next : adj[curr]) {" },
  { line: 7, text: "            if (!visited[next]) {" },
  { line: 8, text: "                visited[next] = true; q.push(next);" },
  { line: 9, text: "                parent[next] = curr;" },
  { line: 10, text: "            }" },
  { line: 11, text: "        }" },
  { line: 12, text: "    }" },
  { line: 13, text: "}" },
]

const CODE_LINES_PYTHON = [
  { line: 1, text: "def bfs(adj, start):" },
  { line: 2, text: "    visited = {start}" },
  { line: 3, text: "    queue = deque([start])" },
  { line: 4, text: "    while queue:" },
  { line: 5, text: "        curr = queue.popleft()" },
  { line: 6, text: "        for neighbor in adj[curr]:" },
  { line: 7, text: "            if neighbor not in visited:" },
  { line: 8, text: "                visited.add(neighbor)" },
  { line: 9, text: "                queue.append(neighbor)" },
  { line: 10, text: "                parent[neighbor] = curr" },
  { line: 11, text: "    return parent" },
]

/**
 * ============================================================================
 * PHASE 10 — INTERACTIVE SIMULATION
 * ============================================================================
 * Heading: Understand the system by interacting with it.
 * Flagship Example: DSA Graph Traversal
 * Interface:
 *   - LEFT: graph simulation (nodes, edges, visited nodes, active node, current step)
 *   - RIGHT: algorithm explanation (Algorithm: BFS, Current step: e.g. 3, Why: The algorithm visits neighboring nodes before continuing deeper.)
 *   - BOTTOM: code (concise relevant code with synchronized line highlighting)
 * Controls:
 *   - Play
 *   - Pause
 *   - Next
 *   - Reset
 * Below:
 *   Three compact categories:
 *   - DSA
 *   - SYSTEM DESIGN
 *   - AI SYSTEMS
 * Rules: Obsidian, Pearl & Sapphire. Zero green. Calm educational motion.
 */
export function PracticeSimulationSection() {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(2) // Default at Step 3 to match prompt demo
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [codeLang, setCodeLang] = useState<"cpp" | "python">("cpp")
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const currentStep = BFS_STEPS[currentStepIndex]

  // Timer loop for auto playback
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= BFS_STEPS.length - 1) {
            setIsPlaying(false)
            return prev
          }
          return prev + 1
        })
      }, 1800)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isPlaying])

  const handlePlay = () => {
    if (currentStepIndex >= BFS_STEPS.length - 1) {
      setCurrentStepIndex(0)
    }
    setIsPlaying(true)
  }

  const handlePause = () => {
    setIsPlaying(false)
  }

  const handleNext = () => {
    setIsPlaying(false)
    setCurrentStepIndex((prev) => Math.min(BFS_STEPS.length - 1, prev + 1))
  }

  const handleReset = () => {
    setIsPlaying(false)
    setCurrentStepIndex(0)
  }

  const activeCodeLines = codeLang === "cpp" ? CODE_LINES_CPP : CODE_LINES_PYTHON

  return (
    <section
      id="simulation"
      className="relative w-full py-20 sm:py-24 lg:py-28 2xl:py-32 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] transition-colors"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* SECTION HEADER                                                   */}
        {/* ================================================================ */}
        <div className="max-w-[780px] 2xl:max-w-[860px] mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0073E6]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0073E6]">
              INTERACTIVE SIMULATION
            </span>
          </div>

          <h2 className="font-ui text-[28px] xs:text-[32px] sm:text-[40px] lg:text-[46px] 2xl:text-[52px] font-bold tracking-[-0.025em] text-[#0B0E14] dark:text-[#F8FAFC] leading-[1.12]">
            Understand the system by interacting with it.
          </h2>

          <p className="mt-4 font-ui text-[15px] sm:text-[17px] 2xl:text-[18px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
            Complex algorithms and memory state transitions are difficult to grasp
            through passive text alone. ASCI visualizes invariants, pointer frontiers,
            and execution paths in real time so you can inspect cause and effect directly.
          </p>
        </div>

        {/* ================================================================ */}
        {/* MAIN SIMULATION WORKBENCH CONTAINER                              */}
        {/* ================================================================ */}
        <div className="rounded-[10px] border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-[#111722] shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none overflow-hidden mb-12">
          {/* Top Control Bar: Flagship title + Controls (Play, Pause, Next, Reset) */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Flagship Example Badge */}
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-[#0073E6] bg-[#0073E6]/10 px-2.5 py-0.5 rounded-[4px] border border-[#0073E6]/20">
                FLAGSHIP EXAMPLE
              </span>
              <span className="font-ui text-[13px] sm:text-[14px] font-semibold text-[#0B0E14] dark:text-[#F8FAFC]">
                DSA Graph Traversal
              </span>
            </div>

            {/* Stepping Controls: Play · Pause · Next · Reset */}
            <div className="flex items-center flex-wrap gap-2 font-mono text-[11px]">
              {/* Play Button */}
              <button
                type="button"
                onClick={handlePlay}
                disabled={isPlaying}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-[6px] font-semibold transition-all select-none cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]",
                  isPlaying
                    ? "bg-[#0073E6] text-white shadow-sm opacity-50 cursor-not-allowed"
                    : "bg-[#0073E6] text-white hover:bg-[#1C49C2] active:translate-y-[1px]"
                )}
                aria-label="Play simulation"
              >
                <Play size={12} className="fill-current" />
                <span>Play</span>
              </button>

              {/* Pause Button */}
              <button
                type="button"
                onClick={handlePause}
                disabled={!isPlaying}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-[6px] font-medium transition-all select-none cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]",
                  !isPlaying
                    ? "bg-[#F1F5F9] dark:bg-[#111722] text-[#94A3B8] dark:text-[#64748B] border border-[#E2E8F0] dark:border-[#232D3F] cursor-not-allowed opacity-50"
                    : "bg-[#F1F5F9] dark:bg-[#141B26] text-[#0B0E14] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-[#232D3F] hover:border-[#0073E6]"
                )}
                aria-label="Pause simulation"
              >
                <Pause size={12} className="stroke-[2.5]" />
                <span>Pause</span>
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={handleNext}
                disabled={currentStepIndex >= BFS_STEPS.length - 1}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-[6px] transition-colors select-none cursor-pointer font-medium",
                  "bg-[#F1F5F9] dark:bg-[#111722] text-[#0B0E14] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-[#232D3F]",
                  "hover:border-[#0073E6]/60 disabled:opacity-40 disabled:cursor-not-allowed",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
                )}
                aria-label="Advance to next step"
              >
                <SkipForward size={12} />
                <span>Next</span>
              </button>

              {/* Reset Button */}
              <button
                type="button"
                onClick={handleReset}
                disabled={currentStepIndex === 0 && !isPlaying}
                className={cn(
                  "inline-flex items-center gap-1 px-3 py-2 min-h-[44px] rounded-[6px] transition-colors select-none cursor-pointer text-[#64748B] dark:text-[#94A3B8]",
                  "hover:text-[#0B0E14] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#1A2333]",
                  "disabled:opacity-40 disabled:cursor-not-allowed",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
                )}
                aria-label="Reset simulation to step 1"
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>

              {/* Step indicator counter */}
              <div className="pl-3 border-l border-[#E2E8F0] dark:border-[#232D3F] text-[#475569] dark:text-[#94A3B8] font-mono text-[11px] h-[44px] flex items-center [font-feature-settings:'tnum'_1]">
                Step <span className="font-bold text-[#0073E6] ml-1">{currentStep.stepNumber}</span>/{BFS_STEPS.length}
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* TWO-COLUMN TOP SECTION: LEFT (GRAPH) · RIGHT (EXPLANATION)   */}
          {/* ============================================================ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#E2E8F0] dark:border-[#232D3F]">
            {/* ------------------------------------------------------------ */}
            {/* LEFT: GRAPH SIMULATION (7 cols)                             */}
            {/* ------------------------------------------------------------ */}
            <div className="lg:col-span-7 p-5 sm:p-6 lg:border-r border-[#E2E8F0] dark:border-[#232D3F] bg-[#F8FAFC]/50 dark:bg-[#0B0E14]/40 flex flex-col justify-between">
              {/* Dynamic Header State: FIFO Queue & Visited Set */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-2 border-b border-[#E2E8F0] dark:border-[#232D3F] font-mono text-[11px]">
                {/* FIFO Queue State */}
                <div className="flex items-center gap-2">
                  <span className="text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider font-semibold">
                    FIFO Queue:
                  </span>
                  <div className="flex items-center gap-1.5">
                    {currentStep.queue.length === 0 ? (
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-[#0B0E14] text-[#94A3B8] dark:text-[#64748B] italic">
                        Empty []
                      </span>
                    ) : (
                      currentStep.queue.map((node, i) => (
                        <span
                          key={i}
                          className={cn(
                            "px-2 py-0.5 rounded-[4px] font-bold [font-feature-settings:'tnum'_1] transition-all",
                            i === 0
                              ? "bg-[#0073E6] text-white"
                              : "bg-white dark:bg-[#111722] text-[#0073E6] border border-[#E2E8F0] dark:border-[#232D3F]"
                          )}
                          title={i === 0 ? "Front of Queue (Next to Dequeue)" : "Back of Queue"}
                        >
                          {node}
                          {i === 0 && <span className="ml-1 text-[9px] font-normal opacity-85">(front)</span>}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* Visited Nodes State */}
                <div className="flex items-center gap-2">
                  <span className="text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider font-semibold">
                    Visited Nodes:
                  </span>
                  <span className="font-bold text-[#0B0E14] dark:text-[#F8FAFC] [font-feature-settings:'tnum'_1] bg-white dark:bg-[#111722] px-2 py-0.5 rounded-[4px] border border-[#E2E8F0] dark:border-[#232D3F]">
                    [{currentStep.visitedNodes.join(", ")}]
                  </span>
                </div>
              </div>

              {/* Accessible Live Region */}
              <div className="sr-only" aria-live="polite" aria-atomic="true">
                {`Simulation step ${currentStep.stepNumber}: Algorithm ${currentStep.algorithm}. Active node is ${currentStep.activeNode}. ${currentStep.whyItHappened}`}
              </div>

              {/* Functional SVG Directed Graph */}
              <div className="w-full flex-1 flex items-center justify-center p-2 sm:p-4 select-none min-h-[260px]">
                <svg
                  viewBox="0 0 510 260"
                  className="w-full h-auto max-h-[300px]"
                  role="img"
                  aria-label="Graph Simulation: Breadth First Search nodes and directed edges"
                >
                  <defs>
                    {/* Default Edge Arrow */}
                    <marker
                      id="sim-arrow-default"
                      viewBox="0 0 10 10"
                      refX="20"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94A3B8" />
                    </marker>

                    {/* Active Frontier Edge Arrow */}
                    <marker
                      id="sim-arrow-active"
                      viewBox="0 0 10 10"
                      refX="20"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0073E6" />
                    </marker>

                    {/* Path Edge Arrow */}
                    <marker
                      id="sim-arrow-path"
                      viewBox="0 0 10 10"
                      refX="20"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0073E6" />
                    </marker>
                  </defs>

                  {/* Directed Edges */}
                  {EDGES.map((edge) => {
                    const fromNode = NODES.find((n) => n.id === edge.from)!
                    const toNode = NODES.find((n) => n.id === edge.to)!
                    const isActive = currentStep.activeEdges.includes(edge.id)
                    const isPath = currentStep.pathEdges.includes(edge.id)

                    return (
                      <g key={edge.id} aria-hidden="true">
                        <line
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          stroke={
                            isActive
                              ? "#0073E6"
                              : isPath
                              ? "#0073E6"
                              : "#CBD5E1"
                          }
                          strokeWidth={isActive ? 2.5 : isPath ? 2 : 1.5}
                          strokeDasharray={
                            isActive
                              ? undefined
                              : isPath
                              ? undefined
                              : "4 3"
                          }
                          markerEnd={
                            isActive
                              ? "url(#sim-arrow-active)"
                              : isPath
                              ? "url(#sim-arrow-path)"
                              : "url(#sim-arrow-default)"
                          }
                          className="transition-all duration-300"
                        />
                      </g>
                    )
                  })}

                  {/* Graph Nodes */}
                  {NODES.map((node) => {
                    const isVisited = currentStep.visitedNodes.includes(node.id)
                    const isActive = currentStep.activeNode === node.id
                    const isInQueue = currentStep.queue.includes(node.id)
                    const nodeStatus = isActive
                      ? "Currently active node"
                      : isInQueue
                      ? "In queue awaiting evaluation"
                      : isVisited
                      ? "Visited node"
                      : "Unvisited node"

                    const jumpToNode = () => {
                      const stepIdx = BFS_STEPS.findIndex((s) => s.activeNode === node.id)
                      if (stepIdx !== -1) {
                        setIsPlaying(false)
                        setCurrentStepIndex(stepIdx)
                      }
                    }

                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Node ${node.label} (${node.sublabel}), status: ${nodeStatus}. Click to jump.`}
                        className="transition-all duration-300 cursor-pointer focus:outline-none group"
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={jumpToNode}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault()
                            jumpToNode()
                          }
                        }}
                      >
                        {/* Focus outline for keyboard users */}
                        <circle
                          r="26"
                          className="fill-transparent stroke-transparent group-focus-visible:stroke-[#0073E6] stroke-2 stroke-dasharray-[4_2] transition-colors"
                        />

                        {/* Outer Activation Ring for currently active node */}
                        {isActive && (
                          <circle
                            r="24"
                            className="fill-[#0073E6]/15 stroke-[#0073E6] stroke-[1.5]"
                          />
                        )}

                        {/* Core Node Circle */}
                        <circle
                          r="18"
                          className={cn(
                            "transition-all duration-300",
                            isActive
                              ? "fill-[#0073E6] stroke-[#0073E6] stroke-2"
                              : isInQueue
                              ? "fill-[#F2F8FE] dark:fill-[#0B0E14] stroke-[#0073E6] stroke-2"
                              : isVisited
                              ? "fill-white dark:fill-[#111722] stroke-[#0073E6] stroke-2"
                              : "fill-[#F1F5F9] dark:fill-[#0B0E14] stroke-[#CBD5E1] dark:stroke-[#232D3F] stroke-1",
                            "group-hover:stroke-[#0073E6] group-hover:stroke-2"
                          )}
                        />

                        {/* Node Label Text */}
                        <text
                          textAnchor="middle"
                          dy="4.5"
                          className={cn(
                            "font-mono text-[12px] font-bold select-none transition-colors",
                            isActive
                              ? "fill-white"
                              : isInQueue || isVisited
                              ? "fill-[#0073E6] dark:fill-[#F8FAFC]"
                              : "fill-[#64748B] dark:fill-[#94A3B8]"
                          )}
                        >
                          {node.label}
                        </text>

                        {/* Subtitle Under Node */}
                        <text
                          textAnchor="middle"
                          dy="32"
                          className="font-mono text-[9px] uppercase tracking-wider fill-[#64748B] dark:fill-[#94A3B8] font-medium"
                        >
                          {node.sublabel}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>

              {/* Traversal State Legend & Direct Step Indicators */}
              <div className="pt-3.5 border-t border-[#E2E8F0] dark:border-[#232D3F] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                {/* Visual Legend */}
                <div className="flex items-center gap-3.5" aria-hidden="true">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0073E6]" />
                    <span>Active node</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full border border-[#0073E6] bg-white dark:bg-[#111722]" />
                    <span>Visited nodes</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1] dark:bg-[#232D3F]" />
                    <span>Unvisited</span>
                  </span>
                </div>

                {/* Step Jumper Dots */}
                <div className="flex items-center gap-1" role="group" aria-label="Step navigator">
                  {BFS_STEPS.map((step, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false)
                        setCurrentStepIndex(idx)
                      }}
                      className={cn(
                        "w-5 h-5 rounded-[4px] text-[10px] font-mono font-semibold transition-all select-none cursor-pointer flex items-center justify-center",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]",
                        currentStepIndex === idx
                          ? "bg-[#0073E6] text-white"
                          : "text-[#64748B] hover:text-[#0B0E14] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#1A2333]"
                      )}
                      aria-label={`Jump to step ${idx + 1}`}
                      aria-current={currentStepIndex === idx ? "step" : undefined}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* RIGHT: ALGORITHM EXPLANATION (5 cols)                       */}
            {/* ------------------------------------------------------------ */}
            <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between bg-white dark:bg-[#111722]">
              <div>
                {/* Metadata Row */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2E8F0] dark:border-[#232D3F]">
                  <div className="flex items-center gap-2">
                    <Info size={14} className="text-[#0073E6]" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold text-[#0073E6]">
                      ALGORITHM EXPLANATION
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] uppercase">
                    BREADTH-FIRST SEARCH
                  </span>
                </div>

                {/* Exact Fields: Algorithm & Current step */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-medium">
                      Algorithm:
                    </span>
                    <span className="font-mono text-[13px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] bg-[#F8FAFC] dark:bg-[#0B0E14] px-2 py-0.5 rounded-[4px] border border-[#E2E8F0] dark:border-[#232D3F]">
                      {currentStep.algorithm}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-medium">
                      Current step:
                    </span>
                    <span className="font-mono text-[14px] font-bold text-[#0073E6] bg-[#0073E6]/10 px-2.5 py-0.5 rounded-[4px] border border-[#0073E6]/20">
                      {currentStep.stepNumber}
                    </span>
                  </div>
                </div>

                {/* Why Section */}
                <div className="mt-4 pt-4 border-t border-[#E2E8F0] dark:border-[#232D3F]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold block mb-2">
                    Why:
                  </span>
                  <div className="p-3.5 rounded-[8px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                    <p className="font-ui text-[14px] sm:text-[15px] leading-[1.6] text-[#0B0E14] dark:text-[#F8FAFC] font-medium">
                      {currentStep.whyItHappened}
                    </p>
                  </div>
                </div>

                {/* Active State Summary: Active Node & Current Path */}
                <div className="mt-4 grid grid-cols-2 gap-2 text-left">
                  <div className="p-2.5 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                    <span className="font-mono text-[10px] uppercase text-[#64748B] dark:text-[#94A3B8] block mb-0.5">
                      Active Node
                    </span>
                    <span className="font-mono text-[13px] font-bold text-[#0073E6]">
                      Node {currentStep.activeNode}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                    <span className="font-mono text-[10px] uppercase text-[#64748B] dark:text-[#94A3B8] block mb-0.5">
                      Frontier Path
                    </span>
                    <span className="font-mono text-[12px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] truncate block">
                      {currentStep.currentPath.join(" → ")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Link to Full Arena */}
              <div className="mt-6 pt-3.5 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                <span>O(V + E) Time · O(V) Space</span>
                <Link
                  href="/dsa"
                  className="inline-flex items-center gap-1 font-ui text-[12px] font-semibold text-[#0073E6] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] transition-colors rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
                >
                  <span>Explore in DSA Arena</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* BOTTOM: CONCISE RELEVANT CODE                                */}
          {/* ============================================================ */}
          <div className="p-5 sm:p-6 bg-[#0B0E14] text-[#F8FAFC]">
            {/* Code Header Bar: Language switcher + Currently Active Execution Line */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#232D3F] font-mono text-[11px]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-[#94A3B8]">
                  <Terminal size={13} className="text-[#0073E6]" />
                  <span className="font-semibold text-white">Algorithm Implementation</span>
                </div>

                {/* Language Switcher */}
                <div className="flex items-center rounded-[4px] bg-[#111722] p-0.5 border border-[#232D3F]">
                  <button
                    type="button"
                    onClick={() => setCodeLang("cpp")}
                    className={cn(
                      "px-2 py-0.5 rounded-[3px] text-[10px] transition-colors",
                      codeLang === "cpp"
                        ? "bg-[#0073E6] text-white font-bold"
                        : "text-[#94A3B8] hover:text-white"
                    )}
                  >
                    C++
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeLang("python")}
                    className={cn(
                      "px-2 py-0.5 rounded-[3px] text-[10px] transition-colors",
                      codeLang === "python"
                        ? "bg-[#0073E6] text-white font-bold"
                        : "text-[#94A3B8] hover:text-white"
                    )}
                  >
                    Python
                  </button>
                </div>
              </div>

              {/* Active Line Indicator */}
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0073E6]" />
                <span className="text-[#94A3B8]">
                  Active Line <span className="text-white font-bold">{currentStep.codeLine}</span>:
                </span>
                <span className="text-[#0073E6] font-semibold truncate max-w-[280px]">
                  {currentStep.codeOperation}
                </span>
              </div>
            </div>

            {/* Code Body with Synchronized Active Line Highlighting */}
            <pre
              tabIndex={0}
              role="region"
              aria-label={`Concise relevant BFS code in ${codeLang === "cpp" ? "C++" : "Python"}`}
              className="p-3 sm:p-4 rounded-[6px] bg-[#111722] font-mono text-[12px] leading-[1.7] overflow-x-auto border border-[#232D3F] [font-feature-settings:'tnum'_1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
            >
              <code>
                {activeCodeLines.map((item) => {
                  const isCurrentLine = item.line === currentStep.codeLine
                  return (
                    <div
                      key={item.line}
                      className={cn(
                        "px-2 -mx-2 rounded-[2px] transition-colors flex items-center",
                        isCurrentLine
                          ? "bg-[#0073E6]/20 text-white font-bold border-l-2 border-[#0073E6]"
                          : "text-[#94A3B8] hover:text-[#E2E8F0]"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block w-6 text-right mr-3 text-[11px] select-none",
                          isCurrentLine ? "text-[#0073E6] font-bold" : "text-[#475569]"
                        )}
                        aria-hidden="true"
                      >
                        {item.line}
                      </span>
                      <span className={cn(isCurrentLine ? "text-white" : "text-[#CBD5E1]")}>
                        {item.text}
                      </span>
                    </div>
                  )
                })}
              </code>
            </pre>
          </div>
        </div>

        {/* ================================================================ */}
        {/* BELOW: THREE COMPACT CATEGORIES                                  */}
        {/* DSA · SYSTEM DESIGN · AI SYSTEMS                                 */}
        {/* Each: icon/logo · title · description                            */}
        {/* ================================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {/* Category 1: DSA */}
          <Link
            href="/dsa"
            className="group p-5 sm:p-6 rounded-[10px] border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-[#111722] hover:border-[#0073E6]/50 transition-all flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
            aria-label="Explore DSA interactive simulations"
          >
            <div>
              <div className="p-2 rounded-[6px] bg-[#0073E6]/10 text-[#0073E6] w-fit mb-3.5 border border-[#0073E6]/20" aria-hidden="true">
                <Code2 size={18} />
              </div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0073E6] mb-1">
                DSA
              </div>
              <h3 className="font-ui text-[16px] sm:text-[17px] font-semibold text-[#0B0E14] dark:text-[#F8FAFC] group-hover:text-[#0073E6] transition-colors">
                Data Structures &amp; Algorithms
              </h3>
              <p className="mt-2 font-ui text-[13px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
                Interactive memory visualizers for graphs, binary trees, red-black rebalancing,
                and dynamic programming memoization grids.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between font-mono text-[11px] text-[#0073E6] font-semibold">
              <span>Inspect visual invariants</span>
              <ArrowRight size={13} className="text-[#64748B] group-hover:text-[#0073E6] group-hover:translate-x-1 transition-all" aria-hidden="true" />
            </div>
          </Link>

          {/* Category 2: SYSTEM DESIGN */}
          <Link
            href="/system-design"
            className="group p-5 sm:p-6 rounded-[10px] border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-[#111722] hover:border-[#0073E6]/50 transition-all flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
            aria-label="Explore System Design interactive simulations"
          >
            <div>
              <div className="p-2 rounded-[6px] bg-[#0073E6]/10 text-[#0073E6] w-fit mb-3.5 border border-[#0073E6]/20" aria-hidden="true">
                <Cpu size={18} />
              </div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0073E6] mb-1">
                SYSTEM DESIGN
              </div>
              <h3 className="font-ui text-[16px] sm:text-[17px] font-semibold text-[#0B0E14] dark:text-[#F8FAFC] group-hover:text-[#0073E6] transition-colors">
                System Design &amp; Architecture
              </h3>
              <p className="mt-2 font-ui text-[13px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
                Interactive state machines for write-ahead log (WAL) flush cycles, Raft
                consensus elections, and non-blocking event loops.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between font-mono text-[11px] text-[#0073E6] font-semibold">
              <span>Inspect crash recovery</span>
              <ArrowRight size={13} className="text-[#64748B] group-hover:text-[#0073E6] group-hover:translate-x-1 transition-all" aria-hidden="true" />
            </div>
          </Link>

          {/* Category 3: AI SYSTEMS */}
          <Link
            href="/ai-ml"
            className="group p-5 sm:p-6 rounded-[10px] border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-[#111722] hover:border-[#0073E6]/50 transition-all flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
            aria-label="Explore AI Systems interactive simulations"
          >
            <div>
              <div className="p-2 rounded-[6px] bg-[#0073E6]/10 text-[#0073E6] w-fit mb-3.5 border border-[#0073E6]/20" aria-hidden="true">
                <Layers size={18} />
              </div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0073E6] mb-1">
                AI SYSTEMS
              </div>
              <h3 className="font-ui text-[16px] sm:text-[17px] font-semibold text-[#0B0E14] dark:text-[#F8FAFC] group-hover:text-[#0073E6] transition-colors">
                AI &amp; Retrieval Systems
              </h3>
              <p className="mt-2 font-ui text-[13px] leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
                Visual vector embedding spatial projections, self-attention matrix heatmaps,
                and multi-agent execution DAGs.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between font-mono text-[11px] text-[#0073E6] font-semibold">
              <span>Inspect attention heads</span>
              <ArrowRight size={13} className="text-[#64748B] group-hover:text-[#0073E6] group-hover:translate-x-1 transition-all" aria-hidden="true" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
