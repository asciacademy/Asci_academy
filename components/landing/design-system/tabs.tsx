"use client"

import React, { createContext, useContext, useState, useRef, forwardRef } from "react"
import { cn } from "@/lib/utils"

interface TabsContextValue {
  value: string
  onValueChange: (val: string) => void
  baseId: string
}

const TabsContext = createContext<TabsContextValue | null>(null)

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  ({ defaultValue = "", value: controlledValue, onValueChange, className, children, ...props }, ref) => {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
    const isControlled = controlledValue !== undefined
    const currentValue = isControlled ? controlledValue : uncontrolledValue
    const baseId = useRef(`tabs-${Math.random().toString(36).substr(2, 9)}`).current

    const handleValueChange = (newVal: string) => {
      if (!isControlled) {
        setUncontrolledValue(newVal)
      }
      onValueChange?.(newVal)
    }

    return (
      <TabsContext.Provider value={{ value: currentValue, onValueChange: handleValueChange, baseId }}>
        <div ref={ref} className={cn("w-full space-y-4", className)} {...props}>
          {children}
        </div>
      </TabsContext.Provider>
    )
  }
)
Tabs.displayName = "Tabs"

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "segmented" | "line"
}

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  ({ variant = "segmented", className, children, onKeyDown, ...props }, ref) => {
    const ctx = useContext(TabsContext)
    const listRef = useRef<HTMLDivElement>(null)

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e)
      if (!listRef.current) return

      const tabs = Array.from(
        listRef.current.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])')
      )
      const currentIndex = tabs.findIndex((tab) => tab === document.activeElement)
      if (currentIndex === -1) return

      let nextIndex = currentIndex
      if (e.key === "ArrowRight") {
        e.preventDefault()
        nextIndex = (currentIndex + 1) % tabs.length
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
      } else if (e.key === "Home") {
        e.preventDefault()
        nextIndex = 0
      } else if (e.key === "End") {
        e.preventDefault()
        nextIndex = tabs.length - 1
      } else {
        return
      }

      tabs[nextIndex].focus()
      tabs[nextIndex].click()
    }

    const variantStyles = {
      segmented: "p-1 rounded-[10px] bg-[#F1F5F9] dark:bg-[#111722] border border-pearl-border dark:border-obsidian-border",
      line: "border-b border-pearl-border dark:border-obsidian-border gap-6 px-1",
    }[variant]

    return (
      <div
        ref={(node) => {
          ;(listRef as any).current = node
          if (typeof ref === "function") ref(node)
          else if (ref) (ref as any).current = node
        }}
        role="tablist"
        onKeyDown={handleKeyDown}
        className={cn("inline-flex items-center", variantStyles, className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
TabsList.displayName = "TabsList"

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
  leftIcon?: React.ReactNode
}

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, leftIcon, disabled = false, className, children, ...props }, ref) => {
    const ctx = useContext(TabsContext)
    if (!ctx) throw new Error("TabsTrigger must be used within Tabs")

    const isSelected = ctx.value === value
    const tabId = `${ctx.baseId}-tab-${value}`
    const panelId = `${ctx.baseId}-panel-${value}`

    return (
      <button
        ref={ref}
        role="tab"
        id={tabId}
        type="button"
        disabled={disabled}
        aria-selected={isSelected}
        aria-controls={panelId}
        tabIndex={isSelected ? 0 : -1}
        onClick={() => ctx.onValueChange(value)}
        className={cn(
          "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] font-ui text-[13px] font-medium transition-all duration-150 select-none",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian",
          isSelected
            ? "bg-white dark:bg-obsidian text-obsidian dark:text-pearl font-semibold shadow-[0_1px_2px_0_rgba(11,14,20,0.06)] dark:shadow-none"
            : "text-[#64748B] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl hover:bg-black/5 dark:hover:bg-white/5 active:scale-[0.98]",
          disabled && "opacity-40 pointer-events-none cursor-not-allowed hover:bg-transparent",
          className
        )}
        {...props}
      >
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span>{children}</span>
      </button>
    )
  }
)
TabsTrigger.displayName = "TabsTrigger"

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string
}

export const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, className, children, ...props }, ref) => {
    const ctx = useContext(TabsContext)
    if (!ctx) throw new Error("TabsContent must be used within Tabs")

    const isSelected = ctx.value === value
    const tabId = `${ctx.baseId}-tab-${value}`
    const panelId = `${ctx.baseId}-panel-${value}`

    if (!isSelected) return null

    return (
      <div
        ref={ref}
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId}
        tabIndex={0}
        className={cn("focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire rounded-[8px] animate-in fade-in-50 duration-150", className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
TabsContent.displayName = "TabsContent"
