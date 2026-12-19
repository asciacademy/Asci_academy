"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Bot,
  Play,
  RotateCcw,
  CheckCircle2,
  Terminal,
  Database,
  Code2,
  Cpu,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Search,
} from "lucide-react"

interface SimulationStep {
  stepIndex: number
  activeNode: string
  label: string
  log: string
  status: "idle" | "running" | "success" | "loop"
}

export function InteractiveAgentFlow() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [simulationLogs, setSimulationLogs] = useState<string[]>([])
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const steps: SimulationStep[] = [
    {
      stepIndex: 1,
      activeNode: "goal",
      label: "Task Ingestion",
      log: "[INGEST] User Goal received: 'Build and verify LangGraph agent with tool execution'",
      status: "running",
    },
    {
      stepIndex: 2,
      activeNode: "planner",
      label: "Supervisor Planner",
      log: "[PLANNER] Decomposing task into 3 sub-graphs: ToolRegistry, VectorRAG, SandboxRunner",
      status: "running",
    },
    {
      stepIndex: 3,
      activeNode: "tools",
      label: "Parallel Tool Execution",
      log: "[TOOLS] Fetching API documentation from Qdrant vector store and compiling test cases",
      status: "running",
    },
    {
      stepIndex: 4,
      activeNode: "verifier",
      label: "Self-Healing Verifier",
      log: "[VERIFY] Running compiler sandbox: All 8 test assertions passed! Exit code 0 ✓",
      status: "success",
    },
  ]

  const runSimulation = () => {
    if (isPlaying) return
    setIsPlaying(true)
    setCurrentStep(1)
    setSimulationLogs([steps[0].log])

    // Advance step 1 -> step 2
    timeoutRef.current = setTimeout(() => {
      setCurrentStep(2)
      setSimulationLogs((prev) => [...prev, steps[1].log])

      // Advance step 2 -> step 3
      timeoutRef.current = setTimeout(() => {
        setCurrentStep(3)
        setSimulationLogs((prev) => [...prev, steps[2].log])

        // Advance step 3 -> step 4
        timeoutRef.current = setTimeout(() => {
          setCurrentStep(4)
          setSimulationLogs((prev) => [...prev, steps[3].log])
          setIsPlaying(false)
        }, 1600)
      }, 1600)
    }, 1600)
  }

  const resetSimulation = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setIsPlaying(false)
    setCurrentStep(0)
    setSimulationLogs([])
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <div className="rounded-[16px] border border-border/80 dark:border-white/10 bg-card dark:bg-[#0F141E] p-5 sm:p-7 shadow-lg space-y-6">
      {/* Visual Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/60 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D6EFD] animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
              Interactive Multi-Agent Architecture Visualizer
            </h3>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Watch how autonomous agents plan, query vector databases, call tools, and verify outputs in real-time.
          </p>
        </div>

        {/* Simulation Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={runSimulation}
            disabled={isPlaying}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[9px] bg-[#0D6EFD] hover:bg-[#0B5ED7] disabled:opacity-50 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            {isPlaying ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Simulating Flow...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Agent Simulation</span>
              </>
            )}
          </button>

          {currentStep > 0 && (
            <button
              type="button"
              onClick={resetSimulation}
              className="p-2 rounded-[9px] border border-border dark:border-white/10 bg-secondary dark:bg-[#161D2B] hover:bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              title="Reset Simulation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Visual Agent Flow Nodes Diagram */}
      <div className="relative py-4 px-2">
        {/* Animated Connecting SVG Wire in background */}
        <div className="hidden lg:block absolute top-1/2 left-8 right-8 -translate-y-1/2 h-1 bg-border/60 dark:bg-white/10 -z-0">
          {/* Animated Glowing Packet Beam */}
          {isPlaying && (
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-[#0D6EFD] to-[#38BDF8] shadow-[0_0_12px_#0D6EFD]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 4.8, ease: "linear" }}
            />
          )}
        </div>

        {/* 4 Interactive Nodes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          {/* Node 1: Task Ingestion */}
          <div
            className={`p-4 rounded-[12px] border transition-all duration-300 flex flex-col justify-between space-y-3 ${
              currentStep === 1
                ? "bg-[#0D6EFD]/10 border-[#0D6EFD] shadow-md ring-2 ring-[#0D6EFD]/20"
                : "bg-secondary/50 dark:bg-[#121824] border-border/80 dark:border-white/5"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">
                Node 01
              </span>
              <span
                className={`w-2 h-2 rounded-full ${
                  currentStep === 1 ? "bg-[#0D6EFD] animate-ping" : currentStep > 1 ? "bg-emerald-500" : "bg-neutral-600"
                }`}
              />
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[8px] bg-[#0D6EFD]/10 text-[#0D6EFD] flex items-center justify-center shrink-0">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground">Task Ingestion</h4>
                <p className="text-[10px] text-muted-foreground">User Goal &amp; Context</p>
              </div>
            </div>

            <div className="p-2 rounded-[6px] bg-background/80 dark:bg-black/40 border border-border/60 dark:border-white/5 text-[10px] font-mono text-muted-foreground truncate">
              {currentStep >= 1 ? "Active Payload: Validated" : "Waiting for trigger..."}
            </div>
          </div>

          {/* Node 2: Supervisor Planner */}
          <div
            className={`p-4 rounded-[12px] border transition-all duration-300 flex flex-col justify-between space-y-3 ${
              currentStep === 2
                ? "bg-[#0D6EFD]/10 border-[#0D6EFD] shadow-md ring-2 ring-[#0D6EFD]/20"
                : "bg-secondary/50 dark:bg-[#121824] border-border/80 dark:border-white/5"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">
                Node 02
              </span>
              <span
                className={`w-2 h-2 rounded-full ${
                  currentStep === 2 ? "bg-[#0D6EFD] animate-ping" : currentStep > 2 ? "bg-emerald-500" : "bg-neutral-600"
                }`}
              />
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[8px] bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground">Supervisor Planner</h4>
                <p className="text-[10px] text-muted-foreground">LangGraph State Graph</p>
              </div>
            </div>

            <div className="p-2 rounded-[6px] bg-background/80 dark:bg-black/40 border border-border/60 dark:border-white/5 text-[10px] font-mono text-muted-foreground truncate">
              {currentStep >= 2 ? "Decomposed: 3 Sub-Tasks" : "Graph standby"}
            </div>
          </div>

          {/* Node 3: Parallel Tool Execution */}
          <div
            className={`p-4 rounded-[12px] border transition-all duration-300 flex flex-col justify-between space-y-3 ${
              currentStep === 3
                ? "bg-[#0D6EFD]/10 border-[#0D6EFD] shadow-md ring-2 ring-[#0D6EFD]/20"
                : "bg-secondary/50 dark:bg-[#121824] border-border/80 dark:border-white/5"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">
                Node 03
              </span>
              <span
                className={`w-2 h-2 rounded-full ${
                  currentStep === 3 ? "bg-[#0D6EFD] animate-ping" : currentStep > 3 ? "bg-emerald-500" : "bg-neutral-600"
                }`}
              />
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[8px] bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground">Tools &amp; Vector RAG</h4>
                <p className="text-[10px] text-muted-foreground">MCP &amp; Qdrant Embeddings</p>
              </div>
            </div>

            <div className="p-2 rounded-[6px] bg-background/80 dark:bg-black/40 border border-border/60 dark:border-white/5 text-[10px] font-mono text-muted-foreground truncate">
              {currentStep >= 3 ? "Vector Distance: 0.88 ✓" : "Tools idle"}
            </div>
          </div>

          {/* Node 4: Self-Healing Verifier */}
          <div
            className={`p-4 rounded-[12px] border transition-all duration-300 flex flex-col justify-between space-y-3 ${
              currentStep === 4
                ? "bg-emerald-500/10 border-emerald-500 shadow-md ring-2 ring-emerald-500/20"
                : "bg-secondary/50 dark:bg-[#121824] border-border/80 dark:border-white/5"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">
                Node 04
              </span>
              <span
                className={`w-2 h-2 rounded-full ${
                  currentStep === 4 ? "bg-emerald-500" : "bg-neutral-600"
                }`}
              />
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-[8px] bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground">Sandbox Verifier</h4>
                <p className="text-[10px] text-muted-foreground">Self-Healing Loop</p>
              </div>
            </div>

            <div className="p-2 rounded-[6px] bg-background/80 dark:bg-black/40 border border-border/60 dark:border-white/5 text-[10px] font-mono text-muted-foreground truncate">
              {currentStep === 4 ? "All Tests Passed (0 Errors)" : "Compiler standby"}
            </div>
          </div>
        </div>
      </div>

      {/* Live Execution Stream Terminal Log */}
      <div className="p-4 rounded-[10px] bg-[#0B0E14] text-slate-100 font-mono text-xs border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#0D6EFD]" />
            <span>Agent Telemetry Output Stream</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400">
            {isPlaying ? "EXECUTION RUNNING" : currentStep === 4 ? "EXECUTION COMPLETED" : "READY"}
          </span>
        </div>

        <div className="space-y-1.5 py-1 min-h-[75px] max-h-[140px] overflow-y-auto">
          {simulationLogs.length === 0 ? (
            <p className="text-slate-500 text-xs italic">
              Click &ldquo;Run Agent Simulation&rdquo; above to see real-time state machine execution and tool calling.
            </p>
          ) : (
            simulationLogs.map((log, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs text-slate-300 leading-relaxed font-mono flex items-start gap-2"
              >
                <span className="text-[#0D6EFD] shrink-0">›</span>
                <span>{log}</span>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
