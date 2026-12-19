"use client"

import React, { forwardRef, useState } from "react"
import { cn } from "@/lib/utils"

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl"
export type AvatarColor = "sapphire" | "navy" | "obsidian" | "slate"

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
  alt?: string
  initials?: string
  size?: AvatarSize
  color?: AvatarColor
}

/**
 * ============================================================================
 * ASCI ACADEMY AVATAR
 * ============================================================================
 * Authentic, restrained engineer monograms & portraits.
 * - Strict palette: Sapphire (#0D6EFD), Navy (#1C49C2), Obsidian (#0B0E14), Slate (#334155).
 * - Sizes: xs (24px), sm (32px), md (40px), lg (48px), xl (56px).
 * - Fallback to clean 2-letter uppercase initials on image error.
 */
export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      initials,
      size = "md",
      color = "navy",
      className,
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = useState(false)

    const sizeStyles: Record<AvatarSize, { box: string; text: string }> = {
      xs: { box: "w-6 h-6", text: "text-[9px]" },
      sm: { box: "w-8 h-8", text: "text-[11px]" },
      md: { box: "w-10 h-10", text: "text-[13px]" },
      lg: { box: "w-12 h-12", text: "text-[15px]" },
      xl: { box: "w-14 h-14", text: "text-[17px]" },
    }

    const colorStyles: Record<AvatarColor, string> = {
      sapphire: "bg-action-sapphire text-white border-action-sapphire/40",
      navy: "bg-brand-sapphire text-white border-brand-sapphire/40",
      obsidian: "bg-obsidian dark:bg-[#18212F] text-pearl border-pearl-border/20 dark:border-obsidian-border",
      slate: "bg-[#334155] text-white border-[#475569]",
    }

    const hasValidImage = src && !imageError

    return (
      <div
        ref={ref}
        role="img"
        aria-label={alt || initials || "User avatar"}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full shrink-0 font-mono font-semibold select-none border overflow-hidden",
          sizeStyles[size].box,
          sizeStyles[size].text,
          !hasValidImage && colorStyles[color],
          className
        )}
        {...props}
      >
        {hasValidImage ? (
          <img
            src={src}
            alt={alt || "Avatar"}
            loading="lazy"
            decoding="async"
            width={size === "xs" ? 24 : size === "sm" ? 32 : size === "md" ? 40 : 48}
            height={size === "xs" ? 24 : size === "sm" ? 32 : size === "md" ? 40 : 48}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span>{initials ? initials.slice(0, 2).toUpperCase() : "?"}</span>
        )}
      </div>
    )
  }
)
Avatar.displayName = "Avatar"
