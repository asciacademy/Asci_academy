"use client"

import React from "react"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY — REAL TECHNOLOGY LOGO SYSTEM (Phase 0 & 8)
 * ============================================================================
 *
 * Official & recognizable vector SVG technology logos adhering to:
 * - Rule 11: Real tech logos (Python, React, TypeScript, JavaScript, Java,
 *             Next.js, Node.js, PyTorch, TensorFlow, NumPy, Pandas, Go, C++,
 *             Docker, Kubernetes, AWS, GCP, Azure, Git, GitHub, Figma, SQL).
 * - Rule 12: Controlled 20-24px icon inside subtle neutral container / surface.
 *             Functions as metadata without overpowering course titles.
 * - Phase 8: Tooltips on hover, max 4-5 technologies, "+N" overflow badge.
 */

export interface TechIconProps {
  className?: string
  size?: number
}

// ─── OFFICIAL VECTOR ICONS ──────────────────────────────────────────────────

export function PythonIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Python"
    >
      <path
        fill="url(#py-b)"
        d="M63.5 14C39 14 40.5 24.5 40.5 24.5l.05 11h23.45v3.3H26.3S14 37.3 14 62c0 24.5 10.7 23.5 10.7 23.5h6.4V75.3s-.35-12.2 12-12.2h23.5s11.6.2 11.6-11.4V25.4S79.7 14 63.5 14zm-12.8 7.3a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2z"
      />
      <path
        fill="url(#py-y)"
        d="M64.5 114c24.5 0 23-10.5 23-10.5l-.05-11H64v-3.3h37.7S114 90.7 114 66c0-24.5-10.7-23.5-10.7-23.5h-6.4v10.2s.35 12.2-12 12.2H61.4s-11.6-.2-11.6 11.4v26.3s-1.5 11.4 14.7 11.4zm12.8-7.3a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z"
      />
      <defs>
        <linearGradient id="py-b" x1="14" y1="14" x2="79" y2="79" gradientUnits="userSpaceOnUse">
          <stop stopColor="#387EB8" />
          <stop offset="1" stopColor="#366994" />
        </linearGradient>
        <linearGradient id="py-y" x1="50" y1="50" x2="114" y2="114" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE873" />
          <stop offset="1" stopColor="#FFD43B" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function ReactIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="React"
    >
      <circle cx="64" cy="64" r="9" fill="#61DAFB" />
      <ellipse cx="64" cy="64" rx="44" ry="16" stroke="#61DAFB" strokeWidth="4.5" fill="none" />
      <ellipse cx="64" cy="64" rx="44" ry="16" stroke="#61DAFB" strokeWidth="4.5" fill="none" transform="rotate(60 64 64)" />
      <ellipse cx="64" cy="64" rx="44" ry="16" stroke="#61DAFB" strokeWidth="4.5" fill="none" transform="rotate(120 64 64)" />
    </svg>
  )
}

export function TypeScriptIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TypeScript"
    >
      <rect width="128" height="128" rx="24" fill="#3178C6" />
      <path
        fill="#FFFFFF"
        d="M74.8 62h12.5v3.4h-4.3v27h-3.9v-27h-4.3V62zm24.1 19.3c1.7 1.4 3.7 2.2 5.9 2.2 2.6 0 4.1-1.3 4.1-3.2 0-2.1-1.8-2.9-4.8-4.2-3.8-1.5-6.8-3.4-6.8-7.5 0-4.3 3.5-7.5 8.9-7.5 3.3 0 6.1 1 8.2 2.7l-2.2 3.1c-1.8-1.3-3.8-2-6-2-3 0-4.8 1.4-4.8 3.4 0 2 1.6 2.8 4.7 4.1 4.2 1.7 6.9 3.6 6.9 7.7 0 4.7-3.7 7.7-9.3 7.7-3.8 0-7.3-1.3-9.5-3.3l2.7-3.2z"
        transform="matrix(1.45 0 0 1.45 -66 -46)"
      />
    </svg>
  )
}

