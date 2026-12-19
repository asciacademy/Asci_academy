"use client"

import React from "react"
import {
  Code2,
  Smartphone,
  Brain,
  Cpu,
  Boxes,
  Briefcase,
  Terminal,
  Layers,
  Database,
  Globe,
  Sparkles,
} from "lucide-react"

export type CourseThumbnailId =
  | "web-dev"
  | "app-dev"
  | "ai-ml"
  | "software-eng"
  | "digital-products"
  | "career"
  | "python"
  | "system-design"

interface CourseThumbnailProps {
  id: CourseThumbnailId
  className?: string
}

/**
 * 16:9 High-Fidelity Course Visual Thumbnails
 * Clean, vector-crisp UI representations with strong visual identity and ASCI branding.
 * Palette: Obsidian (#0B0E14), Pearl (#FFFFFF), Action Sapphire Blue (#0D6EFD), Soft Gold (#F59E0B). Zero Green.
 */
export function CourseThumbnail({ id, className = "" }: CourseThumbnailProps) {
  switch (id) {
    case "web-dev":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#0B0E14] border border-[#232D3F] p-3 flex flex-col justify-between select-none group-hover:border-[#0D6EFD]/50 transition-colors ${className}`}>
          {/* Subtle gradient glow */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#0D6EFD]/15 rounded-full blur-2xl pointer-events-none" />
          
          {/* Browser Window Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono text-[#94A3B8]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#EF4444]/80" />
              <span className="w-2 h-2 rounded-full bg-[#F59E0B]/80" />
              <span className="w-2 h-2 rounded-full bg-[#0D6EFD]/80" />
              <span className="ml-1 text-[#64748B]">app.asci.dev</span>
            </div>
            <span className="text-[#38BDF8] flex items-center gap-1 font-semibold">
              <Code2 className="w-3 h-3" /> Next.js 15
            </span>
          </div>

          {/* Browser Body / Code & Component Preview */}
          <div className="grid grid-cols-12 gap-2 my-auto py-1 items-center">
            {/* Left: Code Snippet */}
            <div className="col-span-7 bg-[#07090E] rounded-[6px] p-2 border border-[#1E293B] font-mono text-[9.5px] leading-relaxed text-[#EDEDED]">
              <div className="text-[#64748B]">{"//"} Modern React Server Action</div>
              <div><span className="text-[#F59E0B]">export async function</span> <span className="text-[#38BDF8]">createStream</span>() &#123;</div>
              <div className="pl-2 text-[#94A3B8]">&apos;use server&apos;</div>
              <div className="pl-2"><span className="text-[#F59E0B]">return</span> stream.toResponse()</div>
              <div>&#125;</div>
            </div>

            {/* Right: Live Render Preview */}
            <div className="col-span-5 bg-[#141C2B] rounded-[6px] p-2 border border-[#1E293B] space-y-1.5">
              <div className="h-2 w-12 bg-[#0D6EFD] rounded-full" />
              <div className="h-1.5 w-full bg-[#1E293B] rounded-full" />
              <div className="h-1.5 w-4/5 bg-[#1E293B] rounded-full" />
              <div className="pt-1 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#0D6EFD] animate-pulse" />
                <span className="text-[8.5px] font-mono text-[#38BDF8]">Interactive UI</span>
              </div>
            </div>
          </div>

          {/* Thumbnail Footer */}
          <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>HTML · CSS · TS · React</span>
            <span className="text-[#EDEDED] font-medium">Web Dev Path</span>
          </div>
        </div>
      )

    case "app-dev":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#0B0E14] border border-[#232D3F] p-3 flex flex-col justify-between select-none group-hover:border-[#0D6EFD]/50 transition-colors ${className}`}>
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-[#38BDF8]/10 rounded-full blur-2xl pointer-events-none" />

          {/* Mobile App Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono text-[#94A3B8]">
            <span className="text-[#38BDF8] flex items-center gap-1 font-semibold">
              <Smartphone className="w-3 h-3" /> React Native &amp; Expo
            </span>
            <span className="text-[#F59E0B] font-mono">iOS &amp; Android</span>
          </div>

          {/* Dual Phone View */}
          <div className="flex items-center justify-center gap-3 my-auto py-1">
            <div className="w-24 bg-[#141C2B] rounded-[10px] p-2 border border-[#232D3F] shadow-sm space-y-1.5">
              <div className="w-6 h-1 bg-[#232D3F] rounded-full mx-auto" />
              <div className="h-2 w-8 bg-[#0D6EFD] rounded-full" />
              <div className="h-4 bg-[#07090E] rounded-[4px] border border-[#1E293B] flex items-center justify-center">
                <span className="text-[7.5px] font-mono text-[#EDEDED]">60 FPS Gestures</span>
              </div>
              <div className="h-1.5 w-full bg-[#1E293B] rounded-full" />
            </div>

            <div className="space-y-1 text-left">
              <span className="inline-block text-[9px] font-mono text-[#38BDF8] bg-[#0D6EFD]/10 px-1.5 py-0.5 rounded-[4px]">
                Offline-First SQLite
              </span>
              <div className="text-[10px] font-mono text-[#EDEDED] font-semibold">Native Animations</div>
              <div className="text-[8.5px] text-[#64748B] font-mono">Reanimated 3 &amp; Expo Router</div>
            </div>
          </div>

          {/* Thumbnail Footer */}
          <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>Cross-Platform Mobile</span>
            <span className="text-[#EDEDED] font-medium">App Dev Path</span>
          </div>
        </div>
      )

    case "ai-ml":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#0B0E14] border border-[#232D3F] p-3 flex flex-col justify-between select-none group-hover:border-[#F59E0B]/50 transition-colors ${className}`}>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#F59E0B]/15 rounded-full blur-2xl pointer-events-none" />

          {/* AI Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono text-[#94A3B8]">
            <span className="text-[#F59E0B] flex items-center gap-1 font-semibold">
              <Brain className="w-3 h-3" /> Autonomous AI &amp; LLMs
            </span>
            <span className="text-[#0D6EFD]">LangGraph &amp; MCP</span>
          </div>

          {/* Agent Workflow Graph Diagram */}
          <div className="my-auto py-1 flex items-center justify-center gap-2">
            <div className="px-2 py-1.5 rounded-[6px] bg-[#141C2B] border border-[#0D6EFD]/40 text-center">
              <span className="text-[8px] font-mono uppercase text-[#38BDF8] block">State Node</span>
              <span className="text-[9.5px] font-mono font-bold text-[#EDEDED]">Planner</span>
            </div>
            <div className="text-[#F59E0B] text-[10px] font-mono">→</div>
            <div className="px-2 py-1.5 rounded-[6px] bg-[#141C2B] border border-[#F59E0B]/40 text-center">
              <span className="text-[8px] font-mono uppercase text-[#F59E0B] block">Tool Call</span>
              <span className="text-[9.5px] font-mono font-bold text-[#EDEDED]">Executor</span>
            </div>
            <div className="text-[#0D6EFD] text-[10px] font-mono">→</div>
            <div className="px-2 py-1.5 rounded-[6px] bg-[#141C2B] border border-[#38BDF8]/40 text-center">
              <span className="text-[8px] font-mono uppercase text-[#38BDF8] block">Feedback</span>
              <span className="text-[9.5px] font-mono font-bold text-[#EDEDED]">Verifier</span>
            </div>
          </div>

          {/* Thumbnail Footer */}
          <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>Python · Vector DBs · Agents</span>
            <span className="text-[#EDEDED] font-medium">AI &amp; ML Path</span>
          </div>
        </div>
      )

    case "software-eng":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#0B0E14] border border-[#232D3F] p-3 flex flex-col justify-between select-none group-hover:border-[#0D6EFD]/50 transition-colors ${className}`}>
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-[#0D6EFD]/15 rounded-full blur-2xl pointer-events-none" />

          {/* SWE Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono text-[#94A3B8]">
            <span className="text-[#38BDF8] flex items-center gap-1 font-semibold">
              <Cpu className="w-3 h-3" /> DSA &amp; Distributed Systems
            </span>
            <span className="text-[#94A3B8] font-mono">O(V + E)</span>
          </div>

          {/* DAG / Architecture Diagram */}
          <div className="grid grid-cols-12 gap-2 my-auto py-1 items-center">
            <div className="col-span-6 bg-[#07090E] rounded-[6px] p-2 border border-[#1E293B] space-y-1">
              <span className="text-[8px] font-mono text-[#F59E0B] uppercase">Topological Sort</span>
              <div className="flex items-center justify-around py-0.5">
                <span className="w-4 h-4 rounded-full bg-[#0D6EFD] text-[8px] font-mono flex items-center justify-center text-white font-bold">A</span>
                <span className="text-[8px] text-[#64748B]">→</span>
                <span className="w-4 h-4 rounded-full bg-[#141C2B] border border-[#0D6EFD] text-[8px] font-mono flex items-center justify-center text-[#38BDF8] font-bold">B</span>
                <span className="text-[8px] text-[#64748B]">→</span>
                <span className="w-4 h-4 rounded-full bg-[#F59E0B] text-[8px] font-mono flex items-center justify-center text-[#0B0E14] font-bold">C</span>
              </div>
            </div>

            <div className="col-span-6 bg-[#141C2B] rounded-[6px] p-2 border border-[#1E293B] space-y-1">
              <span className="text-[8px] font-mono text-[#38BDF8] uppercase">Sharded Cache</span>
              <div className="text-[9px] font-mono text-[#EDEDED] font-semibold">Consistent Hash Ring</div>
              <div className="text-[8px] font-mono text-[#64748B]">Zero-Downtime Migration</div>
            </div>
          </div>

          {/* Thumbnail Footer */}
          <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>Data Structures · Sharding · Scale</span>
            <span className="text-[#EDEDED] font-medium">Software Eng Path</span>
          </div>
        </div>
      )

    case "digital-products":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#0B0E14] border border-[#232D3F] p-3 flex flex-col justify-between select-none group-hover:border-[#0D6EFD]/50 transition-colors ${className}`}>
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#0D6EFD]/10 rounded-full blur-2xl pointer-events-none" />

          {/* Product Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono text-[#94A3B8]">
            <span className="text-[#38BDF8] flex items-center gap-1 font-semibold">
              <Boxes className="w-3 h-3" /> Full-Stack Digital Products
            </span>
            <span className="text-[#F59E0B]">Design to Deploy</span>
          </div>

          {/* Product Dashboard Visual */}
          <div className="my-auto py-1 space-y-1.5">
            <div className="grid grid-cols-3 gap-1.5">
              <div className="bg-[#141C2B] p-1.5 rounded-[6px] border border-[#1E293B]">
                <div className="text-[7.5px] font-mono text-[#64748B]">Monthly Active</div>
                <div className="text-[11px] font-mono font-bold text-[#EDEDED]">128.4k</div>
              </div>
              <div className="bg-[#141C2B] p-1.5 rounded-[6px] border border-[#1E293B]">
                <div className="text-[7.5px] font-mono text-[#64748B]">Latency p99</div>
                <div className="text-[11px] font-mono font-bold text-[#38BDF8]">14ms</div>
              </div>
              <div className="bg-[#141C2B] p-1.5 rounded-[6px] border border-[#1E293B]">
                <div className="text-[7.5px] font-mono text-[#64748B]">Stripe ARR</div>
                <div className="text-[11px] font-mono font-bold text-[#F59E0B]">$42.8k</div>
              </div>
            </div>
          </div>

          {/* Thumbnail Footer */}
          <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>System Architecture · Stripe · Next.js</span>
            <span className="text-[#EDEDED] font-medium">Digital Products Path</span>
          </div>
        </div>
      )

    case "career":
      return (
        <div className={`relative w-full aspect-video rounded-[12px] overflow-hidden bg-[#0B0E14] border border-[#232D3F] p-3 flex flex-col justify-between select-none group-hover:border-[#0D6EFD]/50 transition-colors ${className}`}>
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-[#F59E0B]/10 rounded-full blur-2xl pointer-events-none" />

          {/* Career Header */}
          <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-[10px] font-mono text-[#94A3B8]">
            <span className="text-[#F59E0B] flex items-center gap-1 font-semibold">
              <Briefcase className="w-3 h-3" /> Career &amp; Interview Defense
            </span>
            <span className="text-[#38BDF8] font-mono">ATS 94%</span>
          </div>

          {/* Resume & Interview Card */}
          <div className="my-auto py-1 grid grid-cols-12 gap-2 items-center">
            <div className="col-span-7 bg-[#07090E] p-2 rounded-[6px] border border-[#1E293B] space-y-1">
              <div className="text-[8px] font-mono text-[#64748B]">Verified Candidate Profile</div>
              <div className="text-[9.5px] font-mono font-bold text-[#EDEDED]">Alex Chen • Staff Track</div>
              <div className="flex gap-1">
                <span className="text-[7.5px] font-mono text-[#38BDF8] bg-[#0D6EFD]/10 px-1 py-0.5 rounded-[3px]">Go</span>
                <span className="text-[7.5px] font-mono text-[#F59E0B] bg-[#F59E0B]/10 px-1 py-0.5 rounded-[3px]">Next.js</span>
                <span className="text-[7.5px] font-mono text-[#94A3B8] bg-[#1E293B] px-1 py-0.5 rounded-[3px]">Docker</span>
              </div>
            </div>

            <div className="col-span-5 bg-[#141C2B] p-2 rounded-[6px] border border-[#1E293B] space-y-1 text-center">
              <div className="text-[8px] font-mono text-[#64748B]">Interview Ready</div>
              <div className="text-[12px] font-mono font-bold text-[#F59E0B]">Level 2</div>
              <div className="text-[7.5px] font-mono text-[#38BDF8]">4 Capstones Verified</div>
            </div>
          </div>

          {/* Thumbnail Footer */}
          <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B] pt-1 border-t border-[#1E293B]">
            <span>Portfolio · Resume · Whiteboard</span>
            <span className="text-[#EDEDED] font-medium">Career Prep Path</span>
          </div>
        </div>
      )

    default:
      return null
  }
}
