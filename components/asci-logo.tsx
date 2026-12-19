import React from "react"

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
        className="relative shrink-0 flex items-center justify-center rounded-xl border-2 border-[#0F172A] bg-[#0D6EFD] text-white shadow-[2px_2px_0_0_#FDE047]"
        style={{ width: pixelSize, height: pixelSize }}
      >
        <svg viewBox="0 0 24 24" fill="none" className="w-[58%] h-[58%]" aria-hidden="true">
          <path
            d="M8 7L3.5 12L8 17M16 7L20.5 12L16 17M13.5 5.5L10.5 18.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex items-center gap-1.5">
          <span className="font-display font-bold text-lg sm:text-[19px] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            ASCI <span className="text-[#0D6EFD] font-semibold">Academy</span>
          </span>
          {showBadge && (
            <span className="hidden min-[400px]:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-sans font-semibold tracking-wide uppercase bg-[#FEF9C3] text-[#0F172A] border border-[#FACC15]">
              {badgeText}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