export function JavaScriptIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="JavaScript"
    >
      <rect width="128" height="128" rx="24" fill="#F7DF1E" />
      <path
        fill="#000000"
        d="M36 94c2.1 3.5 5 6.1 9.7 6.1 4.7 0 7.8-2.4 7.8-9.2V52h11.5v39.1c0 12.3-7.3 18.1-18.6 18.1-9.9 0-15.7-5.2-18.6-11.5L36 94zm44-1.3c2.6 4.2 6.3 7.1 12.6 7.1 5.5 0 8.9-2.6 8.9-6.6 0-4.5-3.7-6.3-9.9-8.9-8.9-3.7-14.7-7.8-14.7-17 0-8.4 6.5-14.7 16.8-14.7 7.1 0 12.3 2.6 16 8.9l-8.4 5.2c-1.8-3.1-4.2-4.7-7.6-4.7-3.7 0-5.8 2.1-5.8 4.9 0 3.7 2.4 5 7.9 7.3 10.2 4.5 16.8 8.1 16.8 18.3 0 10.5-8.4 16.2-19.6 16.2-11.3 0-17.8-5.5-20.7-12.6l7.7-3.6z"
      />
    </svg>
  )
}

export function NextJsIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Next.js"
    >
      <circle cx="64" cy="64" r="62" fill="#000000" stroke="#333333" strokeWidth="2" />
      <path
        fill="url(#next-g)"
        d="M89.5 94.5L46.8 39H38v50h7.5V50.8l38.8 50.4c1.8-1.8 3.5-3.8 5.2-6.7z"
      />
      <path fill="#FFFFFF" d="M82.5 39H90v30h-7.5z" />
      <defs>
        <linearGradient id="next-g" x1="68" y1="67" x2="89.5" y2="94.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function NodeJsIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Node.js"
    >
      <path
        fill="#339933"
        d="M64 12l48 27.7v55.4L64 122.8 16 95.1V39.7L64 12z"
      />
      <path
        fill="#FFFFFF"
        d="M64 36c-15.5 0-28 12.5-28 28s12.5 28 28 28 28-12.5 28-28-12.5-28-28-28zm0 46c-9.9 0-18-8.1-18-18s8.1-18 18-18 18 8.1 18 18-8.1 18-18 18z"
      />
    </svg>
  )
}

export function JavaIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Java"
    >
      <path
        fill="#E76F00"
        d="M50.2 12c-7 8.5-3.5 15.6 4.3 22.8 6.5 6 10.5 12.3 5.4 19.2-2.8 3.8-7.8 6.4-11.4 9.6 10.4-3.7 18.5-10.4 18.2-20.4-.4-12.8-13.8-19.7-16.5-31.2z"
      />
      <path
        fill="#EA2D2E"
        d="M41 28.5c-4.8 6.2-2 11.2 3.4 16.3 5.2 4.9 7.7 9.8 4 15.1-2.2 3.1-6.1 5.2-9 7.7 8.2-2.9 14.4-8.2 14-15.9-.4-10-10.3-15.3-12.4-23.2z"
      />
      <path
        fill="#5382A1"
        d="M22 84.5c0 0 8.5 4.8 24.5 4.8s38-4 44-12.5c0 0-4 3.5-13 5.5-12.5 2.8-38 2.2-55.5-3.8v6zm67.5-15.8c12.5-1.2 17.5-6.5 17.5-12 0-9.8-14.8-12.5-22-12.8v5.5c4.5.3 15 2 15 7.3 0 4.5-8.5 6.8-17 6.5l6.5 5.5z"
      />
      <path
        fill="#5382A1"
        d="M28 66c0 0 10.5 4.5 31.5 4.5s38-4.5 38-4.5-7.5 4-22 5.5C59 73 38 72 28 66zm-5 29c14 3.8 36.5 5 57 2 17-2.5 25-7 25-7s-6.5 5-21.5 7.5c-20 3.3-43.5 2-60.5-2.5z"
      />
      <path
        fill="#5382A1"
        d="M19 111c21.5 5.5 54 5.5 78 0 14-3.2 20-7.5 20-7.5s-7.5 5-21 7.5c-24 4.5-54 4.5-77 0z"
      />
    </svg>
  )
}

