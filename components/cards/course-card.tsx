"use client"

import Link from "next/link"
import { Bookmark, ArrowRight } from "lucide-react"
import { useWishlist } from "@/lib/user-learning-store"
import { BrandIcon } from "@/components/ui/brand-icon"

export interface CourseCardProps {
  id: string
  slug: string
  title: string
  description?: string
  category?: string
  skills?: string[]
  level?: "Beginner" | "Intermediate" | "Advanced" | string
  duration?: string
  lessonsCount?: number
  projectsCount?: number
  hasCertificate?: boolean
  thumbnail?: string
  enrolled?: boolean
  progress?: number
  variant?: "card" | "row"
}

export function detectTechIcon(slugOrTitle: string, category: string = ""): string {
  const text = `${slugOrTitle} ${category}`.toLowerCase()
  
  // Specific languages & tools (order matters: e.g. javascript before java, c++ before c)
  if (text.includes("python")) return "python"
  if (text.includes("react") || text.includes("nextjs") || text.includes("next.js")) {
    return text.includes("next") ? "nextjs" : "react"
  }
  if (text.includes("javascript") || text.includes("js ") || text.endsWith("js") || text.includes("vanilla js")) return "javascript"
  if (text.includes("typescript") || text.includes("ts ") || text.endsWith("ts")) return "typescript"
  if (text.includes("node")) return "nodejs"
  if (text.includes("rust")) return "rust"
  if (text.includes("golang") || /\bgo\b/.test(text)) return "go"
  if (text.includes("c++") || text.includes("cpp")) return "cpp"
  if (/\bc\b/.test(text) || text.includes("c-prog") || text.includes("c prog") || text.includes("c lang") || text.startsWith("c-")) return "c"
  if (text.includes("java") && !text.includes("javascript")) return "java"
  if (text.includes("html") || text.includes("html5")) return "html"
  if (text.includes("css") || text.includes("css3") || text.includes("tailwind")) return "css"
  if (text.includes("git") || text.includes("github")) return text.includes("github") ? "github" : "git"
  if (text.includes("linux") || text.includes("bash") || text.includes("shell") || text.includes("unix")) return "linux"
  if (text.includes("docker") || text.includes("container")) return "docker"
  if (text.includes("kubernetes") || text.includes("k8s")) return "kubernetes"
  if (text.includes("devops") || text.includes("ci/cd") || text.includes("pipeline")) return "devops"
  if (text.includes("aws")) return "aws"
  if (text.includes("azure")) return "azure"
  if (text.includes("gcp") || text.includes("google cloud")) return "gcp"
  if (text.includes("cloud")) return "cloud"
  if (text.includes("cyber") || text.includes("security") || text.includes("pentest") || text.includes("hacker") || text.includes("hacking") || text.includes("infosec") || text.includes("cs50-cybersecurity")) return "cybersecurity"
  if (text.includes("data-science") || text.includes("data science") || text.includes("analytics") || text.includes("data-driven") || text.includes("probability") || text.includes("visualization")) return "data-science"
  if (text.includes("machine learning") || text.includes("ml ") || text.includes("deep learning") || text.includes("deeplearning")) return "machine-learning"
  if (text.includes("tensorflow")) return "tensorflow"
  if (text.includes("pytorch")) return "pytorch"
  if (text.includes("sql") || text.includes("postgres") || text.includes("database")) return "postgresql"
  if (text.includes("mongo")) return "mongodb"
  if (text.includes("redis")) return "redis"
  if (text.includes("kafka")) return "kafka"
  if (text.includes("ai") || text.includes("llm") || text.includes("agent") || text.includes("gpt") || text.includes("openai")) return "openai"
  if (text.includes("system") || text.includes("architecture")) return "system-design"
  if (text.includes("dsa") || text.includes("algorithm") || text.includes("leetcode")) return "algorithm"
  if (text.includes("web") || text.includes("frontend") || text.includes("front-end")) return "webdev"
  if (text.includes("mobile") || text.includes("android") || text.includes("ios") || text.includes("flutter")) return "mobile"
  
  // Category-based fallback
  const cat = category.toLowerCase()
  if (cat.includes("security") || cat.includes("cyber")) return "cybersecurity"
  if (cat.includes("data") || cat.includes("analytics")) return "data-science"
  if (cat.includes("web") || cat.includes("frontend")) return "webdev"
  if (cat.includes("cloud") || cat.includes("devops")) return "devops"
  if (cat.includes("backend") || cat.includes("programming") || cat.includes("engineering")) return "code"

  // Standard safe code symbol instead of corporate ASCI logo
  return "code"
}

