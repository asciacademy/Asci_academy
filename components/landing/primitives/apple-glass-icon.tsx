import React from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  LucideIcon,
  Cpu,
  Code2,
  Database,
  Layout,
  Server,
  ShieldCheck,
  Terminal,
  FolderKanban,
  BookOpen,
  FileText,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  Sparkles,
  Network,
  Briefcase,
  FolderGit2,
} from "lucide-react"

export type AppleGradientVariant =
  | "swift-orange"
  | "xcode-blue"
  | "metal-purple"
  | "testflight-cyan"
  | "music-rose"
  | "notes-amber"
  | "titanium-slate"
  | "maps-indigo"
  | "safari-teal"

export type AppleIconName =
  | "cpu"
  | "code"
  | "database"
  | "layout"
  | "server"
  | "shield"
  | "terminal"
  | "folder"
  | "book"
  | "file"
  | "briefcase"
  | "graduation"
  | "trophy"
  | "sparkles"
  | "network"

const ICON_REGISTRY: Record<string, LucideIcon | any> = {
  cpu: Cpu,
  code: Code2,
  database: Database,
  layout: Layout,
  server: Server,
  shield: ShieldCheck,
  terminal: Terminal,
  folder: FolderKanban,
  book: BookOpen,
  file: FileText,
  briefcase: BriefcaseBusiness,
  graduation: GraduationCap,
  trophy: Trophy,
  sparkles: Sparkles,
  network: Network,
}

interface AppleGlassIconProps {
  icon?: LucideIcon | any
  name?: AppleIconName | string
  variant?: AppleGradientVariant
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
}

const GRADIENT_PRESETS: Record<AppleGradientVariant, { bg: string; iconColor: string }> = {
  "swift-orange": {
    bg: "bg-gradient-to-br from-[#FF9500] via-[#0D6EFD] to-[#D94800]",
    iconColor: "text-white",
  },
  "xcode-blue": {
    bg: "bg-gradient-to-br from-[#38BDF8] via-[#0D6EFD] to-[#0A58CA]",
    iconColor: "text-white",
  },
  "metal-purple": {
    bg: "bg-gradient-to-br from-[#C084FC] via-[#9333EA] to-[#6B21A8]",
    iconColor: "text-white",
  },
  "testflight-cyan": {
    bg: "bg-gradient-to-br from-[#67E8F9] via-[#06B6D4] to-[#0E7490]",
    iconColor: "text-white",
  },
  "music-rose": {
    bg: "bg-gradient-to-br from-[#FB7185] via-[#E11D48] to-[#9F1239]",
    iconColor: "text-white",
  },
  "notes-amber": {
    bg: "bg-gradient-to-br from-[#FDE047] via-[#EAB308] to-[#CA8A04]",
    iconColor: "text-white",
  },
  "titanium-slate": {
    bg: "bg-gradient-to-br from-[#64748B] via-[#334155] to-[#1E293B]",
    iconColor: "text-white",
  },
  "maps-indigo": {
    bg: "bg-gradient-to-br from-[#818CF8] via-[#4F46E5] to-[#3730A3]",
    iconColor: "text-white",
  },
  "safari-teal": {
    bg: "bg-gradient-to-br from-[#2DD4BF] via-[#0D9488] to-[#115E59]",
    iconColor: "text-white",
  },
}

const SIZE_CONFIGS = {
  sm: {
    container: "w-9 h-9 rounded-[10px]",
    iconSize: "w-4 h-4",
  },
  md: {
    container: "w-12 h-12 rounded-[14px]",
    iconSize: "w-6 h-6",
  },
  lg: {
    container: "w-14 h-14 rounded-[16px]",
    iconSize: "w-7 h-7",
  },
  xl: {
    container: "w-16 h-16 rounded-[18px]",
    iconSize: "w-8 h-8",
  },
}

/**
 * AppleGlassIcon
 * 
 * An Apple-grade frosted glass icon badge with:
 * - Pure continuous squircle curvature
 * - Inset specular top-edge highlight and outer border
 * - Frosted glass reflection overlay
 * - Tactile spring-physics hover bounce
 * - ZERO neon AI glow
 */
export function AppleGlassIcon({
  icon: Icon,
  name,
  variant = "swift-orange",
  size = "md",
  className = "",
}: AppleGlassIconProps) {
  const prefersReduced = useReducedMotion()
  const { bg, iconColor } = GRADIENT_PRESETS[variant] || GRADIENT_PRESETS["swift-orange"]
  const config = SIZE_CONFIGS[size]
  const ResolvedIcon = Icon || (name ? ICON_REGISTRY[name] : null) || BookOpen

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { scale: 1.08, rotate: -2, y: -2 }}
      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", stiffness: 420, damping: 18 }}
      className={`relative inline-flex items-center justify-center select-none shadow-[0_8px_20px_-4px_rgba(0,0,0,0.14)] ${config.container} ${bg} ${className}`}
      style={{
        boxShadow:
          "0 10px 22px -6px rgba(0,0,0,0.18), inset 0 1.5px 1px 0 rgba(255,255,255,0.7), inset 0 -1.5px 2px 0 rgba(0,0,0,0.18)",
      }}
    >
      {/* Specular glossy highlight top-half sheen */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[22.5%] opacity-60 bg-gradient-to-b from-white/50 via-white/10 to-transparent"
        aria-hidden="true"
      />

      {/* Frosted glass border rim */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/30"
        aria-hidden="true"
      />

      {/* Center Icon */}
      <ResolvedIcon
        className={`relative z-10 ${config.iconSize} ${iconColor} drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]`}
        strokeWidth={2.2}
      />
    </motion.div>
  )
}