export function PyTorchIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PyTorch"
    >
      <path
        fill="#EE4C2C"
        d="M64 16a48 48 0 1 0 48 48 48 48 0 0 0-48-48zm0 82a34 34 0 1 1 34-34 34 34 0 0 1-34 34z"
      />
      <path
        fill="#EE4C2C"
        d="M84 44l-6.8-6.8a2 2 0 0 0-2.8 0L64 47.6l-10.4-10.4a2 2 0 0 0-2.8 0L44 44a2 2 0 0 0 0 2.8l10.4 10.4-10.4 10.4a2 2 0 0 0 0 2.8l6.8 6.8a2 2 0 0 0 2.8 0L64 66.8l10.4 10.4a2 2 0 0 0 2.8 0l6.8-6.8a2 2 0 0 0 0-2.8L73.6 57.2 84 46.8a2 2 0 0 0 0-2.8z"
      />
      <circle cx="88" cy="40" r="5" fill="#EE4C2C" />
    </svg>
  )
}

export function TensorFlowIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TensorFlow"
    >
      <path fill="#FF6F00" d="M64 12l44 25.4v50.8L64 113.6 20 88.2V37.4L64 12z" />
      <path fill="#FFA000" d="M64 12l44 25.4v50.8L64 64V12z" />
      <path fill="#FFB300" d="M64 64v49.6l-44-25.4V37.4L64 64z" />
      <path
        fill="#FFFFFF"
        d="M48 44h32v10H68v36H60V54H48V44z"
      />
    </svg>
  )
}

export function NumPyIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NumPy"
    >
      <rect width="128" height="128" rx="24" fill="#013243" />
      <path
        fill="#4DABF7"
        d="M32 36l32-18.5 32 18.5v37L64 91.5 32 73V36z"
      />
      <path
        fill="#1971C2"
        d="M64 17.5v74l32-18.5v-37L64 17.5z"
      />
      <path
        fill="#FFFFFF"
        d="M48 46h8v24h-8V46zm24 0h8v24h-8V46zm-12 6h8v12h-8V52z"
      />
    </svg>
  )
}

export function PandasIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Pandas"
    >
      <rect width="128" height="128" rx="24" fill="#150458" />
      <rect x="36" y="28" width="14" height="72" rx="4" fill="#FFCA00" />
      <rect x="58" y="44" width="14" height="56" rx="4" fill="#13ADC7" />
      <rect x="80" y="34" width="14" height="66" rx="4" fill="#E70488" />
    </svg>
  )
}

export function DockerIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Docker"
    >
      <path
        fill="#2496ED"
        d="M120 62c-2.4-.6-5.8-.4-8.2 1-3.2-3.8-8-6.2-13.6-6.4-1-.1-2 0-3 .2-.4-2.8-1.8-5.3-4.2-7-1.4-1-3-1.6-4.8-1.8-1.4-.2-2.8-.1-4.2.3V44H68v12H54V44H40v12H26V44H12v26c0 18.8 15.2 34 34 34 26.6 0 48.6-18.4 53.6-43.2 5.2.2 10.4-2.2 13.8-6.4 2.8 2.2 6.6 2.2 6.6 1.6z"
      />
      <rect x="42" y="32" width="10" height="10" rx="1.5" fill="#2496ED" />
      <rect x="56" y="32" width="10" height="10" rx="1.5" fill="#2496ED" />
      <rect x="70" y="32" width="10" height="10" rx="1.5" fill="#2496ED" />
      <rect x="42" y="20" width="10" height="10" rx="1.5" fill="#2496ED" />
      <rect x="56" y="20" width="10" height="10" rx="1.5" fill="#2496ED" />
      <rect x="70" y="20" width="10" height="10" rx="1.5" fill="#2496ED" />
    </svg>
  )
}

export function KubernetesIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Kubernetes"
    >
      <rect width="128" height="128" rx="24" fill="#326CE5" />
      <path
        fill="#FFFFFF"
        d="M64 24l35 20v40L64 104 29 84V44l35-20zm0 10L37 49v30l27 15 27-15V49L64 34z"
      />
      <circle cx="64" cy="64" r="10" fill="#FFFFFF" />
    </svg>
  )
}

export function GoIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Go"
    >
      <rect width="128" height="128" rx="24" fill="#00ADD8" />
      <path
        fill="#FFFFFF"
        d="M42 46c-11 0-18 8-18 18s7 18 18 18c9 0 15-6 17-13H42v-8h26c.5 2.5.8 5 .8 7.5 0 17-11 28.5-27 28.5C23 96 11 82 11 64s12-32 31-32c10 0 18 4 23 10l-8 7c-3.5-4-8.5-6-15-6zm46 0c-11 0-18 8-18 18s7 18 18 18 18-8 18-18-7-18-18-18zm0 28c-6 0-10-4.5-10-10s4-10 10-10 10 4.5 10 10-4 10-10 10z"
      />
    </svg>
  )
}

