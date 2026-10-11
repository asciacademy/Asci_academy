"use client"

import React, { useState, useRef, useEffect, forwardRef, createContext, useContext } from "react"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface DropdownContextValue {
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  close: () => void
}

const DropdownContext = createContext<DropdownContextValue | null>(null)

export interface DropdownProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(
  ({ open: controlledOpen, onOpenChange, className, children, ...props }, ref) => {
    const [uncontrolledOpen, setUncontrolledOpen] = useState(false)
    const isControlled = controlledOpen !== undefined
    const isOpen = isControlled ? controlledOpen : uncontrolledOpen
    const containerRef = useRef<HTMLDivElement>(null)

    const setIsOpen = (valueOrFn: React.SetStateAction<boolean>) => {
      const next = typeof valueOrFn === "function" ? valueOrFn(isOpen) : valueOrFn
      if (!isControlled) setUncontrolledOpen(next)
      onOpenChange?.(next)
    }

    const close = () => setIsOpen(false)

    useEffect(() => {
      const handleOutsideClick = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          close()
        }
      }
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape" && isOpen) close()
      }

      if (isOpen) {
        document.addEventListener("mousedown", handleOutsideClick)
        document.addEventListener("keydown", handleEscape)
      }
      return () => {
        document.removeEventListener("mousedown", handleOutsideClick)
        document.removeEventListener("keydown", handleEscape)
      }
    }, [isOpen])

    return (
      <DropdownContext.Provider value={{ isOpen, setIsOpen, close }}>
        <div
          ref={(node) => {
            ;(containerRef as any).current = node
            if (typeof ref === "function") ref(node)
            else if (ref) (ref as any).current = node
          }}
          className={cn("relative inline-block text-left", className)}
          {...props}
        >
          {children}
        </div>
      </DropdownContext.Provider>
    )
  }
)
Dropdown.displayName = "Dropdown"

export interface DropdownTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  showChevron?: boolean
}

export const DropdownTrigger = forwardRef<HTMLButtonElement, DropdownTriggerProps>(
  ({ showChevron = true, className, children, ...props }, ref) => {
    const ctx = useContext(DropdownContext)
    if (!ctx) throw new Error("DropdownTrigger must be used within Dropdown")

    return (
      <button
        ref={ref}
        type="button"
        aria-haspopup="menu"
        aria-expanded={ctx.isOpen}
        onClick={() => ctx.setIsOpen((prev) => !prev)}
        className={cn(
          "inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-[10px] font-ui text-[13.5px] font-medium select-none transition-all duration-150",
          "bg-white dark:bg-obsidian-surface text-obsidian dark:text-pearl border border-pearl-border dark:border-obsidian-border",
          "hover:border-action-sapphire/50 dark:hover:border-action-sapphire/60",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        {showChevron && (
          <ChevronDown
            size={14}
            className={cn("transition-transform duration-150 text-[#64748B] shrink-0", ctx.isOpen && "rotate-180")}
            aria-hidden="true"
          />
        )}
      </button>
    )
  }
)
DropdownTrigger.displayName = "DropdownTrigger"

export interface DropdownMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: "left" | "right"
  width?: string
}

export const DropdownMenu = forwardRef<HTMLDivElement, DropdownMenuProps>(
  ({ align = "left", width = "w-56", className, children, ...props }, ref) => {
    const ctx = useContext(DropdownContext)
    if (!ctx || !ctx.isOpen) return null

    return (
      <div
        ref={ref}
        role="menu"
        className={cn(
          "absolute z-50 mt-1.5 p-1 rounded-[10px] bg-white dark:bg-[#111722] border border-pearl-border dark:border-obsidian-border",
          "shadow-[0_4px_16px_0_rgba(11,14,20,0.08)] dark:shadow-[0_4px_16px_0_rgba(0,0,0,0.4)] focus:outline-none animate-in fade-in-50 zoom-in-95 duration-100",
          align === "right" ? "right-0" : "left-0",
          width,
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
DropdownMenu.displayName = "DropdownMenu"

export interface DropdownItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean
  leftIcon?: React.ReactNode
  shortcut?: string
}

export const DropdownItem = forwardRef<HTMLButtonElement, DropdownItemProps>(
  ({ selected = false, leftIcon, shortcut, disabled = false, className, children, onClick, ...props }, ref) => {
    const ctx = useContext(DropdownContext)

    return (
      <button
        ref={ref}
        role="menuitem"
        type="button"
        disabled={disabled}
        onClick={(e) => {
          if (!disabled) {
            onClick?.(e)
            ctx?.close()
          }
        }}
        className={cn(
          "w-full text-left flex items-center justify-between px-3 py-2 rounded-[6px] font-ui text-[13px] font-medium transition-colors select-none",
          "text-[#1E293B] dark:text-[#F1F5F9] hover:bg-[#F1F5F9] dark:hover:bg-[#18212F] active:bg-[#E2E8F0] dark:active:bg-[#232D3F]",
          "focus-visible:outline-none focus-visible:bg-[#F1F5F9] dark:focus-visible:bg-[#18212F]",
          selected && "text-action-sapphire font-semibold",
          disabled && "opacity-40 pointer-events-none cursor-not-allowed hover:bg-transparent",
          className
        )}
        {...props}
      >
        <span className="flex items-center gap-2 truncate">
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span>{children}</span>
        </span>
        {selected ? (
          <Check size={14} className="text-action-sapphire shrink-0 ml-2" />
        ) : (
          shortcut && (
            <span className="font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider ml-2 shrink-0">
              {shortcut}
            </span>
          )
        )}
      </button>
    )
  }
)
DropdownItem.displayName = "DropdownItem"

export const DropdownSeparator = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="separator"
      className={cn("h-[1px] my-1 bg-pearl-border/80 dark:bg-obsidian-border/80 -mx-1", className)}
      {...props}
    />
  )
)
DropdownSeparator.displayName = "DropdownSeparator"