/**
 * Universal CourseCard
 * Strictly adheres to Phase 4 Course Card Specification:
 * - Small visual identity (BrandIcon)
 * - Course Title
 * - Skills tags
 * - Level · Duration · Lesson Count · Certificate
 * - Action: [View Course] / If enrolled: Progress bar + [Continue]
 * - No oversized thumbnails, no fake ratings, no fake student counts.
 */
export function CourseCard({
  id,
  slug,
  title,
  description,
  category = "Engineering",
  skills = [],
  level = "Beginner",
  duration = "6 Weeks",
  lessonsCount = 24,
  projectsCount = 3,
  hasCertificate = true,
  enrolled = false,
  progress = 0,
  variant = "card",
}: CourseCardProps) {
  const { isSaved, toggle } = useWishlist()
  const saved = isSaved(slug || id)
  const href = slug.startsWith("/programs") || slug.startsWith("/courses") ? slug : `/courses/${slug}`
  const iconName = detectTechIcon(slug || title, category)

  // Clean metadata line with duration, lessons count, level, certificate
  const metaLine = `${duration} · ${lessonsCount} Lessons · ${level} · ${hasCertificate ? "Certificate" : "Guided Project"}`

  // Row layout for dense lists
  if (variant === "row") {
    return (
      <div className="group flex items-center justify-between gap-4 p-3.5 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/20 transition-all">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-secondary/80 border border-border flex items-center justify-center shrink-0">
            <BrandIcon name={iconName} size={22} />
          </div>
          <div className="min-w-0">
            <Link
              href={href}
              className="font-semibold text-xs sm:text-sm text-foreground hover:text-primary transition-colors truncate block"
            >
              {title}
            </Link>
            <p className="text-[11px] text-muted-foreground truncate mt-0.5">{metaLine}</p>
            {skills && skills.length > 0 && (
              <div className="flex items-center gap-1 pt-1 flex-wrap">
                {skills.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-secondary text-muted-foreground border border-border/50"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {enrolled && (
            <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="font-semibold text-primary">{progress}% Complete</span>
              <div className="w-14 h-1.5 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          <Link
            href={enrolled ? `${href}/learn` : href}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-[var(--primary-hover,#005CB8)] text-xs font-semibold transition-all"
          >
            <span>{enrolled ? "Continue" : "View Course"}</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    )
  }

  // Standard Compact Card Layout (No oversized thumbnails)
  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:border-primary/50">
      <div className="space-y-2.5">
        {/* Top: Small Visual Identity + Bookmark */}
        <div className="flex items-start justify-between gap-2">
          <div className="w-9 h-9 rounded-2xl bg-secondary/80 border border-border flex items-center justify-center shrink-0">
            <BrandIcon name={iconName} size={20} />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggle({
                courseSlug: slug || id,
                title,
                category,
                level,
                duration,
                desc: description,
                playerUrl: href,
              })
            }}
            aria-label={saved ? "Remove from saved" : "Save course"}
            className="text-muted-foreground hover:text-primary transition-colors p-1 rounded-md cursor-pointer"
          >
            <Bookmark className={`h-4 w-4 ${saved ? "fill-primary text-primary" : ""}`} />
          </button>
        </div>

        {/* Title */}
        <Link href={href} className="block group-hover:text-primary transition-colors">
          <h3 className="font-semibold text-xs sm:text-sm text-foreground tracking-tight leading-snug line-clamp-1">
            {title}
          </h3>
        </Link>

        {/* Skills Chips */}
        {skills && skills.length > 0 && (
          <div className="flex flex-wrap items-center gap-1">
            {skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-secondary text-muted-foreground border border-border/60"
              >
                {skill}
              </span>
            ))}
            {skills.length > 3 && (
              <span className="text-[9px] font-mono text-muted-foreground">
                +{skills.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Short Description */}
        {description && (
          <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
            {description}
          </p>
        )}

        {/* If Enrolled: Progress bar */}
        {enrolled && (
          <div className="space-y-1 pt-1">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold text-primary">{progress}% Complete</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300 rounded-full"
                style={{ width: `${Math.max(5, progress)}%` }}
              />
            </div>
          </div>
        )}

        {/* Metadata Line */}
        <div className="text-[10px] font-mono text-muted-foreground pt-1.5 border-t border-border/60">
          {metaLine}
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-3 pt-2.5 border-t border-border/60">
        <Link
          href={enrolled ? `${href}/learn` : href}
          className="inline-flex items-center justify-center w-full gap-1.5 py-2 rounded-full bg-primary text-primary-foreground hover:bg-[var(--primary-hover,#005CB8)] text-xs font-semibold transition-all active:scale-[0.98]"
        >
          <span>{enrolled ? "Continue" : "View Course"}</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  )
}