export function CppIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="C++"
    >
      <rect width="128" height="128" rx="24" fill="#00599C" />
      <path
        fill="#FFFFFF"
        d="M48 38c-14.4 0-26 11.6-26 26s11.6 26 26 26c9.8 0 18.2-5.4 22.6-13.3l-9.5-5.5C58.5 76 53.6 79 48 79c-8.3 0-15-6.7-15-15s6.7-15 15-15c5.6 0 10.5 3 13.1 7.8l9.5-5.5C66.2 43.4 57.8 38 48 38z"
      />
      <path
        fill="#00D2FF"
        d="M74 58h5v-5h4v5h5v4h-5v5h-4v-5h-5v-4zm18 0h5v-5h4v5h5v4h-5v5h-4v-5h-5v-4z"
      />
    </svg>
  )
}

export function AwsIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="AWS"
    >
      <rect width="128" height="128" rx="24" fill="#232F3E" />
      <path
        fill="#FF9900"
        d="M42.8 69.2c-7.3 5.4-18 8.6-26.8 8.6-1.2 0-2.4-.1-3.6-.3-.5-.1-.8.5-.4.8 6.4 5.3 14.8 8.5 24 8.5 13.2 0 25.1-6.1 33.6-15.6.4-.5 0-1.1-.6-.9-8.4 2.6-17.6 1.8-26.2-1.1z"
      />
      <path
        fill="#FF9900"
        d="M72.2 67.4c-.8-1-2.4-.5-2.2.7.7 4.1 2.2 8.4 4.5 12.3.4.6 1.2.6 1.5-.1 1.9-4.2 3.6-9.1 4.7-14.3.2-1.2-1.1-2-2.1-1.3-2.2 1.5-4.4 2.4-6.4 2.7z"
      />
      <path
        fill="#FFFFFF"
        d="M36.2 38h7.2l12 30h-6.8l-2.6-7H33.8l-2.6 7H24l12.2-30zm8.2 18.2l-3.8-10.4-3.8 10.4h7.6zm19.6-18.2h6.8l5.8 22.8 5.6-22.8h6.4l5.8 22.8 5.6-22.8h6.8l-8.6 30h-7l-5.6-21.4-5.6 21.4h-7l-8.8-30z"
      />
    </svg>
  )
}

export function GoogleCloudIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Google Cloud"
    >
      <path fill="#EA4335" d="M72 44l-14 8-14-8 14-8 14 8z" />
      <path fill="#4285F4" d="M44 68l14 8v16l-14-8V68z" />
      <path fill="#FBBC05" d="M86 68l-14 8v16l14-8V68z" />
      <path fill="#34A853" d="M58 76l14-8 14 8-14 8-14-8z" />
      <path fill="#4285F4" d="M44 44l14 8v16l-14-8V44z" />
      <path fill="#EA4335" d="M86 44l-14 8v16l14-8V44z" />
    </svg>
  )
}

export function AzureIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Microsoft Azure"
    >
      <path
        fill="#0078D4"
        d="M38.5 24l29.8 45.4-23.7 26.9L16 88l22.5-64z"
      />
      <path
        fill="#50E6FF"
        d="M44.6 96.3l49.9-72.3h21.5L68.3 96.3H44.6z"
      />
    </svg>
  )
}

export function GitIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Git"
    >
      <rect width="128" height="128" rx="24" fill="#F05032" />
      <path
        fill="#FFFFFF"
        d="M89 57l-18-18c-3-3-8-3-11 0l-7 7 14 14c3-1 7 0 9 2s3 6 2 9l14 14c3-1 7 0 9 2 4 4 4 10 0 14s-10 4-14 0c-3-3-4-7-2-10L72 72v21c1 1 2 3 2 5 0 6-5 10-10 10s-10-4-10-10c0-4 3-8 7-9V56c-4-1-7-5-7-9 0-6 5-10 10-10 4 0 7 2 9 5l7-7-18-18c-3-3-8-3-11 0L24 45c-3 3-3 8 0 11l45 45c3 3 8 3 11 0l9-9c3-3 3-8 0-11z"
      />
    </svg>
  )
}

