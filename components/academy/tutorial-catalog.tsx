"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, GraduationCap, Search, X, Sparkles } from "lucide-react"
import type { LanguageTrack } from "@/lib/academy/catalog"
import { filterTutorialLanguages, type TutorialCategory } from "@/lib/academy/tutorials-search"
import { AcademyCardMeta, AcademyState } from "./academy-primitives"

const categories: { value: TutorialCategory; label: string }[] = [
  { value: "all", label: "All tracks" },
  { value: "language", label: "Programming" },
  { value: "web", label: "Web development" },
  { value: "tool", label: "Data & tools" },
]

export function TutorialCatalog({ languages }: { languages: LanguageTrack[] }) {
  const id = useId()
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<TutorialCategory>("all")
  const results = filterTutorialLanguages(languages, query, category)

  return (
    <section aria-labelledby={`${id}-heading`} className="space-y-6">
      {/* Search & Category Filter Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E6E6E3] bg-white p-5 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id={`${id}-heading`} className="text-lg font-bold text-[#171717] dark:text-white">
              Find your starting point
            </h2>
            <p className="mt-0.5 text-xs text-[#667085] dark:text-[#A7B0BF]">
              Explore syntax tutorials and their corresponding full-length engineering courses.
            </p>
          </div>
          <div className="relative w-full sm:max-w-md">
            <label htmlFor={`${id}-search`} className="sr-only">
              Search languages and topics
            </label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#8C95A6]" />
            <input
              id={`${id}-search`}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search languages or topics…"
              autoComplete="off"
              enterKeyHint="search"
              className="min-h-11 w-full rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] py-2.5 pl-10 pr-11 text-sm text-[#171717] outline-none transition-colors focus:border-[#F05A00] focus:ring-1 focus:ring-[#F05A00] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-1 top-0.5 flex h-10 w-10 touch-manipulation items-center justify-center rounded-lg text-[#667085] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-[#F05A00] dark:text-[#A7B0BF] dark:hover:text-white"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div role="group" aria-label="Tutorial category" className="flex flex-wrap gap-2 border-t border-[#E6E6E3] pt-4 dark:border-[#232D3F]">
          {categories.map((item) => {
            const isSelected = category === item.value
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setCategory(item.value)}
                className={`min-h-10 touch-manipulation rounded-xl px-4 py-2 text-xs font-semibold transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00] ${
                  isSelected
                    ? "bg-[#171717] text-white shadow-xs dark:bg-[#F05A00] dark:text-white"
                    : "border border-[#E6E6E3] bg-[#FAFAF8] text-[#667085] hover:border-[#D0D0CB] hover:bg-white hover:text-[#171717] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF] dark:hover:bg-[#1A2230] dark:hover:text-white"
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <p role="status" aria-live="polite" className="text-xs font-medium text-[#667085] dark:text-[#A7B0BF]">
        {results.length} {results.length === 1 ? "track" : "tracks"}
        {query.trim() ? ` matching “${query.trim()}”` : " available in ASCI Academy"}
      </p>

      {/* Grid of Tracks */}
      {results.length === 0 ? (
        <AcademyState
          variant="empty"
          title="No tracks match those filters"
          message="Try a language name like Python or Rust, or a topic like memory, pointers, or async."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setCategory("all")
              }}
              className="inline-flex min-h-11 touch-manipulation items-center justify-center rounded-xl bg-[#F05A00] px-5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#D94F00] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#F05A00] focus-visible:ring-offset-2"
            >
              Reset filters
            </button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((language) => {
            const visibleTopics = language.topics.slice(0, 5)
            const remainingCount = language.topics.length - visibleTopics.length

            return (
              <article
                key={language.slug}
                className="group flex flex-col justify-between rounded-2xl border border-[#E6E6E3] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D0D0CB] hover:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.06)] dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]"
              >
                <div>
                  {/* Top Bar with Badge & Category */}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="flex size-11 items-center justify-center rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] px-2 font-mono text-sm font-extrabold shadow-xs dark:border-[#232D3F] dark:bg-[#0B0E14]"
                      style={{ color: language.color }}
                      aria-hidden="true"
                    >
                      {language.shortLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-[#E6E6E3] bg-[#FAFAF8] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#667085] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF]">
                        Foundational
                      </span>
                      {language.courseHref && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#FED7AA] bg-[#FFF2EB] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#F05A00] dark:border-[#F05A00]/30 dark:bg-[#F05A00]/10 dark:text-[#FF9B6A]">
                          <GraduationCap className="size-3" aria-hidden="true" />
                          Full Course
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#171717] group-hover:text-[#F05A00] transition-colors dark:text-white">
                    <Link
                      href={language.tutorialHref}
                      className="inline-flex min-h-10 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00]"
                    >
                      {language.name}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-[#667085] dark:text-[#A7B0BF]">
                    {language.description}
                  </p>

                  {/* Expanded Topics Tags */}
                  <ul aria-label={`${language.name} topics`} className="mt-4 flex flex-wrap gap-1.5">
                    {visibleTopics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-md border border-[#E6E6E3] bg-[#FAFAF8] px-2 py-0.5 font-mono text-[11px] text-[#171717] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF]"
                      >
                        {topic}
                      </li>
                    ))}
                    {remainingCount > 0 && (
                      <li className="rounded-md border border-dashed border-[#E6E6E3] bg-transparent px-2 py-0.5 font-mono text-[11px] text-[#8C95A6] dark:border-[#232D3F] dark:text-[#667085]">
                        +{remainingCount} more
                      </li>
                    )}
                  </ul>
                </div>

                {/* Footer with Metadata & Dual Actions */}
                <div className="mt-6 border-t border-[#E6E6E3] pt-4 dark:border-[#232D3F]">
                  <AcademyCardMeta className="mb-3.5">
                    <span className="flex items-center gap-1.5 text-xs">
                      <BookOpen aria-hidden="true" className="size-3.5 text-[#F05A00]" />
                      {language.lessonCount} lessons · {language.exampleCount} explained examples
                    </span>
                  </AcademyCardMeta>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={language.tutorialHref}
                      className="inline-flex min-h-10 flex-1 items-center justify-between rounded-xl bg-[#F05A00] px-3.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#D94F00] active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]"
                    >
                      <span>Learn {language.name}</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>

                    {language.courseHref && (
                      <Link
                        href={language.courseHref}
                        title={`Explore full ${language.name} career course`}
                        className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] px-3 text-xs font-semibold text-[#171717] transition-colors hover:border-[#D0D0CB] hover:text-[#F05A00] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white dark:hover:text-[#FF9B6A]"
                      >
                        <GraduationCap className="mr-1 size-3.5 text-[#F05A00]" aria-hidden="true" />
                        Course
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
