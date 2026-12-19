"use client"

import React, { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

/**
 * ============================================================================
 * ASCI ACADEMY — TACTILE NUNITO MOTION PRIMITIVES & INTERACTIVE WIDGETS
 * ============================================================================
 * Authentic visual parity with Nunito interactive SaaS hero reference:
 * - 4-Point Sparkle Stars (Pastel palette: Mint, Sky Blue, Gold, Purple)
 * - Nunito Gradient Pill Slider (Neumorphic knob + Blue Arc + 3D Emoji)
 * - Overlapping Gradient Command ⌘ Orb
 * - Wireframe Capsule Track Toggle
 * - Yellow Node Badge with Sliding Handle
 * - Collaborative Student Live Cursor Tag with natural drift
 * - Orthogonal Dashed Connector Paths with traveling energy photon nodes
 * STRICT COMPLIANCE: Zero green color tokens.
 */

/**
 * 4-Point Sparkle Star (Geometric SaaS Star from Nunito reference)
 */
export function SparkleStar({
  color = "#0D6EFD",
  size = 20,
  className = "",
  duration = 4,
  delay = 0,
}: {
  color?: string
  size?: number
  className?: string
  duration?: number
  delay?: number
}) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block select-none pointer-events-none ${className}`}
      initial={false}
      animate={
        prefersReduced
          ? {}
          : {
              scale: [1, 1.18, 1],
              rotate: [0, 14, -14, 0],
              opacity: [0.85, 1, 0.85],
              y: [-3, 3, -3],
            }
      }
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <path
        d="M12 0C12 6.62742 17.3726 12 24 12C17.3726 12 12 17.3726 12 24C12 17.3726 6.62742 12 0 12C6.62742 12 12 6.62742 12 0Z"
        fill={color}
      />
    </motion.svg>
  )
}

/**
 * Tactile Pill Slider Capsule (From Nunito Reference Hero)
 * Dual-state interactive gradient pill with 3D knob, blue arc dial, and 3D emoji face
 */
export function TactilePillSlider({
  leftLabel = "Learn",
  rightLabel = "Build",
  initialState = false,
  onChange,
  className = "",
}: {
  leftLabel?: string
  rightLabel?: string
  initialState?: boolean
  onChange?: (state: boolean) => void
  className?: string
}) {
  const [active, setActive] = useState(initialState)

  const toggle = () => {
    const next = !active
    setActive(next)
    onChange?.(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={active}
      aria-label="Toggle interactive learning mode"
      className={`group relative inline-flex items-center h-10 sm:h-12 w-28 sm:w-34 px-1 rounded-full bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#3B82F6] shadow-[0_6px_22px_rgba(79,70,229,0.28)] hover:shadow-[0_8px_28px_rgba(79,70,229,0.4)] transition-all duration-200 cursor-pointer align-middle select-none focus:outline-none focus:ring-2 focus:ring-[#0D6EFD]/40 ${className}`}
    >
      {/* 3D Neumorphic Sliding Knob with Inner Blue Arc */}
      <motion.div
        className="absolute top-1 bottom-1 w-8 sm:w-10 bg-white rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.24),0_1px_3px_rgba(0,0,0,0.12)] flex items-center justify-center text-[#0F172A] z-10"
        animate={{
          left: active ? "calc(100% - 2.25rem)" : "0.25rem",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6 text-[#0D6EFD]"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 6 13 A 6 6 0 1 1 18 13"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7" r="1.5" fill="currentColor" />
        </svg>
      </motion.div>

      {/* 3D Playful Emoji Face (Nunito laughing face with sweat or rocket) */}
      <div
        className={`absolute top-0 bottom-0 flex items-center text-base sm:text-xl transition-all duration-300 pointer-events-none ${
          active ? "left-3" : "right-3"
        }`}
      >
        <span className="transform group-hover:scale-110 transition-transform">
          {active ? "🚀" : "😅"}
        </span>
      </div>
    </button>
  )
}

/**
 * Yellow Node Badge with Sliding Handle (From Nunito Reference Hero Line 2)
 */
export function YellowNodeHandle({
  className = "",
  onClick,
}: {
  className?: string
  onClick?: () => void
}) {
  const [slid, setSlid] = useState(false)

  const handleClick = () => {
    setSlid(!slid)
    onClick?.()
  }

  return (
    <div
      onClick={handleClick}
      className={`relative inline-flex items-center align-middle cursor-pointer select-none group ${className}`}
      title="Click to toggle node"
    >
      {/* Yellow-Amber Circle */}
      <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FBBF24] shadow-xs flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
        <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#0D6EFD] ring-2 ring-white shadow-2xs" />
        {/* Radar ping ring */}
        <span className="absolute -inset-1 rounded-full bg-[#FBBF24]/40 animate-ping opacity-60 pointer-events-none" />
      </div>

      {/* Frosted White Pill Handle extending into text */}
      <motion.div
        animate={{ x: slid ? 6 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="-ml-2 h-6 sm:h-7 px-2.5 rounded-full bg-white/95 dark:bg-[#1E293B]/95 backdrop-blur-xs border border-[#E2E8F0] dark:border-[#334155] shadow-sm flex items-center justify-center"
      >
        <span className="w-3 sm:w-4 h-0.5 rounded-full bg-[#8C95A6]" />
      </motion.div>
    </div>
  )
}

/**
 * Wireframe Capsule Track Toggle (From Nunito Reference Hero Line 2)
 * Pill wireframe with sliding node along center track
 */
export function WireframeCapsuleToggle({
  active = false,
  onToggle,
  className = "",
}: {
  active?: boolean
  onToggle?: () => void
  className?: string
}) {
  const [internalActive, setInternalActive] = useState(active)

  const handleToggle = () => {
    const next = !internalActive
    setInternalActive(next)
    onToggle?.()
  }

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className={`relative inline-flex items-center w-14 sm:w-18 h-7 sm:h-9 px-2 rounded-full border-2 border-[#0F172A] dark:border-white bg-white dark:bg-[#111722] shadow-xs cursor-pointer select-none align-middle group ${className}`}
      aria-label="Toggle wireframe simulation node"
    >
      {/* Center horizontal track line */}
      <span className="absolute inset-x-2.5 h-0.5 bg-[#D4D4D0] dark:bg-[#334155]" />

      {/* Sliding Colored Node */}
      <motion.span
        animate={{
          x: internalActive ? (typeof window !== "undefined" && window.innerWidth < 640 ? 22 : 28) : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className="relative z-10 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#0D6EFD] shadow-xs ring-2 ring-white dark:ring-[#111722]"
      />
    </motion.button>
  )
}

/**
 * Tactile Command Dial (Supports both Standard 3D dial and Overlapping Nunito Orbs)
 */
export function TactileCommandDial({
  label = "⌘",
  onClick,
  active = false,
  variant = "overlapping-orb",
  className = "",
}: {
  label?: string
  onClick?: () => void
  active?: boolean
  variant?: "standard" | "overlapping-orb"
  className?: string
}) {
  const [spin, setSpin] = useState(0)

  const handleClick = () => {
    setSpin((prev) => prev + 360)
    onClick?.()
  }

  if (variant === "overlapping-orb") {
    return (
      <motion.button
        type="button"
        onClick={handleClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className={`relative inline-flex items-center justify-center align-middle cursor-pointer select-none group focus:outline-none ${className}`}
        aria-label="Command palette shortcut"
      >
        {/* Dual Overlapping Gradient Circles (Nunito reference Line 3) */}
        <div className="relative flex items-center -space-x-4">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-[#EC4899] to-[#8B5CF6] opacity-90 shadow-sm" />
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#0D6EFD] opacity-90 shadow-sm" />
        </div>

        {/* Floating White Pill Badge with Command Glyph */}
        <motion.div
          animate={{ rotate: spin }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="absolute inset-x-1.5 h-6 sm:h-7 rounded-full bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#334155] shadow-md flex items-center justify-center text-[#0F172A] dark:text-white font-mono font-bold text-xs sm:text-sm"
        >
          <span>{label}</span>
        </motion.div>
      </motion.button>
    )
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.94, y: 1 }}
      className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#334155] shadow-[0_4px_12px_rgba(0,0,0,0.08)] text-[#0F172A] dark:text-white font-mono font-bold text-sm hover:border-[#0D6EFD] hover:text-[#0D6EFD] transition-colors cursor-pointer align-middle select-none ${
        active ? "border-[#0D6EFD] bg-[#EFF6FF] text-[#0D6EFD]" : ""
      } ${className}`}
    >
      <span>{label}</span>
    </motion.button>
  )
}

/**
 * Collaborative Student Cursor Tag (From Nunito Reference)
 */
export function CollaborativeCursorTag({
  name = "Alex (Building)",
  avatar = "👨‍💻",
  color = "#0D6EFD",
  className = "",
}: {
  name?: string
  avatar?: string
  color?: string
  className?: string
}) {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={
        prefersReduced
          ? { opacity: 1, scale: 1 }
          : {
              opacity: 1,
              scale: 1,
              x: [0, 5, -3, 0],
              y: [0, -5, 4, 0],
            }
      }
      transition={{
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
        x: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#1E293B]/95 backdrop-blur-md border border-[#E2E8F0] dark:border-[#334155] shadow-[0_4px_14px_rgba(0,0,0,0.08)] select-none cursor-default ${className}`}
    >
      {/* Sleek Cursor Arrow */}
      <svg
        width="13"
        height="13"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="-rotate-45 shrink-0"
      >
        <path d="M0 0L12 4L6 6L4 12L0 0Z" fill={color} />
      </svg>
      {avatar && <span className="text-[10px] shrink-0">{avatar}</span>}
      <span className="text-[11px] font-mono font-semibold text-[#0F172A] dark:text-white truncate">
        {name}
      </span>
      <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD] animate-pulse shrink-0" />
    </motion.div>
  )
}

/**
 * Orthogonal Dashed Connector with 90-degree rounded turn and traveling photon
 */
export function OrthogonalDashedConnector({
  className = "",
  direction = "left-down-right",
}: {
  className?: string
  direction?: "left-down-right" | "step-up-right"
}) {
  const prefersReduced = useReducedMotion()

  if (direction === "left-down-right") {
    // Drops down from yellow node, turns 90 deg right, ends with blue arrow
    return (
      <svg
        className={`overflow-visible pointer-events-none ${className}`}
        width="110"
        height="55"
        viewBox="0 0 110 55"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 12 0 L 12 36 Q 12 48 24 48 L 96 48"
          stroke="#0F172A"
          strokeWidth="2.2"
          strokeDasharray="5 6"
          strokeLinecap="round"
          className="dark:stroke-[#94A3B8]"
        />
        {/* Terminal Arrowhead */}
        <polygon points="96,44 104,48 96,52" fill="#0D6EFD" />
        {/* Traveling Energy Photon */}
        {!prefersReduced && (
          <circle r="3.5" fill="#0D6EFD">
            <animateMotion
              dur="3.2s"
              repeatCount="indefinite"
              path="M 12 0 L 12 36 Q 12 48 24 48 L 96 48"
            />
          </circle>
        )}
      </svg>
    )
  }

  // Steps right from wireframe capsule, turns up, steps right to cursor
  return (
    <svg
      className={`overflow-visible pointer-events-none ${className}`}
      width="130"
      height="50"
      viewBox="0 0 130 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 0 35 L 25 35 Q 35 35 35 25 L 35 18 Q 35 8 45 8 L 115 8"
        stroke="#0F172A"
        strokeWidth="2.2"
        strokeDasharray="5 6"
        strokeLinecap="round"
        className="dark:stroke-[#94A3B8]"
      />
      {/* Blue Node dot */}
      <circle cx="115" cy="8" r="4" fill="#0D6EFD" />
      {/* Traveling Energy Photon */}
      {!prefersReduced && (
        <circle r="3.5" fill="#0D6EFD">
          <animateMotion
            dur="3.8s"
            repeatCount="indefinite"
            path="M 0 35 L 25 35 Q 35 35 35 25 L 35 18 Q 35 8 45 8 L 115 8"
          />
        </circle>
      )}
    </svg>
  )
}

/**
 * Animated Dashed Connector Line with Pulsing Node Dot (Legacy compatibility)
 */
export function AnimatedDashedPath({
  d = "M 10 40 Q 60 10 120 40 T 220 40",
  className = "",
}: {
  d?: string
  className?: string
}) {
  return (
    <svg
      className={`overflow-visible pointer-events-none ${className}`}
      viewBox="0 0 240 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d={d}
        stroke="#0F172A"
        strokeWidth="2"
        strokeDasharray="4 6"
        strokeLinecap="round"
        className="dark:stroke-[#94A3B8]"
      />
      <circle cx="10" cy="40" r="4" fill="#3B82F6" />
      <circle cx="220" cy="40" r="4" fill="#0D6EFD" />
    </svg>
  )
}