export function GitHubIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="GitHub"
    >
      <rect width="128" height="128" rx="24" fill="#181717" />
      <path
        fill="#FFFFFF"
        d="M64 24c-22.1 0-40 17.9-40 40 0 17.7 11.5 32.7 27.4 38 2 .4 2.7-.9 2.7-1.9v-6.8c-11.1 2.4-13.5-5.4-13.5-5.4-1.8-4.6-4.4-5.8-4.4-5.8-3.6-2.5.3-2.4.3-2.4 4 0.3 6.1 4.1 6.1 4.1 3.6 6.1 9.3 4.3 11.6 3.3.4-2.6 1.4-4.3 2.5-5.3-8.9-1-18.2-4.4-18.2-19.8 0-4.4 1.6-8 4.1-10.8-.4-1-.8-5.1.4-10.7 0 0 3.4-1.1 11.1 4.1 3.2-.9 6.7-1.3 10.1-1.3 3.4 0 6.8.4 10.1 1.3 7.7-5.2 11.1-4.1 11.1-4.1 1.2 5.6.8 9.7.4 10.7 2.6 2.8 4.1 6.4 4.1 10.8 0 15.4-9.4 18.7-18.3 19.7 1.4 1.2 2.7 3.7 2.7 7.4v11c0 1 .7 2.3 2.8 1.9C92.5 96.7 104 81.7 104 64c0-22.1-17.9-40-40-40z"
      />
    </svg>
  )
}

export function FigmaIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Figma"
    >
      <path fill="#F24E1E" d="M42 22h22v22H42a11 11 0 0 1-11-11 11 11 0 0 1 11-11z" />
      <path fill="#FF7262" d="M64 22h22a11 11 0 0 1 11 11 11 11 0 0 1-11 11H64V22z" />
      <path fill="#1ABCFE" d="M64 44h22a11 11 0 0 1 11 11 11 11 0 0 1-11 11H64V44z" />
      <path fill="#0ACF83" d="M42 66h22v22H42a11 11 0 0 1-11-11 11 11 0 0 1 11-11z" />
      <path fill="#A259FF" d="M42 44h22v22H42a11 11 0 0 1-11-11 11 11 0 0 1 11-11z" />
    </svg>
  )
}

export function SqlIcon({ className = "w-5 h-5", size }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="SQL Database"
    >
      <rect width="128" height="128" rx="24" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
      <ellipse cx="64" cy="38" rx="36" ry="12" fill="#0284C7" stroke="#38BDF8" strokeWidth="3" />
      <path d="M28 38v24c0 6.6 16.1 12 36 12s36-5.4 36-12V38" stroke="#38BDF8" strokeWidth="3" fill="none" />
      <path d="M28 62v24c0 6.6 16.1 12 36 12s36-5.4 36-12V62" stroke="#38BDF8" strokeWidth="3" fill="none" />
      <path d="M28 86v20c0 6.6 16.1 12 36 12s36-5.4 36-12V86" stroke="#38BDF8" strokeWidth="3" fill="none" />
    </svg>
  )
}

// ─── ICON RESOLVER HELPER ───────────────────────────────────────────────────

export function getTechIcon(name: string): React.ComponentType<TechIconProps> | null {
  const norm = name.toLowerCase().trim()
  if (norm.includes("python") || norm === "py") return PythonIcon
  if (norm.includes("react") || norm === "reactjs") return ReactIcon
  if (norm.includes("next") || norm === "nextjs" || norm === "next.js") return NextJsIcon
  if (norm.includes("type") || norm === "ts") return TypeScriptIcon
  if (norm.includes("java") && !norm.includes("script")) return JavaIcon
  if (norm.includes("script") || norm === "js") return JavaScriptIcon
  if (norm.includes("node")) return NodeJsIcon
  if (norm.includes("pytorch")) return PyTorchIcon
  if (norm.includes("tensor") || norm.includes("tf")) return TensorFlowIcon
  if (norm.includes("numpy")) return NumPyIcon
  if (norm.includes("pandas")) return PandasIcon
  if (norm.includes("docker")) return DockerIcon
  if (norm.includes("k8s") || norm.includes("kube")) return KubernetesIcon
  if (norm === "go" || norm.includes("golang")) return GoIcon
  if (norm.includes("cpp") || norm.includes("c++") || norm === "cplusplus") return CppIcon
  if (norm.includes("aws")) return AwsIcon
  if (norm.includes("gcp") || norm.includes("google")) return GoogleCloudIcon
  if (norm.includes("azure")) return AzureIcon
  if (norm.includes("github")) return GitHubIcon
  if (norm.includes("git")) return GitIcon
  if (norm.includes("figma")) return FigmaIcon
  if (norm.includes("sql") || norm.includes("postgre") || norm.includes("db") || norm.includes("database")) return SqlIcon
  return null
}

