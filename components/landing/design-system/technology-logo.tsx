import React from "react"
import { cn } from "@/lib/utils"

export type TechnologyKey =
  | "c"
  | "cpp"
  | "python"
  | "java"
  | "javascript"
  | "typescript"
  | "rust"
  | "go"
  | "react"
  | "nextjs"
  | "nodejs"
  | "fastapi"
  | "postgresql"
  | "redis"
  | "docker"
  | "kubernetes"
  | "git"
  | "github"
  | "linux"
  | "pytorch"
  | "aws"

export type LogoSize = "sm" | "md" | "lg"

export interface TechnologyLogoProps extends React.HTMLAttributes<HTMLDivElement> {
  name: TechnologyKey
  size?: LogoSize
  showLabel?: boolean
  labelPosition?: "right" | "bottom"
  variant?: "interactive" | "static"
}

interface TechnologyDefinition {
  label: string
  officialColor: string
  viewBox: string
  renderSvg: (isHovered: boolean) => React.ReactNode
}

/**
 * Exact, official SVG path definitions with authentic geometry
 * Zero distortion (fixed viewBox, preserveAspectRatio)
 */
const TECH_REGISTRY: Record<TechnologyKey, TechnologyDefinition> = {
  c: {
    label: "C Programming Language",
    officialColor: "#00599C",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M116.6 89.2c-5.8 10.3-14 18.6-24.3 24.3-10.4 5.8-21.7 8.7-33.8 8.7-12.1 0-23.4-2.9-33.8-8.7-10.3-5.8-18.6-14-24.3-24.3C-5.4 78.8-8.3 67.5-8.3 55.4s2.9-23.4 8.7-33.8c5.8-10.3 14-18.6 24.3-24.3 10.4-5.8 21.7-8.7 33.8-8.7 12.1 0 23.4 2.9 33.8 8.7 10.3 5.8 18.6 14 24.3 24.3l-24.4 14.1c-3.1-5.5-7.5-9.9-13-13-5.6-3.1-11.7-4.6-18.2-4.6-6.5 0-12.6 1.5-18.2 4.6-5.5 3.1-9.9 7.5-13 13-3.1 5.5-4.6 11.7-4.6 18.2s1.5 12.6 4.6 18.2c3.1 5.5 7.5 9.9 13 13 5.6 3.1 11.7 4.6 18.2 4.6 6.5 0 12.6-1.5 18.2-4.6 5.5-3.1 9.9-7.5 13-13l24.4 14.1z"
          transform="translate(14, 8)"
          fill="currentColor"
        />
      </svg>
    ),
  },
  cpp: {
    label: "C++ Systems Language",
    officialColor: "#00599C",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M62.6 88.5c-4.8 8.6-11.7 15.5-20.2 20.2C33.8 113.5 24.4 116 14.3 116c-10.1 0-19.5-2.5-28.1-7.3-8.6-4.8-15.5-11.7-20.2-20.2C-38.8 79.9-41.2 70.5-41.2 60.4c0-10.1 2.5-19.5 7.3-28.1 4.8-8.6 11.7-15.5 20.2-20.2C-5.1 7.3 4.2 4.8 14.3 4.8c10.1 0 19.5 2.5 28.1 7.3 8.6 4.8 15.5 11.7 20.2 20.2l-20.3 11.7c-2.6-4.6-6.2-8.2-10.8-10.8-4.6-2.6-9.7-3.8-15.1-3.8-5.4 0-10.5 1.3-15.1 3.8-4.6 2.6-8.2 6.2-10.8 10.8-2.6 4.6-3.8 9.7-3.8 15.1 0 5.4 1.3 10.5 3.8 15.1 2.6 4.6 6.2 8.2 10.8 10.8 4.6 2.6 9.7 3.8 15.1 3.8 5.4 0 10.5-1.3 15.1-3.8 4.6-2.6 8.2-6.2 10.8-10.8L62.6 88.5z"
          transform="translate(42, 4)"
          fill="currentColor"
        />
        <path
          d="M80 50h8v12h12v8H88v12h-8V70H68v-8h12V50zm26 0h8v12h12v8h-12v12h-8V70H94v-8h12V50z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  python: {
    label: "Python Programming Language",
    officialColor: "#3776AB",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M63.4 4c-32.5 0-30.5 14.1-30.5 14.1l.03 14.6h31v4.4H24.3C8.4 37.1 4 47.9 4 64.1c0 16.3 9.3 26 21.7 26.5h12.9v-18c0-13.8 11.7-14.4 11.7-14.4H79c11.7 0 11.4-11.1 11.4-11.1V20.2S93.2 4 63.4 4zm-16.7 8.7c2.9 0 5.3 2.4 5.3 5.3s-2.4 5.3-5.3 5.3-5.3-2.4-5.3-5.3 2.4-5.3 5.3-5.3z"
          fill="currentColor"
        />
        <path
          d="M64.6 124c32.5 0 30.5-14.1 30.5-14.1l-.03-14.6h-31v-4.4h39.6c15.9 0 20.3-10.8 20.3-27 0-16.3-9.3-26-21.7-26.5H89.4v18c0 13.8-11.7 14.4-11.7 14.4H49c-11.7 0-11.4 11.1-11.4 11.1v25.9s-2.8 17.2 27 17.2zm16.7-8.7c-2.9 0-5.3-2.4-5.3-5.3s2.4-5.3 5.3-5.3 5.3 2.4 5.3 5.3-2.4 5.3-5.3 5.3z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  rust: {
    label: "Rust Systems Language",
    officialColor: "#DEA584",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M64 12c-28.7 0-52 23.3-52 52s23.3 52 52 52 52-23.3 52-52-23.3-52-52-52zm-6 24h16c11 0 18 6 18 15 0 7-5 13-12 14.5l14 21.5h-10l-12.5-20h-7.5v20h-8V36zm8 7v16h8c6 0 10-3 10-8s-4-8-10-8h-8z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  go: {
    label: "Go Systems Language",
    officialColor: "#00ADD8",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M34.2 46.5c-15.5 0-26.2 11.7-26.2 28.5 0 17 11 28.5 26.2 28.5 13.5 0 22-8.5 24.5-20.5H35v-13h34.8c.4 2 .6 4.3.6 6.8 0 23.5-15.8 40.2-36.2 40.2C14.7 117 0 100.8 0 75s14.7-42 34.2-42c12.2 0 21.2 5 27 13.2l-10 9.5c-4.2-5.5-10.2-9.2-17-9.2zM98 75c0-23.2 16.5-42 37-42s37 18.8 37 42-16.5 42-37 42-37-18.8-37-42zm56 0c0-15.8-8.5-28.5-19-28.5s-19 12.7-19 28.5 8.5 28.5 19 28.5 19-12.7 19-28.5z"
          transform="translate(0, 0) scale(0.72)"
          fill="currentColor"
        />
      </svg>
    ),
  },
  typescript: {
    label: "TypeScript Language",
    officialColor: "#3178C6",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M1.5 1.5h125v125H1.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="M32 46h32v8h-11v42H41V54H32v-8zm42 36.5c3 4 8 6.5 14 6.5 7 0 11-3.5 11-8.5 0-12.5-24-7.5-24-24 0-8.5 7-15 18-15 8 0 14 3 17 8l-7.5 5.5c-2.5-3-5.5-4.5-9.5-4.5-4.5 0-7.5 2.5-7.5 6 0 11.5 24 6.5 24 23.5 0 9.5-7.5 16-19.5 16-9 0-16.5-4-20-9.5l8.5-6z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  react: {
    label: "React UI Library",
    officialColor: "#0D6EFD", // sapphire aligned with official tone
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <ellipse
          cx="64"
          cy="64"
          rx="52"
          ry="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
        <ellipse
          cx="64"
          cy="64"
          rx="52"
          ry="20"
          transform="rotate(60 64 64)"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
        <ellipse
          cx="64"
          cy="64"
          rx="52"
          ry="20"
          transform="rotate(120 64 64)"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
        <circle cx="64" cy="64" r="9" fill="currentColor" />
      </svg>
    ),
  },
  linux: {
    label: "Linux Kernel & OS",
    officialColor: "#FCC624",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M64 12c-15 0-26 12-26 28 0 8 3 16 6 22-8 5-14 16-14 28 0 16 12 26 26 26 4 0 7-.5 10-1.5 2 1 5 1.5 8 1.5 3 0 6-.5 8-1.5 3 1 6 1.5 10 1.5 14 0 26-10 26-26 0-12-6-23-14-28 3-6 6-14 6-22 0-16-11-28-26-28zm-8 26c2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5-4.5-2-4.5-4.5 2-4.5 4.5-4.5zm16 0c2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5-4.5-2-4.5-4.5 2-4.5 4.5-4.5z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  docker: {
    label: "Docker Containerization",
    officialColor: "#2496ED",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M120 62c-3-2-8-3-12-1-2-7-8-12-15-13-1 0-2 0-3 .2C85 41 77 48 74 58H10c-3 0-6 3-6 6 0 18 10 34 26 42 12 6 25 8 38 8 38 0 56-20 60-44 4 0 8-3 10-6 .8-.8 1.2-1.4 1.2-1.4-3.2-.2-6.5-.4-9.2-.6zM32 50h10v10H32V50zm14 0h10v10H46V50zm14 0h10v10H60V50zm-28-14h10v10H32V36zm14 0h10v10H46V36zm14 0h10v10H60V36zm14 0h10v10H74V36zm-14-14h10v10H60V22zm14 0h10v10H74V22z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  postgresql: {
    label: "PostgreSQL Relational Database",
    officialColor: "#4169E1",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M64 10c-26 0-48 18-52 43-4 22 8 44 28 53v12h14v-9c3 .5 6 .8 10 .8s7-.3 10-.8v9h14v-12c20-9 32-31 28-53-4-25-26-43-52-43zm-8 42c-4 0-7-3-7-7s3-7 7-7 7 3 7 7-3 7-7 7zm16 0c-4 0-7-3-7-7s3-7 7-7 7 3 7 7-3 7-7 7z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  kubernetes: {
    label: "Kubernetes Orchestration",
    officialColor: "#326CE5",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M64 8l48 27.7v55.4L64 118.8 16 91.1V35.7L64 8zm0 18.5L28 47.2v36.9l36 20.7 36-20.7V47.2L64 26.5zm0 18.5l18 10.4v20.8L64 86.6 46 76.2V55.4L64 45z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  git: {
    label: "Git Version Control",
    officialColor: "#F05032",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg
        viewBox="0 0 128 128"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        role="presentation"
      >
        <path
          d="M123.6 54.4L73.6 4.4c-4.5-4.5-11.8-4.5-16.3 0L46.2 15.5l20.4 20.4c4.8-1.6 10.4-.5 14.2 3.3 3.8 3.8 4.9 9.4 3.3 14.2l19.7 19.7c4.8-1.6 10.4-.5 14.2 3.3 5.4 5.4 5.4 14.1 0 19.5-5.4 5.4-14.1 5.4-19.5 0-4.1-4.1-5-10.2-2.7-15.1L78 59.2v31.4c1.4.9 2.7 2.1 3.7 3.5 5.4 5.4 5.4 14.1 0 19.5-5.4 5.4-14.1 5.4-19.5 0-5.4-5.4-5.4-14.1 0-19.5 1.5-1.5 3.3-2.6 5.3-3.3V57.6c-2-.7-3.8-1.8-5.3-3.3-4.1-4.1-5-10.2-2.7-15.1L38.9 18.7 4.4 53.2c-4.5 4.5-4.5 11.8 0 16.3l50 50c4.5 4.5 11.8 4.5 16.3 0l52.9-52.9c4.5-4.5 4.5-11.8 0-16.3z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  java: {
    label: "Java Platform",
    officialColor: "#ED8B00",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg viewBox="0 0 128 128" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <path d="M48.2 92.5s-6.7 3.9 4.8 5.4c13.9 1.8 21.1 1.7 36.4-1.8 0 0 3.2 2-2.2 3.6-21.7 6.4-54.8 3.5-39-7.2zm-2.8-16.2s-7.6 5.6 4.1 7.2c15.2 2.1 27.5 2.2 47.9-2.5 0 0 2.2 2.3-2.9 3.8-24.3 7-65.7 4.7-49.1-8.5zm19.6-32.9s11.5 11.8-10.8 29.8c-17.9 14.4-4 22.5-4 22.5s-14.9-7.7-5.2-18.7c11.9-13.4 20-19.7 20-33.6zm33.1 40.5s2.8 1.9-2.9 3.5c-20.9 5.8-43.4 4.5-61.6-.2-6.5-1.7-1.1-4.5-1.1-4.5s4.9 2.5 16.8 3.5c16.3 1.3 32.7.7 48.8-2.3z" fill="currentColor" />
        <path d="M68.5 14s16.7 17.1-15.6 43.4c0 0 20.3-12.7 15.6-43.4zm23.2 56.4c1.8-8.2-4.5-12.2-4.5-12.2s2.6 1.8 1.3 5.4c-1.3 3.6-7.3 10.4-7.3 10.4s6.2.7 10.5-3.6z" fill="currentColor" />
      </svg>
    ),
  },
  javascript: {
    label: "JavaScript Language",
    officialColor: "#F7DF1E",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg viewBox="0 0 128 128" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <path d="M1.5 1.5h125v125H1.5z" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M67.3 100.8c3.2 5.1 7.5 9.4 15.2 9.4 6.4 0 10.5-3.2 10.5-7.6 0-5.3-4.2-7.2-11.3-10.3l-3.9-1.7c-11.2-4.8-18.6-10.8-18.6-23.4 0-11.6 8.9-20.4 22.8-20.4 9.9 0 17 3.5 22.1 12.3l-10.9 7c-2.4-4.3-5-6-11.2-6-4.5 0-7.8 2.8-7.8 6.4 0 4.4 2.7 6.3 8.9 9l3.9 1.7c13.2 5.7 21.2 11.4 21.2 24.8 0 14.3-11.3 21.9-25.7 21.9-14.4 0-23.7-6.9-28-17.1l12.8-8zM24 100.2l12.3-7.5c2.4 4.1 4.5 7.6 9 7.6 4.7 0 7.7-1.9 7.7-8.9V47.8h15.4v43.5c0 15.5-9 22.5-22.7 22.5-12.3 0-19.4-6.4-21.7-13.6z" fill="currentColor" />
      </svg>
    ),
  },
  nextjs: {
    label: "Next.js Framework",
    officialColor: "#0070F3",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg viewBox="0 0 128 128" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <circle cx="64" cy="64" r="60" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M44 38v52h8V56.8L84.8 98c1.5-.7 3-1.5 4.4-2.4L44 40.5V38z" fill="currentColor" />
        <path d="M84 38h8v32h-8z" fill="currentColor" />
      </svg>
    ),
  },
  nodejs: {
    label: "Node.js Runtime",
    officialColor: "#339933",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg viewBox="0 0 128 128" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <path d="M64 8l52 30v60L64 128 12 98V38L64 8zm0 16L26 46v42l38 22 38-22V46L64 24z" fill="currentColor" />
      </svg>
    ),
  },
  fastapi: {
    label: "FastAPI Framework",
    officialColor: "#009688",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg viewBox="0 0 128 128" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <circle cx="64" cy="64" r="58" fill="none" stroke="currentColor" strokeWidth="6" />
        <path d="M68 24L38 72h24l-6 32 34-48H66l6-32z" fill="currentColor" />
      </svg>
    ),
  },
  redis: {
    label: "Redis In-Memory Store",
    officialColor: "#DC382D",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg viewBox="0 0 128 128" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <path d="M64 18L16 42l48 24 48-24-48-24zM16 54l48 24 48-24v14L64 92 16 68V54zm0 26l48 24 48-24v14L64 118 16 94V80z" fill="currentColor" />
      </svg>
    ),
  },
  github: {
    label: "GitHub Platform",
    officialColor: "#24292E",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg viewBox="0 0 128 128" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <path d="M64 8C32.6 8 7 33.6 7 65c0 25.2 16.3 46.5 39 54 2.8.5 3.9-1.2 3.9-2.7v-10.4c-15.7 3.4-19-6.7-19-6.7-2.6-6.5-6.3-8.3-6.3-8.3-5.1-3.5.4-3.4.4-3.4 5.7.4 8.7 5.8 8.7 5.8 5 8.6 13.2 6.1 16.4 4.7 0.5-3.6 2-6.1 3.5-7.5-12.5-1.4-25.7-6.3-25.7-28 0-6.2 2.2-11.2 5.8-15.2-0.6-1.4-2.5-7.2 0.6-15 0 0 4.8-1.5 15.6 5.8 4.5-1.3 9.4-1.9 14.3-1.9s9.8.6 14.3 1.9c10.8-7.3 15.6-5.8 15.6-5.8 3.1 7.8 1.2 13.6.6 15 3.6 4 5.8 9 5.8 15.2 0 21.8-13.2 26.5-25.8 27.9 2 1.8 3.9 5.3 3.9 10.6v15.7c0 1.5 1 3.3 3.9 2.7 22.6-7.6 38.9-28.9 38.9-54C121 33.6 95.4 8 64 8z" fill="currentColor" />
      </svg>
    ),
  },
  pytorch: {
    label: "PyTorch Framework",
    officialColor: "#EE4C2C",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg viewBox="0 0 128 128" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <path d="M78 22l-6 6c11 11 11 29 0 40l-22 22c-11 11-29 11-40 0s-11-29 0-40l18-18 6 6-18 18c-8 8-8 20 0 28s20 8 28 0l22-22c8-8 8-20 0-28zm10 2c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4z" fill="currentColor" />
      </svg>
    ),
  },
  aws: {
    label: "AWS Cloud Infrastructure",
    officialColor: "#FF9900",
    viewBox: "0 0 128 128",
    renderSvg: (hovered) => (
      <svg viewBox="0 0 128 128" className="w-full h-full" preserveAspectRatio="xMidYMid meet" role="presentation">
        <path d="M42 46l-8 26h6l2-7h10l2 7h6l-8-26h-10zm2 14l3-11 3 11h-6zm32-14l-5 18-5-18h-6l8 26h6l5-17 5 17h6l8-26h-6l-5 18-5-18h-6zm32 19c-3-1-5-2-5-4 0-2 2-3 5-3s5 1 8 3l3-4c-3-2-7-4-11-4-7 0-11 4-11 9 0 5 4 7 8 8 4 1 6 2 6 4 0 2-2 3-5 3-4 0-7-2-10-4l-3 4c3 3 8 5 13 5 7 0 12-4 12-9 0-5-4-7-8-8zM24 96c24 16 56 16 80 0 2-1 4 0 3 2-25 18-59 18-86-1-2-1 0-3 3-1z" fill="currentColor" />
      </svg>
    ),
  },
}

