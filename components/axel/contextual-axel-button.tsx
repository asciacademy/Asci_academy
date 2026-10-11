"use client"

import React, { useState } from "react"
import { Lightbulb, Code2, AlertTriangle, Terminal, Compass } from "lucide-react"
import { useAxel } from "@/context/axel-context"

export type AxelContext = "course" | "lesson" | "dsa" | "code" | "project"

export interface ContextualAxelButtonProps {
  context: AxelContext
  topicTitle?: string
  errorMessage?: string
  codeSnippet?: string
  variant?: "button" | "pill" | "banner" | "compact"
  className?: string
  labelOverride?: string
}

/**
 * Contextual Engineering Intelligence Layer
 * 
 * Replaces intrusive novelty mascots with targeted, high-value engineering triggers:
 * - COURSE: Explain Concept
 * - LESSON: Code Demonstration
 * - DSA: Algorithmic Invariant Hint
 * - CODE: Analyze Runtime Error
 * - PROJECT: Debug Milestone Architecture
 */
export function ContextualAxelButton({
  context,
  topicTitle = "",
  errorMessage = "",
  codeSnippet = "",
  variant = "button",
  className = "",
  labelOverride,
}: ContextualAxelButtonProps) {
  const axelContext = useAxelSafe()
  const [clicked, setClicked] = useState(false)

  // Configure action verb, user prompt, and icons
  const config = {
    course: {
      action: "Explain Concept",
      subtext: "Architectural overview & principles",
      icon: Lightbulb,
      prompt: topicTitle
        ? `Explain this course concept: "${topicTitle}". Give me an intuitive, real-world explanation and the 3 key takeaways I should understand.`
        : "Explain the core concepts and principles taught in this course.",
    },
    lesson: {
      action: "Code Example",
      subtext: "Idiomatic code demonstration",
      icon: Code2,
      prompt: topicTitle
        ? `Give me a practical, idiomatic code example demonstrating "${topicTitle}". Keep it clean, well-commented, and show standard engineering practices.`
        : "Give me a practical code example illustrating the concept in this lesson.",
    },
    dsa: {
      action: "Diagnostic Hint",
      subtext: "Algorithmic invariant hint",
      icon: Lightbulb,
      prompt: topicTitle
        ? `I am working on the algorithmic problem "${topicTitle}". Give me a subtle Socratic hint on the optimal data structure or traversal technique without spoiling the full solution or writing the complete code.`
        : "Give me a hint for this problem without spoiling the full answer.",
    },
    code: {
      action: "Analyze Error",
      subtext: "Compiler & runtime failure diagnosis",
      icon: AlertTriangle,
      prompt: errorMessage
        ? `Explain this code error: "${errorMessage}". ${codeSnippet ? `\nCode context:\n\`\`\`\n${codeSnippet}\n\`\`\`` : ""}\nWhat caused this error and what is the exact step-by-step fix?`
        : `Explain this code execution error: "${topicTitle || "Test assertion failed"}". What is the most likely cause and how do I fix it?`,
    },
    project: {
      action: "Debug Milestone",
      subtext: "System architecture inspection",
      icon: Terminal,
      prompt: topicTitle
        ? `I'm building the project "${topicTitle}". Help me debug this milestone, verify my component architecture, and check for common concurrency, schema, or API pitfalls.`
        : "Help me debug my project architecture and troubleshoot common pitfalls in this milestone.",
    },
  }[context]

  const Icon = config.icon
  const actionLabel = labelOverride || config.action

  const handleTrigger = () => {
    setClicked(true)
    setTimeout(() => setClicked(false), 2000)

    if (axelContext?.openFocus && axelContext?.sendMessage) {
      axelContext.openFocus()
      axelContext.sendMessage(config.prompt)
    } else if (typeof window !== "undefined") {
      // Safe fallback navigation if outside provider
      window.location.href = `/dsa`
    }
  }

  // Variant: Pill
  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={handleTrigger}
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-[9px] border border-[#0073E6]/30 bg-[#0073E6]/10 hover:bg-[#0073E6]/20 text-[#0073E6] text-xs font-semibold transition-all cursor-pointer shadow-2xs ${className}`}
        title={`Diagnostic: ${actionLabel}`}
        aria-label={`Diagnostic: ${actionLabel}`}
      >
        <Icon className="w-3.5 h-3.5 shrink-0" />
        <span className="text-[11px] font-bold">{actionLabel}</span>
      </button>
    )
  }

  // Variant: Compact (Icon + Action)
  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={handleTrigger}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[9px] border border-border bg-secondary hover:bg-secondary/80 text-foreground hover:text-[#0073E6] text-xs font-semibold transition-all cursor-pointer shadow-2xs ${className}`}
        title={`Diagnostic: "${actionLabel}"`}
        aria-label={`Diagnostic: "${actionLabel}"`}
      >
        <Icon className="w-3.5 h-3.5 text-[#0073E6] shrink-0" />
        <span>{actionLabel}</span>
      </button>
    )
  }

  // Variant: Banner (Contextual Prompt Strip)
  if (variant === "banner") {
    return (
      <div
        className={`p-4 rounded-[14px] border border-[#0073E6]/20 bg-card/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs ${className}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-[9px] bg-[#0073E6]/10 text-[#0073E6] flex items-center justify-center shrink-0 border border-[#0073E6]/20">
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono font-bold text-[#0073E6] uppercase tracking-wider">
                Engineering Diagnostics
              </span>
              <span className="text-xs text-muted-foreground">• {config.subtext}</span>
            </div>
            <p className="text-xs text-foreground font-medium mt-0.5">
              Need assistance with {topicTitle || "this topic"}? Run interactive diagnostic verification.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleTrigger}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[9px] bg-[#0073E6] text-white hover:bg-[#005CB8] text-xs font-semibold transition-all shrink-0 cursor-pointer shadow-2xs"
        >
          <Icon className="w-3.5 h-3.5" />
          <span>{actionLabel}</span>
        </button>
      </div>
    )
  }

  // Default: Button
  return (
    <button
      type="button"
      onClick={handleTrigger}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[9px] border border-[#0073E6]/30 bg-[#0073E6]/5 hover:bg-[#0073E6]/15 text-foreground hover:text-[#0073E6] text-xs font-semibold transition-all cursor-pointer shadow-2xs ${className}`}
      title={`Diagnostic: "${actionLabel}"`}
      aria-label={`Diagnostic: "${actionLabel}"`}
    >
      <div className="w-5 h-5 rounded-[6px] bg-[#0073E6]/10 text-[#0073E6] flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5" />
      </div>
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground font-mono text-[11px]">Diagnostic:</span>
        <span className="font-bold text-[#0073E6]">{actionLabel}</span>
      </div>
    </button>
  )
}

/**
 * Safe accessor for AxelContext that avoids crashing outside provider
 */
function useAxelSafe() {
  try {
    return useAxel()
  } catch {
    return null
  }
}
