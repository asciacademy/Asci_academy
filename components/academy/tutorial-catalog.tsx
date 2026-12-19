"use client"

import { useId } from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { ArrowRight, BookOpen, Clock, Search, X } from "lucide-react"
import type { LanguageTrack } from "@/lib/academy/catalog"
import { filterTutorialLanguages, type TutorialCategory } from "@/lib/academy/tutorials-search"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/ui/empty-state"

export interface TutorialCatalogLanguage extends LanguageTrack {
  totalMinutes?: number
  level?: "beginner"
  access?: "free"
}

const CATEGORIES: { value: TutorialCategory; label: string }[] = [
  { value: "all", label: "All tracks" },
  { value: "language", label: "Programming" },
  { value: "web", label: "Web" },
  { value: "tool", label: "Data & tools" },
]

const LENGTHS: { value: "all" | "short" | "medium" | "long"; label: string }[] = [
  { value: "all", label: "Any length" },
  { value: "short", label: "≤ 20 min" },
  { value: "medium", label: "21–40 min" },
  { value: "long", label: "40+ min" },
]

const LEVELS: { value: "all" | "beginner"; label: string }[] = [
  { value: "all", label: "Any level" },
  { value: "beginner", label: "Beginner" },
]

const ACCESS: { value: "all" | "free"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "free", label: "Free" },
]