// ─── COMPACT TECH LOGO STACK (Phase 8 Specification) ─────────────────────────

export interface TechLogoStackProps {
  technologies: string[]
  maxVisible?: number
  iconSize?: number
  className?: string
}

/**
 * Renders a compact technology stack row with 20–24px icons in subtle containers.
 * - Shows up to maxVisible technologies (default 4).
 * - If more than maxVisible, displays +N badge with a tooltip of all remaining.
 * - Fully accessible with aria-label, title, and hover tooltips.
 */
export function TechLogoStack({
  technologies,
  maxVisible = 4,
  iconSize = 22,
  className,
}: TechLogoStackProps) {
  const visible = technologies.slice(0, maxVisible)
  const remaining = technologies.slice(maxVisible)

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {visible.map((tech) => {
        const Icon = getTechIcon(tech)
        return (
          <div
            key={tech}
            className="w-7 h-7 rounded-lg bg-[#16161D] border border-[#262630] flex items-center justify-center p-1 hover:border-[#3E3E4C] transition-colors relative group/tech cursor-pointer shrink-0"
            title={tech}
            aria-label={tech}
          >
            {Icon ? (
              <Icon size={iconSize} className="object-contain" />
            ) : (
              <span className="text-[10px] font-mono text-[#9CA3AF] font-bold">
                {tech.slice(0, 2).toUpperCase()}
              </span>
            )}
            {/* Tooltip on hover */}
            <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#08080A] border border-[#262630] text-[10px] font-medium text-white opacity-0 group-hover/tech:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm z-30">
              {tech}
            </span>
          </div>
        )
      })}

      {remaining.length > 0 && (
        <div
          className="h-7 px-2 rounded-lg bg-[#16161D] border border-[#262630] flex items-center justify-center text-[11px] font-mono font-semibold text-[#9CA3AF] hover:text-white hover:border-[#3E3E4C] transition-colors cursor-pointer relative group/more shrink-0"
          title={`Additional technologies: ${remaining.join(", ")}`}
          aria-label={`${remaining.length} more technologies: ${remaining.join(", ")}`}
        >
          +{remaining.length}
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#08080A] border border-[#262630] text-[10px] font-medium text-white opacity-0 group-hover/more:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm z-30">
            {remaining.join(", ")}
          </span>
        </div>
      )}
    </div>
  )
}

// ─── STANDARDIZED TECH BADGE COMPONENT (Rule 12) ────────────────────────────

export interface TechBadgeProps {
  name: string
  showLabel?: boolean
  size?: "sm" | "md"
  className?: string
}

export function TechBadge({
  name,
  showLabel = true,
  size = "md",
  className,
}: TechBadgeProps) {
  const Icon = getTechIcon(name)
  if (!Icon) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium font-mono text-[#9CA3AF] bg-white/[0.04] border border-[#2E2E38]",
          className
        )}
      >
        {name}
      </span>
    )
  }

  const iconSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
  }

  const containerSizes = {
    sm: "h-6 px-1.5 gap-1.5 text-[11px]",
    md: "h-7 px-2 gap-2 text-xs",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border border-[#2E2E38] bg-[#16161D] text-[#D1D5DB] transition-colors hover:border-[#3E3E4C] select-none",
        containerSizes[size],
        className
      )}
      title={name}
      aria-label={name}
    >
      {React.createElement(Icon, { className: cn(iconSizes[size], "shrink-0") })}
      {showLabel && (
        <span className="font-medium tracking-tight text-[12px] text-[#E5E7EB]">
          {name}
        </span>
      )}
    </div>
  )
}
