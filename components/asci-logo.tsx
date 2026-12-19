import React from "react"
import { BRAND } from "@/lib/brand"

interface AsciLogoProps {
  size?: number | "sm" | "md" | "lg" | "xl"
  showText?: boolean
  showBadge?: boolean
  badgeText?: string
  className?: string
}

export function AsciLogo({
  size = "md",
  showText = true,
  showBadge = false,
  badgeText = "Academy",
  className = "",
}: AsciLogoProps) {
  const pixelSize =
    typeof size === "number"
      ? size
      : size === "sm"
      ? 28
      : size === "md"
      ? 32
      : size === "lg"
      ? 40
      : 48

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className="relative shrink-0 flex items-center justify-center overflow-hidden rounded-[10px] bg-white p-[2px] ring-1 ring-black/8 dark:bg-white dark:ring-white/15"
        style={{ width: pixelSize, height: pixelSize }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BRAND.logo}
          alt={showText ? "" : BRAND.name}
          width={pixelSize}
          height={pixelSize}
          className="h-full w-full object-contain"
        />
      </div>

      {showText && (
        <div className="flex items-center gap-1.5">
          <span className="font-display font-bold text-lg sm:text-[19px] tracking-[-0.03em] text-[var(--ds-heading)]">
            {BRAND.short}{" "}
            <span className="font-semibold text-[var(--ds-primary-text,var(--ds-primary))]">
              Academy
            </span>
          </span>
          {showBadge && (
            <span className="hidden min-[400px]:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-sans font-semibold tracking-wide bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text,var(--ds-primary))] border border-[var(--ds-border)]">
              {badgeText}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
