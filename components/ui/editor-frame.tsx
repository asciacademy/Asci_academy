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
  idle: { label: "Ready", cls: "bg-white/15 text-[#DCEBFE]" },
  running: { label: "Running…", cls: "bg-[#FFC700] text-[#1C4980]" },
  passed: { label: "Passed", cls: "bg-[#ECFDF5] text-[#047857]" },
  failed: { label: "Failed", cls: "bg-[#FEF2F2] text-[#B91C1C]" },
  error: { label: "Error", cls: "bg-[#FEF2F2] text-[#B91C1C]" },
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
        "overflow-hidden rounded-[var(--ds-radius-xl)] border border-[var(--ds-border-strong)] bg-[#0F172A] text-[#F8FAFC] shadow-[var(--ds-shadow-md)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#162033] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="truncate font-mono text-xs font-medium text-[#F8FAFC]">{title}</span>
          {runtimeLabel && (
            <span className="rounded-[var(--ds-radius-sm)] border border-white/15 px-2 py-0.5 font-mono text-[11px] text-[#CBD5E1]">
              {runtimeLabel}
            </span>
          )}
          <span
            role="status"
            className={cn("rounded-[var(--ds-radius-full)] px-2.5 py-0.5 text-[11px] font-semibold", statusMeta.cls)}
          >
            {statusMeta.label}
          </span>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      <div className="font-mono text-[13px] leading-6">{children}</div>

      {footer && (
        <div className="border-t border-white/10 bg-[#111827] px-4 py-3 text-xs text-[#E2E8F0]">
          {footer}
        </div>
      )}
    </section>
  )
}
