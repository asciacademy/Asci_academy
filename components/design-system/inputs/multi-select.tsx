"use client"

import * as React from "react"
import { Check, ChevronDown, X, Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface MultiSelectOption {
  value: string
  label: string
}

export interface MultiSelectProps {
  label?: string
  description?: string
  error?: string | boolean
  loading?: boolean
  disabled?: boolean
  options: MultiSelectOption[]
  selected: string[]
  onChange: (selected: string[]) => void
  placeholder?: string
  className?: string
}

export function MultiSelect({
  label,
  description,
  error,
  loading = false,
  disabled = false,
  options = [],
  selected = [],
  onChange,
  placeholder = "Select options...",
  className,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [search, setSearch] = React.useState("")
  const containerRef = React.useRef<HTMLDivElement>(null)

  const hasError = Boolean(error)
  const errorMessage = typeof error === "string" ? error : undefined

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  )

  const toggleOption = (val: string) => {
    if (selected.includes(val)) {
      onChange(selected.filter((item) => item !== val))
    } else {
      onChange([...selected, val])
    }
  }

  const removeChip = (e: React.MouseEvent, val: string) => {
    e.stopPropagation()
    onChange(selected.filter((item) => item !== val))
  }

  return (
    <div ref={containerRef} className={cn("w-full space-y-1.5 relative", className)}>
      {label && (
        <span className="asci-label text-foreground font-semibold flex items-center justify-between">
          <span>{label}</span>
        </span>
      )}

      {/* Trigger Box */}
      <div
        role="button"
        tabIndex={disabled || loading ? -1 : 0}
        onClick={() => !disabled && !loading && setIsOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            !disabled && !loading && setIsOpen(!isOpen)
          }
        }}
        className={cn(
          "min-h-9 w-full flex flex-wrap items-center gap-1.5 p-1.5 border rounded-[8px] bg-card text-sm transition-all outline-none cursor-pointer",
          hasError
            ? "border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20"
            : "border-border hover:border-border-hover focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
          (disabled || loading) && "opacity-50 cursor-not-allowed pointer-events-none"
        )}
      >
        {selected.length === 0 ? (
          <span className="text-muted-foreground px-2 text-xs">{placeholder}</span>
        ) : (
          selected.map((val) => {
            const opt = options.find((o) => o.value === val)
            return (
              <span
                key={val}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-secondary text-secondary-foreground text-xs font-mono border border-border"
              >
                <span>{opt?.label || val}</span>
                <button
                  type="button"
                  onClick={(e) => removeChip(e, val)}
                  aria-label={`Remove ${opt?.label || val}`}
                  className="hover:text-destructive text-muted-foreground"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )
          })
        )}

        <div className="ml-auto pr-1 text-muted-foreground">
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </div>
      </div>

      {/* Options Dropdown */}
      {isOpen && (
        <div className="absolute z-50 mt-1 w-full rounded-[8px] border border-border bg-popover text-popover-foreground shadow-dialog p-1.5 space-y-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter options..."
            className="w-full px-2.5 py-1 text-xs border border-border rounded-[6px] bg-card outline-none focus:border-primary"
            autoFocus
          />

          <div className="max-h-48 overflow-y-auto space-y-0.5 pt-1">
            {filteredOptions.length === 0 ? (
              <div className="px-2 py-3 text-center text-xs text-muted-foreground">
                No options found.
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = selected.includes(opt.value)
                return (
                  <div
                    key={opt.value}
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleOption(opt.value)}
                    className={cn(
                      "flex items-center justify-between px-2.5 py-1.5 rounded-[6px] text-xs cursor-pointer select-none transition-colors",
                      isSelected
                        ? "bg-primary/10 text-primary font-semibold"
                        : "hover:bg-secondary text-foreground"
                    )}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <Check className="h-3.5 w-3.5 text-primary" />}
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}

      {description && !hasError && (
        <p className="asci-caption text-muted-foreground">{description}</p>
      )}

      {errorMessage && (
        <p className="asci-caption text-destructive font-medium flex items-center gap-1 mt-1">
          <AlertCircle className="h-3 w-3 shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  )
}
