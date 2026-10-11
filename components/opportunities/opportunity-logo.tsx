"use client"

import React, { useState } from "react"
import { BrandIcon } from "@/components/ui/brand-icon"

/**
 * Normalizes and sanitizes organization/host names.
 * Replaces deprecated/internal references like "ASCI Institute & Labs" with "ASCI Academy".
 */
export function cleanOrganizerName(name?: string | null): string {
  if (!name) return "Tech Partner"
  const trimmed = name.trim()
  if (/asci institute & labs/i.test(trimmed)) return "ASCI Academy"
  if (/asci institute & zerodha tech/i.test(trimmed)) return "Zerodha Tech"
  if (/zerodha tech & asci institute/i.test(trimmed)) return "Zerodha Tech"
  if (/asci institute/i.test(trimmed)) return "ASCI Academy"
  return trimmed
}

/**
 * Resolves a company/host name, slug, or logo URL into a recognized brand vector in BrandIcon.
 */
export function resolveBrandName(
  name?: string | null,
  slug?: string | null,
  logoUrl?: string | null
): string | null {
  const logoKey = logoUrl && !logoUrl.startsWith("http") && !logoUrl.startsWith("/") ? logoUrl : ""
  const combined = `${name || ""} ${slug || ""} ${logoKey}`.toLowerCase()
  // Check specific partner brands first
  if (combined.includes("google")) return "google"
  if (combined.includes("microsoft")) return "microsoft"
  if (combined.includes("amazon") || combined.includes("aws")) return "aws"
  if (combined.includes("meta") || combined.includes("facebook")) return "meta"
  if (combined.includes("apple")) return "apple"
  if (combined.includes("adobe")) return "adobe"
  if (combined.includes("razorpay")) return "razorpay"
  if (combined.includes("zerodha")) return "zerodha"
  if (combined.includes("flipkart")) return "flipkart"
  if (combined.includes("swiggy")) return "swiggy"
  if (combined.includes("zomato")) return "zomato"
  if (combined.includes("nvidia")) return "nvidia"
  if (combined.includes("oracle")) return "oracle"
  if (combined.includes("stripe")) return "stripe"
  if (combined.includes("atlassian")) return "atlassian"
  if (combined.includes("netflix")) return "netflix"
  if (combined.includes("uber")) return "uber"
  if (combined.includes("ibm")) return "ibm"
  if (combined.includes("tcs") || combined.includes("tata")) return "tcs"
  if (combined.includes("infosys")) return "infosys"
  if (combined.includes("wipro")) return "wipro"
  if (combined.includes("openai") || combined.includes("chatgpt")) return "openai"
  if (combined.includes("anthropic") || combined.includes("claude")) return "anthropic"
  if (combined.includes("deepseek")) return "deepseek"
  if (combined.includes("deeplearning")) return "deeplearning"
  if (combined.includes("supabase")) return "supabase"
  if (combined.includes("hackerrank")) return "hackerrank"
  if (combined.includes("leetcode")) return "leetcode"
  if (combined.includes("codeforces")) return "codeforces"
  if (combined.includes("kaggle")) return "kaggle"
  if (combined.includes("unstop")) return "unstop"
  if (combined.includes("devfolio")) return "devfolio"
  if (combined.includes("stanford")) return "stanford"
  if (combined.includes("harvard")) return "harvard"
  if (combined.includes("mit ") || combined.includes("mit/") || combined === "mit") return "mit"
  if (combined.includes("iit")) return "iit"

  // Only assign asci if explicitly an internal ASCI Academy event/course
  if (combined.includes("asci academy") || combined.includes("asci-academy")) return "asci"
  return null
}

export interface OpportunityLogoProps {
  name?: string | null
  slug?: string | null
  logoUrl?: string | null
  size?: number
  className?: string
}

/**
 * Standardized, crisp company/host logo component for Opportunity cards.
 * Uses official vector SVGs for tech brands, clean scaled images for others,
 * and elegant monogram fallbacks.
 */
export function OpportunityLogo({
  name,
  slug,
  logoUrl,
  size = 22,
  className = "",
}: OpportunityLogoProps) {
  const [imageError, setImageError] = useState(false)
  const brand = resolveBrandName(name, slug, logoUrl)
  const cleanName = cleanOrganizerName(name)

  // 1. If valid explicit image URL provided and no load failure (and not generic asci-logo.png)
  if (logoUrl && !imageError && !logoUrl.includes("asci-logo.png")) {
    return (
      <div className={`relative flex items-center justify-center shrink-0 overflow-hidden ${className}`}>
        <img
          src={logoUrl}
          alt={cleanName}
          className="h-full w-full object-contain p-1"
          loading="lazy"
          onError={() => setImageError(true)}
        />
      </div>
    )
  }

  // 2. Prioritize official vector brand icons (sharp, vector-perfect, responsive)
  if (brand) {
    return (
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <BrandIcon name={brand} size={size} />
      </div>
    )
  }

  // 3. Fallback: clean stylized BrandIcon initials badge
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <BrandIcon name={cleanName} size={size} />
    </div>
  )
}
