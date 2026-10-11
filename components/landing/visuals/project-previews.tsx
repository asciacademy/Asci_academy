"use client"

import React from "react"
import {
  FileText,
  Activity,
  ShoppingBag,
  Terminal,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  GitPullRequest,
  Sparkles,
} from "lucide-react"

export type ProjectPreviewId =
  | "ai-resume"
  | "event-stream"
  | "ecommerce"
  | "agent-sandbox"
  | "developer-portfolio"
  | "mobile-tracker"

interface ProjectPreviewProps {
  id: ProjectPreviewId
  className?: string
}

/**
 * 16:10 Realistic Project UI Previews
 * Meets the 70% visual / 30% text standard.
 * Real interfaces that make visitors immediately think: "Students build things like this."
 * Palette: Obsidian (#0B0E14), Pearl (#FDFDFC), Action Sapphire Blue (#0073E6), Soft Gold (#F59E0B). Zero Green.
 */
export function ProjectPreview({ id, className = "" }: ProjectPreviewProps) {
  switch (id) {
    case "ai-resume":
      return (
        <div className={`relative w-full aspect-[16/10] rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3.5 flex flex-col justify-between select-none ${className}`}>
          {/* App Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0073E6] animate-pulse" />
              <span className="text-[#EDEDED] font-semibold">AI Resume Analyzer</span>
            </div>
            <span className="text-[#38BDF8] bg-[#0073E6]/10 px-1.5 py-0.5 rounded-[4px]">
              ATS Engine v2.4
            </span>
          </div>

          {/* Realistic Dashboard Body */}
          <div className="grid grid-cols-12 gap-2.5 my-auto py-1">
            {/* Left: Resume Document Preview */}
            <div className="col-span-5 bg-[#0B0E14] rounded-[8px] p-2 border border-[#1E293B] space-y-1">
              <div className="flex items-center gap-1 text-[8.5px] font-mono text-[#94A3B8]">
                <FileText className="w-3 h-3 text-[#38BDF8]" />
                <span className="truncate">candidate_cv.pdf</span>
              </div>
              <div className="h-1.5 w-full bg-[#1E293B] rounded-full" />
              <div className="h-1.5 w-4/5 bg-[#1E293B] rounded-full" />
              <div className="h-1.5 w-3/4 bg-[#1E293B] rounded-full" />
              <div className="pt-1 flex flex-wrap gap-1">
                <span className="text-[7px] font-mono text-[#38BDF8] bg-[#0073E6]/20 px-1 rounded-[2px]">FastAPI</span>
                <span className="text-[7px] font-mono text-[#F59E0B] bg-[#F59E0B]/20 px-1 rounded-[2px]">Docker</span>
              </div>
            </div>

            {/* Right: ATS Score & Feedback */}
            <div className="col-span-7 space-y-2">
              <div className="bg-[#141C2B] rounded-[8px] p-2 border border-[#1E293B] flex items-center justify-between">
                <div>
                  <div className="text-[8px] font-mono text-[#94A3B8] uppercase">ATS Compatibility</div>
                  <div className="text-[14px] font-mono font-bold text-[#F59E0B]">94 / 100</div>
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-[#F59E0B] flex items-center justify-center text-[9px] font-mono font-bold text-[#EDEDED]">
                  A+
                </div>
              </div>

              <div className="bg-[#0B0E14] rounded-[6px] p-1.5 border border-[#1E293B] space-y-1">
                <div className="flex items-center gap-1 text-[7.5px] font-mono text-[#38BDF8]">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  <span>Metrics quantified in 4 experience bullets</span>
                </div>
                <div className="flex items-center gap-1 text-[7.5px] font-mono text-[#F59E0B]">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>Recommendation: Link live capstone demo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1.5 border-t border-[#1E293B]">
            <span>FastAPI · PyMuPDF · OpenAI</span>
            <span className="text-[#38BDF8]">Live Demo Active</span>
          </div>
        </div>
      )

    case "event-stream":
      return (
        <div className={`relative w-full aspect-[16/10] rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3.5 flex flex-col justify-between select-none ${className}`}>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono">
            <div className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-[#0073E6]" />
              <span className="text-[#EDEDED] font-semibold">Distributed Stream Telemetry</span>
            </div>
            <span className="text-[#38BDF8] font-mono text-[9px]">24.2k req/s</span>
          </div>

          {/* Telemetry Grid */}
          <div className="my-auto py-1 space-y-2">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-[#141C2B] p-2 rounded-[6px] border border-[#1E293B]">
                <div className="text-[7.5px] font-mono text-[#64748B]">Latency p99</div>
                <div className="text-[12px] font-mono font-bold text-[#38BDF8]">4.8ms</div>
              </div>
              <div className="bg-[#141C2B] p-2 rounded-[6px] border border-[#1E293B]">
                <div className="text-[7.5px] font-mono text-[#64748B]">Drop Rate</div>
                <div className="text-[12px] font-mono font-bold text-[#EDEDED]">0.00%</div>
              </div>
              <div className="bg-[#141C2B] p-2 rounded-[6px] border border-[#1E293B]">
                <div className="text-[7.5px] font-mono text-[#64748B]">Ring Buffer</div>
                <div className="text-[12px] font-mono font-bold text-[#F59E0B]">42% Fill</div>
              </div>
            </div>

            {/* Sparkline Visual */}
            <div className="bg-[#0B0E14] p-2 rounded-[6px] border border-[#1E293B] flex items-center justify-between">
              <span className="text-[8px] font-mono text-[#64748B]">Throughput (60s)</span>
              <div className="flex items-end gap-1 h-5">
                <span className="w-1.5 h-2 bg-[#0073E6] rounded-xs" />
                <span className="w-1.5 h-3 bg-[#0073E6] rounded-xs" />
                <span className="w-1.5 h-2 bg-[#0073E6] rounded-xs" />
                <span className="w-1.5 h-4 bg-[#38BDF8] rounded-xs" />
                <span className="w-1.5 h-5 bg-[#F59E0B] rounded-xs" />
                <span className="w-1.5 h-4 bg-[#0073E6] rounded-xs" />
                <span className="w-1.5 h-3 bg-[#0073E6] rounded-xs" />
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1.5 border-t border-[#1E293B]">
            <span>Go 1.22 · Redis PubSub · WebSockets</span>
            <span className="text-[#38BDF8]">CI Bench Pass</span>
          </div>
        </div>
      )

    case "ecommerce":
      return (
        <div className={`relative w-full aspect-[16/10] rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3.5 flex flex-col justify-between select-none ${className}`}>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span className="text-[#EDEDED] font-semibold">Headless Storefront</span>
            </div>
            <span className="text-[#F59E0B] text-[9px]">Stripe Webhook Ready</span>
          </div>

          {/* Storefront Layout */}
          <div className="grid grid-cols-12 gap-2 my-auto py-1 items-center">
            <div className="col-span-7 bg-[#141C2B] rounded-[8px] p-2 border border-[#1E293B] space-y-1">
              <div className="w-12 h-2 bg-[#0073E6] rounded-full" />
              <div className="text-[10px] font-mono text-[#EDEDED] font-semibold">Mechanical Keyboards</div>
              <div className="text-[8px] font-mono text-[#94A3B8]">Optimistic cart mutations with server actions</div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[9px] font-mono text-[#F59E0B] font-bold">$189.00</span>
                <span className="text-[7.5px] font-mono bg-[#0073E6] text-white px-1.5 py-0.5 rounded-[3px]">Add</span>
              </div>
            </div>

            <div className="col-span-5 bg-[#0B0E14] rounded-[8px] p-2 border border-[#1E293B] space-y-1 text-center">
              <div className="text-[8px] font-mono text-[#64748B]">Cart Subtotal</div>
              <div className="text-[12px] font-mono font-bold text-[#EDEDED]">$378.00</div>
              <div className="w-full bg-[#0073E6] text-white text-[8px] font-mono py-1 rounded-[3px]">
                Instant Checkout
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1.5 border-t border-[#1E293B]">
            <span>Next.js 15 · Postgres · Tailwind</span>
            <span className="text-[#38BDF8]">Edge Cached</span>
          </div>
        </div>
      )

    case "agent-sandbox":
      return (
        <div className={`relative w-full aspect-[16/10] rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3.5 flex flex-col justify-between select-none ${className}`}>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="text-[#EDEDED] font-semibold">Autonomous Agent Sandbox</span>
            </div>
            <span className="text-[#0073E6] text-[9px]">Docker Isolation</span>
          </div>

          {/* Agent Visual Nodes */}
          <div className="my-auto py-1 space-y-1.5 font-mono">
            <div className="bg-[#141C2B] rounded-[6px] p-1.5 border border-[#1E293B] flex items-center justify-between text-[8px]">
              <span className="text-[#38BDF8]">Planner: AST Parse passed</span>
              <span className="text-[#EDEDED]">12ms</span>
            </div>
            <div className="bg-[#141C2B] rounded-[6px] p-1.5 border border-[#1E293B] flex items-center justify-between text-[8px]">
              <span className="text-[#F59E0B]">Runner: 34/34 tests green</span>
              <span className="text-[#EDEDED]">180ms</span>
            </div>
            <div className="bg-[#0B0E14] rounded-[6px] p-1.5 border border-[#1E293B] text-[7.5px] text-[#64748B] truncate">
              Diff applied: refactor(cache): replace sync map with lockless ring
            </div>
          </div>

          {/* Footer Bar */}
          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1.5 border-t border-[#1E293B]">
            <span>LangGraph · Docker · TypeScript</span>
            <span className="text-[#38BDF8]">Artifacts Generated</span>
          </div>
        </div>
      )

    case "developer-portfolio":
      return (
        <div className={`relative w-full aspect-[16/10] rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3.5 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono">
            <div className="flex items-center gap-2">
              <GitPullRequest className="w-3.5 h-3.5 text-[#0073E6]" />
              <span className="text-[#EDEDED] font-semibold">Developer Proof Engine</span>
            </div>
            <span className="text-[#38BDF8] text-[9px]">Verified Repos</span>
          </div>

          <div className="my-auto py-1 space-y-1.5">
            <div className="bg-[#141C2B] p-2 rounded-[6px] border border-[#1E293B] flex items-center justify-between">
              <div>
                <div className="text-[8px] font-mono text-[#64748B]">Verified Pull Requests</div>
                <div className="text-[12px] font-mono font-bold text-[#EDEDED]">18 Production PRs</div>
              </div>
              <div className="text-[9px] font-mono text-[#38BDF8] bg-[#0073E6]/10 px-2 py-1 rounded-[4px]">
                100% CI Green
              </div>
            </div>
            <div className="text-[8px] font-mono text-[#94A3B8] pl-1">
              Public portfolio deployed with system architecture diagrams &amp; telemetry
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1.5 border-t border-[#1E293B]">
            <span>GitHub API · Next.js · Tailwind</span>
            <span className="text-[#F59E0B]">Portfolio Ready</span>
          </div>
        </div>
      )

    case "mobile-tracker":
      return (
        <div className={`relative w-full aspect-[16/10] rounded-[12px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3.5 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono">
            <div className="flex items-center gap-2">
              <Smartphone className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span className="text-[#EDEDED] font-semibold">Mobile Habit Engine</span>
            </div>
            <span className="text-[#F59E0B] text-[9px]">60 FPS Gesture</span>
          </div>

          <div className="my-auto py-1 flex items-center justify-around">
            <div className="w-20 bg-[#141C2B] p-1.5 rounded-[8px] border border-[#1E293B] space-y-1 text-center">
              <div className="text-[7.5px] font-mono text-[#64748B]">Streak</div>
              <div className="text-[11px] font-mono font-bold text-[#F59E0B]">42 Days</div>
            </div>
            <div className="space-y-1 text-left">
              <div className="text-[8.5px] font-mono text-[#EDEDED] font-semibold">Offline-First SQLite</div>
              <div className="text-[7.5px] font-mono text-[#64748B]">Reanimated 3 gesture spring</div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1.5 border-t border-[#1E293B]">
            <span>React Native · Expo · SQLite</span>
            <span className="text-[#38BDF8]">iOS / Android Build</span>
          </div>
        </div>
      )

    default:
      return null
  }
}
