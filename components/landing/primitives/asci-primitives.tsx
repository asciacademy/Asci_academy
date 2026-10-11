"use client"

import React from "react"
import { cn } from "@/lib/utils"

export interface AsciBadgeProps {
  children: React.ReactNode
  variant?: "blue" | "neutral" | "dark" | "success" | "warning" | "orange"
  size?: "sm" | "md"
  dot?: boolean
  className?: string
}

export function AsciBadge({
  children,
  variant = "blue",
  size = "md",
  dot = false,
  className = "",
}: AsciBadgeProps) {
  const variantStyles = {
    blue: "bg-[#F1F6FF] text-[#146EF5] border-[#DBEAFE]",
    orange: "bg-[#FFF2EB] text-[#F05A00] border-[#FED7AA]",
    neutral: "bg-[#F8FAFC] text-[#64748B] border-[#E5E7EB]",
    dark: "bg-[#111827] text-white border-[#1F2937]",
    success: "bg-[#F1F6FF] text-[#146EF5] border-[#DBEAFE]",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
  }

  const dotColors = {
    blue: "bg-[#146EF5]",
    orange: "bg-[#F05A00]",
    neutral: "bg-[#64748B]",
    dark: "bg-[#146EF5]",
    success: "bg-[#146EF5]",
    warning: "bg-amber-500",
  }

  const sizeStyles = {
    sm: "text-[11px] px-2.5 py-0.5",
    md: "text-xs px-3 py-1",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono font-medium rounded-full border transition-colors select-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && (
        <span
          className={cn("w-1.5 h-1.5 rounded-full shrink-0", dotColors[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}

export interface AsciPillProps {
  label: string
  active?: boolean
  onClick?: () => void
  icon?: React.ReactNode
  className?: string
}

export function AsciPill({
  label,
  active = false,
  onClick,
  icon,
  className = "",
}: AsciPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-150 cursor-pointer select-none",
        active
          ? "bg-[#146EF5] text-white shadow-xs border border-[#146EF5]"
          : "bg-white text-[#64748B] hover:text-[#111827] border border-[#E5E7EB] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]",
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{label}</span>
    </button>
  )
}

export interface CodeTokenProps {
  motif: "{ }" | "</>" | "AI" | "●—●—●" | "↗" | "□" | "✓" | "→" | string
  label?: string
  className?: string
}

export function CodeToken({ motif, label, className = "" }: CodeTokenProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#F1F6FF] text-[#146EF5] font-mono text-xs border border-[#DBEAFE]/80 shadow-2xs select-none",
        className
      )}
    >
      <span className="font-semibold">{motif}</span>
      {label && <span className="text-[#64748B] font-sans font-normal text-[11px]">{label}</span>}
    </div>
  )
}

export interface IconTileProps {
  icon: React.ReactNode
  tone?: "blue" | "purple" | "cyan" | "green" | "yellow" | "orange" | "neutral"
  size?: "sm" | "md" | "lg"
  className?: string
}

export function IconTile({
  icon,
  tone = "blue",
  size = "md",
  className = "",
}: IconTileProps) {
  const toneStyles = {
    blue: "bg-[#F1F6FF] text-[#146EF5] border-[#DBEAFE]",
    purple: "bg-purple-50 text-purple-600 border-purple-200",
    cyan: "bg-cyan-50 text-cyan-600 border-cyan-200",
    green: "bg-[#F1F6FF] text-[#146EF5] border-[#DBEAFE]",
    yellow: "bg-amber-50 text-amber-600 border-amber-200",
    orange: "bg-orange-50 text-orange-600 border-orange-200",
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
  }

  const sizeStyles = {
    sm: "w-8 h-8 rounded-lg p-1.5",
    md: "w-10 h-10 rounded-xl p-2",
    lg: "w-12 h-12 rounded-2xl p-2.5",
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center border shrink-0 transition-transform duration-200",
        toneStyles[tone],
        sizeStyles[size],
        className
      )}
    >
      {icon}
    </div>
  )
}

export interface SoftCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  hoverable?: boolean
  className?: string
}

export function SoftCard({
  children,
  hoverable = true,
  className = "",
  ...props
}: SoftCardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-xs transition-all duration-200",
        hoverable && "hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
