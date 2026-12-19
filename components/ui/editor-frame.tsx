"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface EditorFrameProps {
  title: string
  runtimeLabel?: string
  status?: "idle" | "running" | "passed" | "failed" | "error"
  actions?: React.ReactNode
  footer?: React.ReactNode
  children: React.ReactNode
  className?: string
}

const STATUS_META: Record<NonNullable<EditorFrameProps["status"]>, { label: string; cls: string }> = {
  idle: { label: "Ready", cls: "bg-white/10 text-[#A1A1A1]" },
  running: { label: "Running…", cls: "bg-[#0259FB] text-white" },
  passed: { label: "Passed", cls: "bg-[#064E3B]/60 text-[#6EE7B7]" },
  failed: { label: "Failed", cls: "bg-[#7F1D1D]/60 text-[#FCA5A5]" },
  error: { label: "Error", cls: "bg-[#7F1D1D]/60 text-[#FCA5A5]" },
}

/**
 * Quiet, high-contrast frame highlighting the working code editor as the
 * signature element of ASCI Academy.
 */
export function EditorFrame({
  title,
  runtimeLabel,
  status = "idle",
  actions,
  footer,
  children,
  className,
}: EditorFrameProps) {
  const statusMeta = STATUS_META[status]

  return (
    <section
      aria-label={`Code editor: ${title}`}
      className={cn(
        "overflow-hidden rounded-2xl border border-[#1F1F1F] bg-[#000000] text-[#EDEDED] shadow-[var(--ds-shadow-lg)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F1F1F] bg-[#0A0A0A] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="truncate font-mono text-xs font-medium text-[#EDEDED]">{title}</span>
          {runtimeLabel && (
            <span className="rounded-md border border-[#262626] bg-[#141414] px-2 py-0.5 font-mono text-[11px] text-[#A1A1A1]">
              {runtimeLabel}
            </span>
          )}
          <span
            role="status"
            className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", statusMeta.cls)}
          >
            {statusMeta.label}
          </span>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      <div className="font-mono text-[13px] leading-6">{children}</div>

      {footer && (
        <div className="border-t border-[#1F1F1F] bg-[#0A0A0A] px-4 py-3 text-xs text-[#D4D4D4]">
          {footer}
        </div>
      )}
    </section>
  )
}
