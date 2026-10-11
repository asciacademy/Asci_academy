"use client"

import React from "react"

/**
 * HandDrawnArrow — Vector hand-drawn arrow with custom curvature
 */
export function HandDrawnArrow({
  className = "",
  direction = "right-down",
  color = "#F97316",
}: {
  className?: string
  direction?: "right-down" | "up-right" | "curve-left" | "loop"
  color?: string
}) {
  if (direction === "up-right") {
    return (
      <svg
        className={`inline-block overflow-visible ${className}`}
        viewBox="0 0 70 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M8 42C18 36 34 26 48 14M48 14L32 12M48 14L45 29"
          stroke={color}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (direction === "loop") {
    return (
      <svg
        className={`inline-block overflow-visible ${className}`}
        viewBox="0 0 100 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M10 40C30 55 65 50 60 30C55 12 25 15 35 35C45 50 85 35 90 25M90 25L78 22M90 25L84 37"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (direction === "curve-left") {
    return (
      <svg
        className={`inline-block overflow-visible ${className}`}
        viewBox="0 0 60 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M52 8C40 18 25 28 12 40M12 40L28 42M12 40L15 25"
          stroke={color}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  // Default: right-down
  return (
    <svg
      className={`inline-block overflow-visible ${className}`}
      viewBox="0 0 80 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 10C24 12 46 20 62 38M62 38L48 40M62 38L58 24"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * SquiggleUnderline — Hand-drawn wavy scribble underline
 */
export function SquiggleUnderline({
  className = "",
  color = "#F97316",
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      className={`block w-full overflow-visible ${className}`}
      viewBox="0 0 160 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 12C20 4 35 15 52 8C70 2 86 14 104 7C122 1 138 13 158 6"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * HandDrawnCircle — Expressive organic circle loop around highlights
 */
export function HandDrawnCircle({
  children,
  className = "",
  color = "#7C3AED",
}: {
  children: React.ReactNode
  className?: string
  color?: string
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <svg
        className="absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)] pointer-events-none overflow-visible"
        viewBox="0 0 120 45"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M10 22C8 9 32 3 65 4C98 5 116 14 114 26C112 38 88 43 55 42C22 41 4 34 6 22C7 16 18 8 36 6"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

/**
 * SparkStar — 4-point editorial star
 */
export function SparkStar({
  className = "w-4 h-4",
  color = "#FACC15",
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      className={`inline-block ${className}`}
      viewBox="0 0 24 24"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" />
    </svg>
  )
}

/**
 * Starburst — 8-point doodle burst
 */
export function Starburst({
  className = "w-6 h-6",
  color = "#F97316",
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      className={`inline-block ${className}`}
      viewBox="0 0 32 32"
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line x1="16" y1="2" x2="16" y2="30" />
      <line x1="2" y1="16" x2="30" y2="16" />
      <line x1="6" y1="6" x2="26" y2="26" />
      <line x1="6" y1="26" x2="26" y2="6" />
    </svg>
  )
}

/**
 * OrganicBlob — Playful colored shape background
 */
export function OrganicBlob({
  className = "",
  variant = "blue",
}: {
  className?: string
  variant?: "blue" | "orange" | "purple" | "yellow"
}) {
  const colors = {
    blue: "fill-[#1C49C2]/10 dark:fill-[#1C49C2]/20",
    orange: "fill-[#F97316]/15 dark:fill-[#F97316]/25",
    purple: "fill-[#7C3AED]/12 dark:fill-[#7C3AED]/22",
    yellow: "fill-[#FACC15]/20 dark:fill-[#FACC15]/25",
  }[variant]

  return (
    <svg
      className={`absolute pointer-events-none ${className}`}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        className={colors}
        d="M48.2,-64.8C62.1,-55.8,72.9,-41.4,77.8,-25.1C82.7,-8.7,81.6,9.6,74.5,25.6C67.4,41.5,54.3,55.1,38.9,64.2C23.6,73.4,6,78.2,-10.8,76.6C-27.6,75,-43.5,67.1,-56.3,55.4C-69.1,43.6,-78.7,28.1,-81.4,11.2C-84.1,-5.7,-79.8,-24,-69.8,-37.8C-59.8,-51.7,-44,-61.2,-28.9,-69.1C-13.7,-77.1,0.9,-83.5,15.6,-82.1C30.3,-80.7,45,-71.4,48.2,-64.8Z"
        transform="translate(100 100)"
      />
    </svg>
  )
}

/**
 * EditorialStamp — Brutalist technical badge
 */
export function EditorialStamp({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-mono font-bold tracking-wider uppercase border border-gray-900/20 dark:border-white/20 bg-white dark:bg-[#161C26] text-gray-900 dark:text-gray-100 ${className}`}
    >
      {children}
    </span>
  )
}

/**
 * SparkleIcon — 8-point geometric star sparkle matching creative reference
 */
export function SparkleIcon({
  className = "w-4 h-4",
  color = "currentColor",
}: {
  className?: string
  color?: string
}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
    </svg>
  )
}

/**
 * HandDrawnSwoop — Expressive loop curve connecting editorial text
 */
export function HandDrawnSwoop({
  className = "",
  color = "#1C49C2",
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      className={`overflow-visible ${className}`}
      viewBox="0 0 100 45"
      fill="none"
      stroke={color}
      strokeWidth="3.2"
      aria-hidden="true"
    >
      <path
        d="M10,35 C50,45 90,30 75,15 C60,2 15,10 40,25 C65,40 95,20 95,20"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
