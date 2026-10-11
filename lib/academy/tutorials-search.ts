import type { LanguageTrack } from "./catalog"

export type TutorialCategory = "all" | LanguageTrack["category"]

/** Type-only catalog import keeps all lesson bodies out of the search client. */
export function filterTutorialLanguages(languages: LanguageTrack[], query: string, category: TutorialCategory = "all"): LanguageTrack[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return languages.filter((language) => {
    if (category !== "all" && language.category !== category) return false
    const text = [language.slug, language.name, language.shortLabel, language.description, ...language.topics].join(" ").toLowerCase()
    return terms.every((term) => text.includes(term))
  })
}
