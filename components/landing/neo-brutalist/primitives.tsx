"use client"

import React, { forwardRef } from "react"
import Link from "next/link"
import { ArrowUpRight, ArrowRight } from "lucide-react"

export interface SectionLabelProps {
  index: string // e.g. "01 / 07"
  label: string // e.g. "HERO" or "LEARNING TRACKS"
  className?: string
  accent?: "blue" | "orange" | "purple" | "default"
}

export function SectionLabel({
  index,
  label,
  className = "",
  accent = "default",
}: SectionLabelProps) {
  const accentColor =
    accent === "blue"
      ? "text-[#1C49C2] border-[#1C49C2]/30 bg-[#1C49C2]/5"
      : accent === "orange"
      ? "text-[#FF6B00] border-[#FF6B00]/30 bg-[#FF6B00]/5"
      : accent === "purple"
      ? "text-[#7C3AED] border-[#7C3AED]/30 bg-[#7C3AED]/5"
      : "text-[#0A0A0A] border-[#0A0A0A]/20 bg-[#F4F3EF]";

  return (
    <div
      className={`inline-flex items-center gap-2 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] font-semibold border ${accentColor} ${className}`}
    >
      <span className="opacity-60">{index}</span>
      <span className="opacity-30">•</span>
      <span>{label}</span>
    </div>
  )
}

export interface TechnicalMetaProps {
  status?: string
  tag?: string
  className?: string
}

export function TechnicalMeta({
  status = "ONLINE",
  tag = "SYS_PROD_READY",
  className = "",
}: TechnicalMetaProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 font-mono text-[11px] text-[#666666] uppercase tracking-[0.12em] ${className}`}
    >
      <span className="inline-flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
        <span>{status}</span>
      </span>
      <span className="opacity-30">/</span>
      <span>{tag}</span>
    </div>
  )
}

export interface BrutalistButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "blue" | "orange" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  href?: string
  external?: boolean
  withArrow?: boolean
  children: React.ReactNode
}

export const BrutalistButton = forwardRef<HTMLButtonElement, BrutalistButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      external,
      withArrow = true,
      children,
      className = "",
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-mono uppercase tracking-[0.08em] font-bold transition-all duration-150 select-none cursor-pointer group active:translate-x-[2px] active:translate-y-[2px]"

    const sizeStyles =
      size === "sm"
        ? "text-[12px] px-3.5 py-2 gap-2"
        : size === "lg"
        ? "text-[14px] sm:text-[15px] px-7 py-4 gap-3.5"
        : "text-[13px] px-5 py-3 gap-2.5"

    const variantStyles =
      variant === "primary"
        ? "bg-[#0A0A0A] text-white border-[1.5px] border-[#0A0A0A] hover:bg-[#1C49C2] hover:border-[#1C49C2] shadow-[3px_3px_0px_#0A0A0A] hover:shadow-[4px_4px_0px_#0A0A0A]"
        : variant === "blue"
        ? "bg-[#1C49C2] text-white border-[1.5px] border-[#1C49C2] hover:bg-[#0A0A0A] hover:border-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A] hover:shadow-[4px_4px_0px_#0A0A0A]"
        : variant === "orange"
        ? "bg-[#FF6B00] text-[#0A0A0A] border-[1.5px] border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white shadow-[3px_3px_0px_#0A0A0A] hover:shadow-[4px_4px_0px_#0A0A0A]"
        : variant === "outline"
        ? "bg-white text-[#0A0A0A] border-[1.5px] border-[#0A0A0A] hover:bg-[#F4F3EF] shadow-[3px_3px_0px_#0A0A0A] hover:shadow-[4px_4px_0px_#0A0A0A]"
        : "bg-transparent text-[#0A0A0A] hover:text-[#1C49C2] p-0"

    const content = (
      <>
        <span>{children}</span>
        {withArrow && (
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
        )}
      </>
    )

    if (href) {
      if (external) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
          >
            {content}
          </a>
        )
      }
      return (
        <Link href={href} className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}>
          {content}
        </Link>
      )
    }

    return (
      <button ref={ref} className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`} {...props}>
        {content}
      </button>
    )
  }
)

BrutalistButton.displayName = "BrutalistButton"

export function Tag({
  children,
  className = "",
  accent,
}: {
  children: React.ReactNode
  className?: string
  accent?: boolean
}) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] border ${
        accent
          ? "border-[#1C49C2]/40 bg-[#1C49C2]/5 text-[#1C49C2] font-semibold"
          : "border-[#0A0A0A]/15 bg-[#F4F3EF] text-[#0A0A0A]/80"
      } ${className}`}
    >
      {children}
    </span>
  )
}

export function CornerCross({
  position = "top-left",
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}) {
  const posClass =
    position === "top-left"
      ? "-top-2 -left-2"
      : position === "top-right"
      ? "-top-2 -right-2"
      : position === "bottom-left"
      ? "-bottom-2 -left-2"
      : "-bottom-2 -right-2"

  return (
    <div
      className={`absolute ${posClass} font-mono text-[14px] leading-none font-light text-[#0A0A0A]/40 pointer-events-none select-none z-10`}
      aria-hidden="true"
    >
      +
    </div>
  )
}

export function SectionFrame({
  children,
  className = "",
  containerClassName = "",
  showCrosses = true,
}: {
  children: React.ReactNode
  className?: string
  containerClassName?: string
  showCrosses?: boolean
}) {
  return (
    <section className={`relative w-full border-b border-[#0A0A0A]/15 bg-white ${className}`}>
      <div className={`relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 ${containerClassName}`}>
        {showCrosses && (
          <>
            <CornerCross position="top-left" />
            <CornerCross position="top-right" />
            <CornerCross position="bottom-left" />
            <CornerCross position="bottom-right" />
          </>
        )}
        {children}
      </div>
    </section>
  )
}

export function GridPattern({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(#0A0A0A_1px,transparent_1px)] [background-size:24px_24px] ${className}`}
      aria-hidden="true"
    />
  )
}
