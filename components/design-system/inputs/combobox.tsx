"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ComboboxOption {
  value: string
  label: string
}

export interface ComboboxProps {
  label?: string
  description?: string
  error?: string | boolean
  loading?: boolean
  disabled?: boolean
  options: ComboboxOption[]
  value?: string
  onChange: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  className?: string
}

export function Combobox({
  label,
  description,
  error,
  loading = false,
  disabled = false,
  options = [],
  value,
  onChange,
  placeholder = "Select an item...",
  searchPlaceholder = "Search...",
  className,
}: ComboboxProps) {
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

  const selectedOption = options.find((opt) => opt.value === value)

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  )

  const handleSelect = (val: string) => {
    onChange(val)
    setIsOpen(false)
    setSearch("")
  }

  return (
    <div ref={containerRef} className={cn("w-full space-y-1.5 relative", className)}>
      {label && (
        <span className="asci-label text-foreground font-semibold flex items-center justify-between">
          <span>{label}</span>
        </span>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled || loading}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={cn(
          "h-9 w-full flex items-center justify-between px-3 border rounded-[8px] bg-card text-sm text-foreground shadow-subtle transition-all outline-none",
          hasError
            ? "border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20"
            : "border-border hover:border-border-hover focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
          (disabled || loading) && "opacity-50 cursor-not-allowed pointer-events-none"
        )}
      >
        <span className={cn("truncate", !selectedOption && "text-muted-foreground")}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin text-primary shrink-0 ml-2" />
        ) : (
          <ChevronsUpDown className="h-4 w-4 text-muted-foreground shrink-0 ml-2 opacity-60" />
        )}
      </button>

      {/* Dropdown Popover */}
      {isOpen && (
        <div className="absolute z-50 mt-1 w-full rounded-[8px] border border-border bg-popover text-popover-foreground shadow-dialog p-1.5 space-y-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full px-2.5 py-1 text-xs border border-border rounded-[6px] bg-card outline-none focus:border-primary"
            autoFocus
          />

          <div className="max-h-48 overflow-y-auto space-y-0.5 pt-1">
            {filteredOptions.length === 0 ? (
              <div className="px-2 py-3 text-center text-xs text-muted-foreground">
                No results found.
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value
                return (
                  <div
                    key={opt.value}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelect(opt.value)}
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
