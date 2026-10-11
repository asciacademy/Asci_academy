"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Zap,
  Play,
  RotateCcw,
  CheckCircle2,
  Clock,
  Send,
  MessageSquare,
  CreditCard,
  Mail,
  ArrowRight,
  GitBranch,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react"

export function AutomationPipelineVisualizer() {
  const [isRunning, setIsRunning] = useState(false)
  const [pulseStage, setPulseStage] = useState(0)
  const [processedEvents, setProcessedEvents] = useState(1429)

  const triggerPipeline = () => {
    if (isRunning) return
    setIsRunning(true)
    setPulseStage(1)

    setTimeout(() => {
      setPulseStage(2)
      setTimeout(() => {
        setPulseStage(3)
        setTimeout(() => {
          setPulseStage(4)
          setProcessedEvents((prev) => prev + 1)
          setIsRunning(false)
        }, 1200)
      }, 1200)
    }, 1000)
  }

  const resetPipeline = () => {
    setIsRunning(false)
    setPulseStage(0)
  }

  return (
    <div className="rounded-[16px] border border-border/80 dark:border-white/10 bg-[#0B0E14] text-slate-100 p-5 sm:p-7 shadow-xl space-y-6 font-mono text-xs select-none overflow-hidden">
      {/* Visualizer Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Enterprise AI Workflow Automation Canvas
            </h3>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            n8n &amp; Python Webhook Mesh: Observe multi-branch AI decision trees executing without human intervention.
          </p>
        </div>

        {/* Trigger Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={triggerPipeline}
            disabled={isRunning}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-bold text-xs transition-all shadow-md active:scale-95 cursor-pointer"
          >
            {isRunning ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <Zap className="w-3.5 h-3.5 fill-current" />
                </motion.div>
                <span>Dispatching Packet...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Simulate Event Trigger</span>
              </>
            )}
          </button>

          {pulseStage > 0 && (
            <button
              onClick={resetPipeline}
              className="p-1.5 rounded-[8px] border border-white/10 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Reset Canvas"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Node Topology Canvas */}
      <div className="relative py-4 px-2 space-y-6">
        {/* Node 1 & 2: Trigger -> AI Classifier */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Node 1: Webhook Trigger */}
          <motion.div
            animate={{
              borderColor: pulseStage === 1 ? "#F59E0B" : "rgba(255,255,255,0.12)",
              backgroundColor: pulseStage === 1 ? "rgba(245, 158, 11, 0.12)" : "rgba(255,255,255,0.02)",
            }}
            className="p-4 rounded-[12px] border transition-all"
          >
            <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2">
              <span className="font-bold text-amber-400 uppercase">Input Trigger Node</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                HTTP POST
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[9px] bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Inbound Webhook</div>
                <div className="text-[10px] text-slate-400">/api/v1/customer-escalation</div>
              </div>
            </div>
            <div className="mt-3 p-2 rounded bg-black/40 border border-white/5 text-[10px] text-slate-400 font-mono">
              Payload: {`{ "ticket_id": "TCK-881", "urgency": "urgent" }`}
            </div>
          </motion.div>

          {/* Node 2: AI Intent Classifier & Parser */}
          <motion.div
            animate={{
              borderColor: pulseStage === 2 ? "#38BDF8" : "rgba(255,255,255,0.12)",
              backgroundColor: pulseStage === 2 ? "rgba(56, 189, 248, 0.12)" : "rgba(255,255,255,0.02)",
            }}
            className="p-4 rounded-[12px] border transition-all"
          >
            <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2">
              <span className="font-bold text-[#38BDF8] uppercase">AI Reasoning Core</span>
              <span className="px-1.5 py-0.5 rounded bg-[#0073E6]/20 text-[#38BDF8] border border-[#0073E6]/30">
                Claude 3.7 Sonnet
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[9px] bg-[#0073E6]/20 text-[#38BDF8] flex items-center justify-center shrink-0">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Sentiment &amp; Action Classifier</div>
                <div className="text-[10px] text-slate-400">Pydantic Schema Validation</div>
              </div>
            </div>
            <div className="mt-3 p-2 rounded bg-black/40 border border-white/5 text-[10px] text-emerald-400 font-mono">
              Decision: Urgent Priority &rarr; Fork 3 Parallel Actions
            </div>
          </motion.div>
        </div>

        {/* Connecting Animated Splitter Cable */}
        <div className="relative flex items-center justify-center">
          <div className="w-full h-1 bg-white/10 rounded-full relative overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400 via-sky-400 to-emerald-400"
              animate={{
                width: pulseStage === 0 ? "0%" : pulseStage === 1 ? "40%" : pulseStage === 2 ? "70%" : "100%",
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* Node 3: 3 Parallel Output Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Action 1: Slack Alert */}
          <motion.div
            animate={{
              borderColor: pulseStage >= 3 ? "#10B981" : "rgba(255,255,255,0.12)",
              backgroundColor: pulseStage >= 3 ? "rgba(16, 185, 129, 0.12)" : "rgba(255,255,255,0.02)",
            }}
            className="p-3.5 rounded-[12px] border transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-[7px] bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <MessageSquare className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs font-bold text-white">Slack Alert</div>
            </div>
            <div className="text-[10px] text-slate-400 leading-tight">
              Pings on-call engineering channel with synthesized debug stack.
            </div>
            <div className="mt-2 text-[9px] font-mono text-emerald-400 font-semibold">
              {pulseStage >= 3 ? "Delivered in 82ms ✓" : "Pending trigger"}
            </div>
          </motion.div>

          {/* Action 2: Stripe / Database Action */}
          <motion.div
            animate={{
              borderColor: pulseStage >= 3 ? "#10B981" : "rgba(255,255,255,0.12)",
              backgroundColor: pulseStage >= 3 ? "rgba(16, 185, 129, 0.12)" : "rgba(255,255,255,0.02)",
            }}
            className="p-3.5 rounded-[12px] border transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-[7px] bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <CreditCard className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs font-bold text-white">Ledger Update</div>
            </div>
            <div className="text-[10px] text-slate-400 leading-tight">
              Updates Postgres database state &amp; attaches transaction audit log.
            </div>
            <div className="mt-2 text-[9px] font-mono text-emerald-400 font-semibold">
              {pulseStage >= 3 ? "Committed (ACID compliant) ✓" : "Pending trigger"}
            </div>
          </motion.div>

          {/* Action 3: Customer Email Notification */}
          <motion.div
            animate={{
              borderColor: pulseStage >= 3 ? "#10B981" : "rgba(255,255,255,0.12)",
              backgroundColor: pulseStage >= 3 ? "rgba(16, 185, 129, 0.12)" : "rgba(255,255,255,0.02)",
            }}
            className="p-3.5 rounded-[12px] border transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-[7px] bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <Mail className="w-3.5 h-3.5" />
              </div>
              <div className="text-xs font-bold text-white">AI Email Reply</div>
            </div>
            <div className="text-[10px] text-slate-400 leading-tight">
              Dispatches tailored personalized status update to customer.
            </div>
            <div className="mt-2 text-[9px] font-mono text-emerald-400 font-semibold">
              {pulseStage >= 3 ? "Sent via Resend (200 OK) ✓" : "Pending trigger"}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Visual Status Footer */}
      <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Active Pipeline Latency: 240ms round-trip</span>
        </div>

        <div className="flex items-center gap-3">
          <span>
            Total Events Simulated: <strong className="text-white">{processedEvents}</strong>
          </span>
          <span className="text-emerald-400 font-bold">100% Reliability</span>
        </div>
      </div>
    </div>
  )
}
