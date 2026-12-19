"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

export interface CodeBlockProps {
  code: string
  language?: string
  filename?: string
  className?: string
  copyable?: boolean
}

export function CodeBlock({
  code,
  language = "text",
  filename,
  className,
  copyable = true,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--ds-radius-lg)] border border-[var(--ds-border-strong)] bg-[#0F172A] text-[#F8FAFC]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2 text-xs">
        <span className="font-mono text-[#CBD5E1]">{filename || language}</span>
        {copyable && (
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Copied code" : "Copy code"}
            className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[var(--ds-radius-sm)] px-2.5 py-1 font-medium text-[#E2E8F0] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B92F6] cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        )}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <code>{code}</code>
      </pre>
    </div>
  )
}
