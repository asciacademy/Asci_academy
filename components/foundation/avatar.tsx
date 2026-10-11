"use client"

import React, { forwardRef, useState } from "react"
import { cn } from "@/lib/utils"

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl"
export type AvatarColor = "dark" | "amber" | "sapphire" | "neutral"
export type AvatarStatus = "online" | "live" | "offline"

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
  alt?: string
  initials?: string
  size?: AvatarSize
  color?: AvatarColor
  status?: AvatarStatus
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE AVATAR
 * ============================================================================
 * 
 * Engineering monogram and portrait component.
 * - Semantic accessibility: role="img" with descriptive aria-label
 * - Sizes: xs (24px), sm (32px), md (40px), lg (48px), xl (56px)
 * - Automatic image error recovery to crisp monospace initials
 * - Optional status dot (online / live / offline)
 */
export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      initials,
      size = "md",
      color = "dark",
      status,
      className,
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = useState(false)

    const sizeStyles: Record<AvatarSize, { box: string; text: string; dot: string; pixelSize: number }> = {
      xs: { box: "w-6 h-6", text: "text-[9.5px]", dot: "w-1.5 h-1.5 bottom-0 right-0", pixelSize: 24 },
      sm: { box: "w-8 h-8", text: "text-[11.5px]", dot: "w-2 h-2 bottom-0 right-0", pixelSize: 32 },
      md: { box: "w-10 h-10", text: "text-[13px]", dot: "w-2.5 h-2.5 bottom-0 right-0", pixelSize: 40 },
      lg: { box: "w-12 h-12", text: "text-[15px]", dot: "w-3 h-3 bottom-0.5 right-0.5", pixelSize: 48 },
      xl: { box: "w-14 h-14", text: "text-[17px]", dot: "w-3.5 h-3.5 bottom-0.5 right-0.5", pixelSize: 56 },
    }

    const colorStyles: Record<AvatarColor, string> = {
      dark: "bg-[#151515] text-[#FDFDFC] border-[#262626]",
      amber: "bg-[#F59E0B]/15 text-[#D97706] dark:text-[#F59E0B] border-[#F59E0B]/30",
      sapphire: "bg-[#0073E6]/15 text-[#0073E6] border-[#0073E6]/30",
      neutral: "bg-[#F7F7F5] dark:bg-[#181818] text-[#151515] dark:text-[#EDEDED] border-[#E7E7E3] dark:border-[#262626]",
    }

    const statusDotStyles: Record<AvatarStatus, string> = {
      online: "bg-[#0073E6] ring-2 ring-white dark:ring-[#111111]",
      live: "bg-[#F59E0B] ring-2 ring-white dark:ring-[#111111] animate-pulse motion-reduce:animate-none",
      offline: "bg-[#8A8A8A] ring-2 ring-white dark:ring-[#111111]",
    }

    const hasValidImage = src && !imageError
    const displayInitials = initials ? initials.slice(0, 2).toUpperCase() : "?"

    return (
      <div className="relative inline-flex shrink-0">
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
              width={sizeStyles[size].pixelSize}
              height={sizeStyles[size].pixelSize}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span>{displayInitials}</span>
          )}
        </div>

        {status && (
          <span
            className={cn(
              "absolute rounded-full shrink-0",
              sizeStyles[size].dot,
              statusDotStyles[status]
            )}
            aria-label={`Status: ${status}`}
          />
        )}
      </div>
    )
  }
)
Avatar.displayName = "Avatar"