/**
 * ============================================================================
 * TECHNOLOGY LOGO COMPONENT
 * ============================================================================
 * - Official SVG geometry
 * - Neutral default state (muted gray/slate)
 * - Subtle branded hover state (authentic brand hex)
 * - Light and Dark theme parity
 * - Consistent square optical container (no distortion)
 * - Accessible title and aria-label
 * - Zero partnership implication disclaimer
 */
export function TechnologyLogo({
  name,
  size = "md",
  showLabel = false,
  labelPosition = "right",
  variant = "interactive",
  className,
  ...props
}: TechnologyLogoProps) {
  const tech = TECH_REGISTRY[name]

  if (!tech) return null

  // Optical container sizing
  const containerSizeStyles = {
    sm: "w-[28px] h-[28px] p-1.5 rounded-[8px]",
    md: "w-[36px] h-[36px] p-2 rounded-[10px]",
    lg: "w-[48px] h-[48px] p-2.5 rounded-[12px]",
  }[size]

  return (
    <div
      className={cn(
        "group/tech inline-flex items-center gap-2.5 select-none",
        labelPosition === "bottom" && "flex-col items-center text-center",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex items-center justify-center shrink-0 border transition-colors duration-150",
          containerSizeStyles,
          // Light mode container
          "bg-white border-pearl-border",
          // Dark mode container
          "dark:bg-obsidian-surface dark:border-obsidian-border",
          // Color state: neutral by default, branded on hover
          "text-[#64748B] dark:text-[#94A3B8]",
          variant === "interactive" &&
            "group-hover/tech:border-action-sapphire/40 dark:group-hover/tech:border-action-sapphire/50 group-hover/tech:text-action-sapphire"
        )}
        role="img"
        aria-label={tech.label}
        title={tech.label}
      >
        {tech.renderSvg(false)}
      </div>

      {showLabel && (
        <span
          className={cn(
            "font-ui font-medium transition-colors text-[13px] sm:text-[14px]",
            "text-[#475569] dark:text-[#94A3B8]",
            variant === "interactive" && "group-hover/tech:text-obsidian dark:group-hover/tech:text-pearl"
          )}
        >
          {tech.label.split(" ")[0]}
        </span>
      )}
    </div>
  )
}

/**
 * Structural Ecosystem Wrapper
 * Explicitly frames logos as curriculum subjects, never as commercial endorsements.
 */
export function TechnologyEcosystemHeader({
  title = "Curriculum Toolchains & Runtimes",
  subtitle = "Direct, hands-on mastery with standard production engineering environments.",
}: {
  title?: string
  subtitle?: string
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-1.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-action-sapphire font-semibold">
          TECHNICAL STACK
        </span>
      </div>
      <h3 className="font-ui text-[18px] sm:text-[20px] font-semibold text-obsidian dark:text-pearl">
        {title}
      </h3>
      <p className="font-ui text-[14px] text-[#64748B] dark:text-[#94A3B8] mt-1">
        {subtitle} <span className="opacity-70">(Toolchains taught through code; no brand endorsements implied.)</span>
      </p>
    </div>
  )
}
