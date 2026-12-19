"use client"

import React, { useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Search } from "lucide-react"
import type { LEARNING_LANGUAGES } from "@/lib/academy/catalog"

export type LandingLanguage = Pick<(typeof LEARNING_LANGUAGES)[number], "slug" | "name" | "shortLabel" | "category" | "tutorialHref" | "lessonCount">

export function filterLandingLanguages(languages: readonly LandingLanguage[], query: string) {
  const term = query.trim().toLocaleLowerCase()
  if (!term) return languages
  return languages.filter((language) => [language.name, language.slug, language.shortLabel, language.category].some((value) => value.toLocaleLowerCase().includes(term)))
}

export function LandingLanguageBrowser({ languages }: { languages: readonly LandingLanguage[] }) {
  const [query, setQuery] = useState("")
  const searchRef = useRef<HTMLInputElement>(null)
  const filtered = filterLandingLanguages(languages, query)

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-md">
          <label htmlFor="landing-language-search" className="sr-only">
            Search languages and technologies
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#8C95A6]"
          />
          <input
            ref={searchRef}
            id="landing-language-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-controls="landing-language-results"
            placeholder="Find a language or technology..."
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white pl-10 pr-4 text-sm text-[#0F172A] placeholder:text-[#8C95A6] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all focus:border-[#0D6EFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]/20 dark:border-[#232D3F] dark:bg-[#111722] dark:text-white dark:placeholder:text-[#667085]"
          />
        </div>
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="font-mono text-xs text-[#667085] tabular-nums dark:text-[#A7B0BF]"
        >
          {query.trim()
            ? `${filtered.length} of ${languages.length} languages & technologies`
            : `${languages.length} languages & technologies`}
        </p>
      </div>
      <div id="landing-language-results">
        {filtered.length ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            {filtered.map((language) => (
              <li key={language.slug} className="min-w-0">
                <Link
                  href={language.tutorialHref}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]/50 dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]"
                >
                  <div>
                    <span className="mb-3.5 flex items-start justify-between gap-1">
                      <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F5F9FF] font-mono text-xs font-bold text-[#0F172A] transition-colors group-hover:border-[#0D6EFD]/40 group-hover:text-[#0D6EFD] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white"
                      >
                        {language.shortLabel}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-[#8C95A6] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D6EFD]"
                      />
                    </span>
                    <h3 className="break-words text-sm font-bold text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white">
                      {language.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#667085] dark:text-[#A7B0BF]">
                      {language.lessonCount} {language.lessonCount === 1 ? "lesson" : "lessons"}
                    </p>
                  </div>
                  <span className="mt-3.5 inline-flex items-center text-xs font-semibold text-[#0F172A] transition-colors group-hover:text-[#0D6EFD] dark:text-white dark:group-hover:text-[#60A5FA]">
                    Open tutorial
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#E2E8F0] bg-[#F5F9FF] p-8 text-center dark:border-[#232D3F] dark:bg-[#111722]">
            <p className="font-semibold text-[#0F172A] dark:text-white">No matching language found.</p>
            <p className="mt-2 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
              Try a language name like Python, TypeScript, or Go, or clear the search to browse all available tracks.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("")
                searchRef.current?.focus()
              }}
              className="mt-4 inline-flex min-h-10 items-center justify-center rounded-xl bg-white px-4 text-xs font-semibold text-[#0F172A] border border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F5F9FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]/50 dark:border-[#232D3F] dark:bg-[#111722] dark:text-white"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