export function TutorialCatalog({ languages }: { languages: TutorialCatalogLanguage[] }) {
  const id = useId()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const query = searchParams.get("q") ?? ""
  const rawCategory = searchParams.get("category") ?? "all"
  const category: TutorialCategory = CATEGORIES.some((c) => c.value === rawCategory)
    ? (rawCategory as TutorialCategory)
    : "all"
  const rawLength = searchParams.get("length") ?? "all"
  const length = LENGTHS.some((l) => l.value === rawLength)
    ? (rawLength as "all" | "short" | "medium" | "long")
    : "all"
  const rawLevel = searchParams.get("level") ?? "all"
  const level = rawLevel === "beginner" ? "beginner" : "all"
  const rawAccess = searchParams.get("access") ?? "all"
  const access = rawAccess === "free" ? "free" : "all"

  const updateParams = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString())
    Object.entries(patch).forEach(([key, value]) => {
      if (!value || value === "all") next.delete(key)
      else next.set(key, value)
    })
    const qs = next.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  const baseMatches = filterTutorialLanguages(languages, query, category) as TutorialCatalogLanguage[]
  const results = baseMatches.filter((lang) => {
    const mins = lang.totalMinutes ?? 0
    if (length === "short" && mins > 20) return false
    if (length === "medium" && (mins < 21 || mins > 40)) return false
    if (length === "long" && mins <= 40) return false
    if (level !== "all" && (lang.level ?? "beginner") !== level) return false
    if (access !== "all" && (lang.access ?? "free") !== access) return false
    return true
  })

  const hasActiveFilters = Boolean(
    query.trim() || category !== "all" || length !== "all" || level !== "all" || access !== "all"
  )

  const chip = (active: boolean) =>
    `min-h-9 cursor-pointer rounded-full border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)] ${
      active
        ? "border-[var(--ds-primary)] bg-[var(--ds-primary)] text-white shadow-[0_2px_8px_-2px_rgba(0,115,230,0.4)]"
        : "border-[var(--ds-border)] bg-[var(--ds-canvas)] text-[var(--ds-text-muted)] hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-heading)]"
    }`

  return (
    <section aria-labelledby={`${id}-heading`} className="space-y-6">
      <div className="space-y-4 rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4 shadow-[var(--ds-shadow-sm)] sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id={`${id}-heading`} className="text-base font-semibold text-[var(--ds-text)]">
              Find a tutorial track
            </h2>
            <p className="text-xs text-[var(--ds-text-muted)]">
              Filters stay in the URL so you can bookmark or share any filtered view.
            </p>
          </div>
          <div className="relative w-full sm:max-w-sm">
            <label htmlFor={`${id}-search`} className="sr-only">
              Search languages and topics
            </label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[var(--ds-text-muted)]" />
            <input
              id={`${id}-search`}
              type="search"
              value={query}
              onChange={(event) => updateParams({ q: event.target.value || null })}
              placeholder="Search Python, pointers, async…"
              autoComplete="off"
              className="min-h-11 w-full rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] py-2 pl-9 pr-10 text-sm text-[var(--ds-text)] outline-none placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-primary)] focus:ring-2 focus:ring-[var(--ds-focus-ring)]/20"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => updateParams({ q: null })}
                className="absolute right-1 top-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--ds-radius-sm)] text-[var(--ds-text-muted)] hover:text-[var(--ds-text)]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-4 border-t border-[var(--ds-border)] pt-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--ds-text-muted)]">Category</p>
            <div role="group" aria-label="Tutorial category" className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={category === item.value}
                  onClick={() => updateParams({ category: item.value })}
                  className={chip(category === item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--ds-text-muted)]">Level</p>
            <div role="group" aria-label="Tutorial level" className="flex flex-wrap gap-1.5">
              {LEVELS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={level === item.value}
                  onClick={() => updateParams({ level: item.value })}
                  className={chip(level === item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--ds-text-muted)]">Length</p>
            <div role="group" aria-label="Tutorial length" className="flex flex-wrap gap-1.5">
              {LENGTHS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={length === item.value}
                  onClick={() => updateParams({ length: item.value })}
                  className={chip(length === item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--ds-text-muted)]">Access</p>
            <div role="group" aria-label="Tutorial access" className="flex flex-wrap gap-1.5">
              {ACCESS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={access === item.value}
                  onClick={() => updateParams({ access: item.value })}
                  className={chip(access === item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ds-text-muted)]">
        <p role="status" aria-live="polite">
          {results.length} {results.length === 1 ? "track" : "tracks"}
          {query.trim() ? ` matching “${query.trim()}”` : " available"}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => router.replace(pathname, { scroll: false })}
            className="inline-flex items-center gap-1 font-semibold text-[var(--ds-primary)] hover:underline"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <EmptyState
          title="No tutorial tracks match those filters"
          description="Try clearing your search keyword or selecting a broader length/category."
          action={{
            label: "Reset filters",
            onClick: () => router.replace(pathname, { scroll: false }),
          }}
        />
      ) : (
        <div className="divide-y divide-[var(--ds-border)] rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
          {results.map((language) => (
            <article
              key={language.slug}
              className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[var(--ds-canvas)] sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="inline-flex min-h-8 min-w-10 items-center justify-center rounded-[var(--ds-radius-sm)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] px-2 font-mono text-xs font-bold"
                    style={{ color: language.color }}
                    aria-hidden="true"
                  >
                    {language.shortLabel}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--ds-text)]">
                    <Link
                      href={language.tutorialHref}
                      className="hover:text-[var(--ds-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                    >
                      {language.name}
                    </Link>
                  </h3>
                  <Badge variant="success">Free</Badge>
                  <Badge variant="outline">Beginner</Badge>
                </div>

                <p className="max-w-[66ch] text-sm leading-6 text-[var(--ds-text-muted)]">
                  {language.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ds-text-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {language.lessonCount} lessons · {language.exampleCount} examples
                  </span>
                  {(language.totalMinutes ?? 0) > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      About {language.totalMinutes} min
                    </span>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Link
                  href={language.tutorialHref}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-4 text-xs font-semibold text-[var(--ds-primary-fg)] transition-colors hover:bg-[var(--ds-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus-ring)]"
                >
                  Start {language.name}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                {language.courseHref && (
                  <Link
                    href={language.courseHref}
                    className="inline-flex min-h-10 items-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3.5 text-xs font-semibold text-[var(--ds-text)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"
                  >
                    Course
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
