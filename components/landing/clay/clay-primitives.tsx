"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

export function SparkleIcon({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block shrink-0 ${className}`}
      style={{
        clipPath:
          "polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%)",
      }}
      aria-hidden="true"
    />
  )
}

export function ClayPillBadge({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border border-[#715E8D]/20 bg-[#8B7A9F]/20 text-[#715E8D] ${className}`}
    >
      {children}
    </span>
  )
}

export interface ClayButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "amber" | "purple" | "outline" | "white"
  size?: "sm" | "md" | "lg"
  href?: string
  withArrow?: boolean
  children: React.ReactNode
}

export function ClayButton({
  variant = "amber",
  size = "md",
  href,
  withArrow = true,
  children,
  className = "",
  ...props
}: ClayButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-bold tracking-tight rounded-full transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 select-none cursor-pointer group"

  const sizeStyles =
    size === "sm"
      ? "text-xs px-3.5 py-1.5 gap-1.5"
      : size === "lg"
      ? "text-sm sm:text-base px-6 py-3 gap-2.5"
      : "text-xs sm:text-sm pl-4 pr-1.5 py-1.5 gap-2"

  const variantStyles =
    variant === "amber"
      ? "bg-[#FFAE34] hover:bg-[#F59E0B] text-gray-950 shadow-[0_4px_14px_rgba(255,174,52,0.4)]"
      : variant === "purple"
      ? "bg-[#715E8D] hover:bg-[#5C4A75] text-white shadow-[0_4px_14px_rgba(113,94,141,0.35)]"
      : variant === "white"
      ? "bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 shadow-sm"
      : "bg-gray-50 hover:bg-[#FFAE34]/10 text-gray-800 border border-gray-200/90 hover:border-[#FFAE34] shadow-sm"

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <span
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 ${
            variant === "amber"
              ? "bg-white/40 text-gray-950"
              : variant === "purple"
              ? "bg-white/20 text-white"
              : "bg-gray-200/70 text-gray-700"
          }`}
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      )}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}>
        {content}
      </Link>
    )
  }

  return (
    <button className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`} {...props}>
      {content}
    </button>
  )
}
