import Link from "next/link"
import { ArrowRight, BookOpen, Search } from "lucide-react"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { filterPracticeExercises, PRACTICE_EXERCISES, PRACTICE_TOPICS } from "@/lib/academy/practice"
import { AcademyCardMeta, AcademyPageHeader, AcademyState } from "./academy-primitives"

export interface PracticeFilters { query?: string; language?: string; difficulty?: string; topic?: string; status?: string }

export function PracticeCatalog({ filters }: { filters: PracticeFilters }) {
  const exercises = filterPracticeExercises(filters)
  const selectedLanguage = LEARNING_LANGUAGES.find(language => language.slug === filters.language)
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00]"
  const fieldClass = `mt-2 min-h-11 w-full rounded-xl border border-[#E6E6E3] bg-white px-3.5 text-base text-[#171717] transition-colors focus:border-[#F05A00] focus:outline-none dark:border-[#232D3F] dark:bg-[#111722] dark:text-white ${focus}`
  return (
    <div className="mx-auto max-w-[1240px] space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <AcademyPageHeader
        className="max-w-4xl"
        eyebrow="Learn by doing"
        title="A little practice. A clearer understanding."
        description="Start with a small challenge, try an idea, and learn from the result. JavaScript exercises run locally against real tests. Other languages use clearly labeled output predictions and self-checks."
      >
        <AcademyCardMeta>{PRACTICE_EXERCISES.length} available exercises · No account needed to practice</AcademyCardMeta>
      </AcademyPageHeader>

      <section id="programming-languages" className="scroll-mt-24 space-y-4" aria-labelledby="practice-language-heading">
        <h2 id="practice-language-heading" className="text-xl font-bold text-[#171717] dark:text-white">Practice by language</h2>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/practice#programming-languages"
            aria-current={!filters.language ? "page" : undefined}
            className="rounded-xl border border-[#E6E6E3] bg-white px-4 py-2.5 text-sm font-medium text-[#667085] transition-all hover:border-[#D0D0CB] hover:text-[#171717] aria-[current=page]:border-[#F05A00] aria-[current=page]:bg-[#FFF2EB] aria-[current=page]:text-[#F05A00] aria-[current=page]:font-semibold dark:border-[#232D3F] dark:bg-[#111722] dark:aria-[current=page]:bg-[#F05A00]/20 dark:aria-[current=page]:text-[#FF9B6A]"
          >
            All languages
          </Link>
          {LEARNING_LANGUAGES.map(language => (
            <Link
              key={language.slug}
              href={`${language.practiceHref}#programming-languages`}
              aria-current={filters.language === language.slug ? "page" : undefined}
              className="rounded-xl border border-[#E6E6E3] bg-white px-4 py-2.5 text-sm font-medium text-[#667085] transition-all hover:border-[#D0D0CB] hover:text-[#171717] aria-[current=page]:border-[#F05A00] aria-[current=page]:bg-[#FFF2EB] aria-[current=page]:text-[#F05A00] aria-[current=page]:font-semibold dark:border-[#232D3F] dark:bg-[#111722] dark:aria-[current=page]:bg-[#F05A00]/20 dark:aria-[current=page]:text-[#FF9B6A]"
            >
              {language.name} <span className="ml-1 text-xs text-[#8C95A6] font-mono dark:text-[#667085]">{PRACTICE_EXERCISES.filter(exercise => exercise.language === language.slug).length}</span>
            </Link>
          ))}
        </div>
      </section>

      <form action="/practice#programming-languages" method="get" className="grid gap-4 rounded-2xl border border-[#E6E6E3] bg-white p-5 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] shadow-sm dark:border-[#232D3F] dark:bg-[#111722]">
        <label className="text-sm font-medium text-[#171717] dark:text-white">Search exercises<input className={fieldClass} type="search" name="query" defaultValue={filters.query} placeholder="Try arrays or greetings" /></label>
        <label className="text-sm font-medium text-[#171717] dark:text-white">Language<select className={fieldClass} name="language" defaultValue={filters.language ?? ""}>
          <option value="">All languages</option>
          {filters.language && !selectedLanguage && <option value={filters.language}>Unknown language</option>}
          {LEARNING_LANGUAGES.map(language => <option key={language.slug} value={language.slug}>{language.name}</option>)}
        </select></label>
        <label className="text-sm font-medium text-[#171717] dark:text-white">Difficulty<select className={fieldClass} name="difficulty" defaultValue={filters.difficulty ?? ""}><option value="">All levels</option>{["Easy", "Medium", "Hard"].map(level => <option key={level}>{level}</option>)}</select></label>
        <label className="text-sm font-medium text-[#171717] dark:text-white">Topic<select className={fieldClass} name="topic" defaultValue={filters.topic ?? ""}><option value="">All topics</option>{PRACTICE_TOPICS.map(topic => <option key={topic}>{topic}</option>)}</select></label>
        <label className="text-sm font-medium text-[#171717] dark:text-white">Status<select className={fieldClass} name="status" defaultValue={filters.status ?? ""}><option value="">All status</option><option value="Solved">Solved</option><option value="Unsolved">Unsolved</option></select></label>
        <button type="submit" className={`inline-flex min-h-11 items-center justify-center gap-2 self-end rounded-xl bg-[#F05A00] px-5 font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94F00] active:scale-[0.98] ${focus}`}><Search className="size-4" aria-hidden="true" />Find</button>
      </form>

      {selectedLanguage && <aside className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#FED7AA] bg-[#FFF2EB]/50 p-5 dark:border-[#F05A00]/30 dark:bg-[#F05A00]/10">
        <p className="text-sm font-medium text-[#171717] dark:text-white">Need a refresher before practicing {selectedLanguage.name}?</p>
        <div className="flex flex-wrap gap-5 text-sm font-semibold text-[#F05A00] dark:text-[#FF9B6A]">
          <Link className="inline-flex items-center gap-2 hover:text-[#D94F00] hover:underline" href={selectedLanguage.tutorialHref}><BookOpen className="size-4" aria-hidden="true" />Read the tutorial</Link>
          {selectedLanguage.courseHref && <Link className="hover:text-[#D94F00] hover:underline" href={selectedLanguage.courseHref}>Explore the course →</Link>}
        </div>
      </aside>}

      <section aria-labelledby="exercise-results-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="exercise-results-heading" className="text-xl font-bold text-[#171717] dark:text-white">{exercises.length} {exercises.length === 1 ? "exercise" : "exercises"}</h2>
          <Link href="/practice#programming-languages" className="py-2 text-sm font-medium text-[#F05A00] hover:text-[#D94F00] hover:underline dark:text-[#FF9B6A]">Clear filters</Link>
        </div>
        {exercises.length === 0 ? (
          <AcademyState variant="empty" title="No exercises match those filters" message="Try a different topic, a broader search, or clear the filters to browse everything available." action={<Link href="/practice#programming-languages" className={`inline-flex min-h-11 items-center rounded-xl bg-[#F05A00] px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#D94F00] ${focus}`}>Clear filters</Link>} />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {exercises.map(exercise => {
              const language = LEARNING_LANGUAGES.find(item => item.slug === exercise.language)
              return (
                <article key={exercise.slug} className="group flex flex-col gap-4 rounded-2xl border border-[#E6E6E3] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#D0D0CB] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.06)] dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]">
                  <AcademyCardMeta>
                    <span className="rounded-md border border-[#E6E6E3] bg-[#FAFAF8] px-2 py-0.5 font-mono text-xs font-semibold text-[#171717] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white">{language?.name ?? exercise.language}</span>
                    <span>{exercise.difficulty} · {exercise.topic}</span>
                  </AcademyCardMeta>
                  <div>
                    <h3 className="text-lg font-bold text-[#171717] dark:text-white"><Link href={`/practice/${exercise.slug}`} className="hover:text-[#F05A00] transition-colors">{exercise.title}</Link></h3>
                    <p className="mt-2 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">{exercise.description}</p>
                  </div>
                  <p className="mt-auto font-mono text-xs font-medium text-[#8C95A6] dark:text-[#667085]">{exercise.mode === "prediction" ? "Self-check · no code execution" : "JavaScript · real browser tests"}</p>
                  <Link href={`/practice/${exercise.slug}`} className={`inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[#E6E6E3] bg-white px-4 text-sm font-semibold text-[#171717] transition-all duration-150 hover:border-[#F05A00] hover:text-[#F05A00] hover:bg-[#FFF2EB]/20 dark:border-[#232D3F] dark:bg-[#111722] dark:text-white dark:hover:border-[#FF9B6A] ${focus}`}>
                    <span>{exercise.mode === "prediction" ? "Try self-check" : "Solve challenge"}</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
