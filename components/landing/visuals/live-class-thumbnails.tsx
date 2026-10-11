"use client"

import React from "react"
import { Radio, Terminal, Cpu, Brain, Layers, GitPullRequest } from "lucide-react"

export type LiveClassThumbnailId =
  | "web-dev"
  | "ai-agents"
  | "distributed-systems"
  | "system-design"
  | "dsa-algorithms"

interface LiveClassThumbnailProps {
  id: LiveClassThumbnailId
  className?: string
  isLive?: boolean
}

/**
 * 16:9 Vector-crisp Live Class Visual Thumbnails
 * Custom visuals per topic (Browser/App for Web Dev, Agent/Graph for AI, Code for Python/Go, Algorithm for DSA).
 * Palette: Obsidian (#0B0E14), Pearl (#FDFDFC), Action Sapphire Blue (#0073E6), Soft Gold (#F59E0B). Zero Green.
 */
export function LiveClassThumbnail({ id, className = "", isLive = false }: LiveClassThumbnailProps) {
  switch (id) {
    case "web-dev":
      return (
        <div className={`relative w-full aspect-video rounded-[10px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-[#38BDF8] flex items-center gap-1">
              <Terminal className="w-3 h-3 text-[#0073E6]" /> Full-Stack Studio
            </span>
            <span className="text-[#94A3B8]">Next.js 15 App</span>
          </div>

          <div className="my-auto py-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0073E6] animate-pulse" />
              <span className="text-[10px] font-mono text-[#EDEDED] font-semibold">Live Screen &amp; Code Sync</span>
            </div>
            <div className="text-[9px] font-mono text-[#64748B] pl-4">
              Building full-stack app with React Server Components &amp; Edge caching
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span className="text-[#0073E6] font-semibold">Hands-on Pairing</span>
            <span className="text-[#EDEDED]">Monday 7:00 PM</span>
          </div>
        </div>
      )

    case "ai-agents":
      return (
        <div className={`relative w-full aspect-video rounded-[10px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-[#F59E0B] flex items-center gap-1">
              <Brain className="w-3 h-3 text-[#F59E0B]" /> Multi-Agent AI
            </span>
            <span className="text-[#38BDF8]">LangGraph &amp; MCP</span>
          </div>

          <div className="my-auto py-1 flex items-center justify-around">
            <div className="bg-[#141C2B] border border-[#0073E6]/40 px-2 py-1 rounded-[4px] text-center">
              <span className="text-[8px] font-mono text-[#38BDF8] block">State</span>
              <span className="text-[9px] font-mono text-[#EDEDED] font-bold">Graph</span>
            </div>
            <span className="text-[#F59E0B] text-[10px]">⇄</span>
            <div className="bg-[#141C2B] border border-[#F59E0B]/40 px-2 py-1 rounded-[4px] text-center">
              <span className="text-[8px] font-mono text-[#F59E0B] block">Tool</span>
              <span className="text-[9px] font-mono text-[#EDEDED] font-bold">Sandbox</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span className="text-[#F59E0B] font-semibold">Interactive Workshop</span>
            <span className="text-[#EDEDED]">Wednesday 6:30 PM</span>
          </div>
        </div>
      )

    case "distributed-systems":
      return (
        <div className={`relative w-full aspect-video rounded-[10px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-[#0073E6] flex items-center gap-1">
              <Radio className="w-3 h-3 text-[#0073E6] animate-pulse" /> Event Streams
            </span>
            <span className="text-[#EDEDED] text-[9px] bg-[#0073E6]/20 px-1.5 py-0.5 rounded-[3px]">Go 1.22</span>
          </div>

          <div className="my-auto py-1 space-y-1">
            <div className="text-[9.5px] font-mono text-[#EDEDED] font-semibold">Non-Blocking Queue Backpressure</div>
            <div className="text-[8.5px] font-mono text-[#64748B]">
              Handling 20k concurrent WebSocket connections with zero drops
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span className="text-[#38BDF8] font-semibold">Architecture Clinic</span>
            <span className="text-[#EDEDED]">Today 18:00 UTC</span>
          </div>
        </div>
      )

    case "system-design":
      return (
        <div className={`relative w-full aspect-video rounded-[10px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-[#38BDF8] flex items-center gap-1">
              <Layers className="w-3 h-3 text-[#0073E6]" /> System Design
            </span>
            <span className="text-[#F59E0B]">100k QPS Clinic</span>
          </div>

          <div className="my-auto py-1 flex items-center justify-between gap-1">
            <div className="bg-[#141C2B] p-1 rounded-[4px] border border-[#1E293B] text-center flex-1">
              <span className="text-[7.5px] font-mono text-[#64748B] block">Gateway</span>
              <span className="text-[8.5px] font-mono text-[#EDEDED]">Envoy LB</span>
            </div>
            <span className="text-[#64748B] text-[8px]">→</span>
            <div className="bg-[#141C2B] p-1 rounded-[4px] border border-[#1E293B] text-center flex-1">
              <span className="text-[7.5px] font-mono text-[#64748B] block">Cache</span>
              <span className="text-[8.5px] font-mono text-[#38BDF8]">Redis Cluster</span>
            </div>
            <span className="text-[#64748B] text-[8px]">→</span>
            <div className="bg-[#141C2B] p-1 rounded-[4px] border border-[#1E293B] text-center flex-1">
              <span className="text-[7.5px] font-mono text-[#64748B] block">DB</span>
              <span className="text-[8.5px] font-mono text-[#F59E0B]">Sharded PG</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span className="text-[#38BDF8] font-semibold">Whiteboard Defense</span>
            <span className="text-[#EDEDED]">Tomorrow 7:30 PM</span>
          </div>
        </div>
      )

    case "dsa-algorithms":
      return (
        <div className={`relative w-full aspect-video rounded-[10px] overflow-hidden bg-[#07090E] border border-[#232D3F] p-3 flex flex-col justify-between select-none ${className}`}>
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-[#F59E0B] flex items-center gap-1">
              <Cpu className="w-3 h-3 text-[#F59E0B]" /> Live Algorithms
            </span>
            <span className="text-[#38BDF8]">Kahn&apos;s DAG BFS</span>
          </div>

          <div className="my-auto py-1 flex items-center justify-around">
            <span className="px-2 py-1 rounded-[4px] bg-[#0073E6]/20 border border-[#0073E6] text-[9px] font-mono text-[#38BDF8]">
              Graph Node: 0
            </span>
            <span className="text-[#64748B] text-[9px]">→</span>
            <span className="px-2 py-1 rounded-[4px] bg-[#F59E0B]/20 border border-[#F59E0B] text-[9px] font-mono text-[#F59E0B]">
              In-Degree: 0
            </span>
            <span className="text-[#64748B] text-[9px]">→</span>
            <span className="px-2 py-1 rounded-[4px] bg-[#141C2B] border border-[#232D3F] text-[9px] font-mono text-[#EDEDED]">
              Resolved
            </span>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span className="text-[#F59E0B] font-semibold">Live Problem Solving</span>
            <span className="text-[#EDEDED]">Saturday 5:00 PM</span>
          </div>
        </div>
      )

    default:
      return null
  }
}
