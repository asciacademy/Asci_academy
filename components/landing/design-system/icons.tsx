"use client"

import React from "react"
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Terminal,
  FileCode2,
  Cpu,
  Layers,
  ShieldCheck,
  Award,
  Hash,
  BookOpen,
  Search,
  ExternalLink,
  Copy,
  GitBranch,
  Play,
  RotateCcw,
  Sparkles,
  Lock,
  Eye,
  Info,
  SlidersHorizontal,
  FolderGit2,
  Compass,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type IconSize = "micro" | "small" | "default" | "featured"
export type IconColor = "default" | "sapphire" | "gold" | "muted" | "current"

export interface FunctionalIconProps {
  className?: string
  size?: IconSize
  color?: IconColor
  "aria-hidden"?: boolean | "true" | "false"
}

const SIZE_MAP: Record<IconSize, number> = {
  micro: 14,
  small: 16,
  default: 20,
  featured: 24,
}

const COLOR_MAP: Record<IconColor, string> = {
  current: "text-current",
  default: "text-[#475569] dark:text-[#94A3B8]",
  sapphire: "text-action-sapphire dark:text-action-sapphire",
  gold: "text-imperial-gold dark:text-imperial-gold",
  muted: "text-[#94A3B8] dark:text-[#64748B]",
}

function createIcon(IconComponent: React.ElementType, defaultRole: string = "presentation") {
  return function WrappedIcon({
    size = "small",
    color = "current",
    className,
    "aria-hidden": ariaHidden = true,
    ...props
  }: FunctionalIconProps) {
    const pixelSize = SIZE_MAP[size]
    return (
      <IconComponent
        size={pixelSize}
        strokeWidth={1.75}
        aria-hidden={ariaHidden}
        className={cn(COLOR_MAP[color], "shrink-0 inline-block transition-colors", className)}
        {...props}
      />
    )
  }
}

/**
 * ============================================================================
 * ASCI ACADEMY UNIFIED FUNCTIONAL ICON FAMILY (LUCIDE)
 * ============================================================================
 * Strict Rules:
 * - One consistent icon family (Lucide)
 * - Small, functional icons only (14px, 16px, 20px, 24px)
 * - Zero decorative icon clouds
 * - Strictly bounded semantic colors
 */
export const Icons = {
  ArrowRight: createIcon(ArrowRight),
  ArrowUpRight: createIcon(ArrowUpRight),
  Check: createIcon(Check),
  CheckCircle: createIcon(CheckCircle2),
  ChevronDown: createIcon(ChevronDown),
  ChevronRight: createIcon(ChevronRight),
  Code: createIcon(Code2),
  Terminal: createIcon(Terminal),
  FileCode: createIcon(FileCode2),
  Cpu: createIcon(Cpu),
  Layers: createIcon(Layers),
  ShieldCheck: createIcon(ShieldCheck),
  Award: createIcon(Award),
  Hash: createIcon(Hash),
  BookOpen: createIcon(BookOpen),
  Search: createIcon(Search),
  ExternalLink: createIcon(ExternalLink),
  Copy: createIcon(Copy),
  GitBranch: createIcon(GitBranch),
  Play: createIcon(Play),
  RotateCcw: createIcon(RotateCcw),
  Sparkles: createIcon(Sparkles),
  Lock: createIcon(Lock),
  Eye: createIcon(Eye),
  Info: createIcon(Info),
  Sliders: createIcon(SlidersHorizontal),
  FolderGit: createIcon(FolderGit2),
  Compass: createIcon(Compass),
}
