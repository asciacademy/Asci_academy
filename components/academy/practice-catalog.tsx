import Link from "next/link"
import { ArrowRight, BookOpen, ChevronRight, Search } from "lucide-react"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { filterPracticeExercises, PRACTICE_EXERCISES, PRACTICE_TOPICS } from "@/lib/academy/practice"
import { PageHeader } from "@/components/ui/page-header"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/ui/empty-state"

export interface PracticeFilters {
  query?: string
  language?: string
  difficulty?: string
  topic?: string
  status?: string
}

export function PracticeCatalog({ filters }: { filters: PracticeFilters }) {
  const exercises = filterPracticeExercises(filters)
  const selectedLanguage = LEARNING_LANGUAGES.find((language) => language.slug === filters.language)
  const fieldClass =
    "mt-1.5 min-h-11 w-full rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3 text-sm text-[var(--ds-text)] focus:border-[var(--ds-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ds-focus-ring)]/20"

  return (
    <div className="mx-auto max-w-[1240px] space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <PageHeader
        breadcrumb={
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
            <Link href="/" className="hover:text-[var(--ds-primary)]">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span aria-current="page" className="font-medium text-[var(--ds-text)]">Practice</span>
          </nav>
        }
        title="Practice"
        description="JavaScript exercises run locally against real browser tests. Other languages use labeled output predictions and self-checks."
        actions={
          <Link
            href="/practice/dsa"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ds-primary)] px-5 text-sm font-semibold text-white shadow-[0_3px_10px_-3px_rgba(0,115,230,0.45)] transition-colors hover:bg-[var(--ds-primary-hover)]"
          >
            <span>Open 474 DSA sheet</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <section id="programming-languages" className="scroll-mt-24 space-y-3" aria-labelledby="practice-language-heading">
        <h2 id="practice-language-heading" className="text-base font-bold text-[var(--ds-heading)]">
          Filter by language
        </h2>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/practice#programming-languages"
            aria-current={!filters.language ? "page" : undefined}
            className="inline-flex min-h-9 items-center rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3.5 text-xs font-semibold text-[var(--ds-text-muted)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-heading)] aria-[current=page]:border-[var(--ds-primary)] aria-[current=page]:bg-[var(--ds-primary)] aria-[current=page]:text-white"
          >
            All languages
          </Link>
          {LEARNING_LANGUAGES.map((language) => (
            <Link
              key={language.slug}
              href={`${language.practiceHref}#programming-languages`}
              aria-current={filters.language === language.slug ? "page" : undefined}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3.5 text-xs font-semibold text-[var(--ds-text-muted)] transition-colors hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-heading)] aria-[current=page]:border-[var(--ds-primary)] aria-[current=page]:bg-[var(--ds-primary)] aria-[current=page]:text-white"
            >
              <span>{language.name}</span>
              <span className="font-mono text-[11px] opacity-80">
                {PRACTICE_EXERCISES.filter((exercise) => exercise.language === language.slug).length}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <form
        action="/practice#programming-languages"
        method="get"
        className="grid gap-4 rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4 shadow-[var(--ds-shadow-sm)] sm:grid-cols-2 sm:p-5 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]"
      >
        <label className="text-xs font-medium text-[var(--ds-text-muted)]">
          Search exercises
          <input
            className={fieldClass}
            type="search"
            name="query"
            defaultValue={filters.query}
            placeholder="Try arrays or greetings"
          />
        </label>
        <label className="text-xs font-medium text-[var(--ds-text-muted)]">
          Language
          <select className={fieldClass} name="language" defaultValue={filters.language ?? ""}>
            <option value="">All languages</option>
            {filters.language && !selectedLanguage && <option value={filters.language}>Unknown language</option>}
            {LEARNING_LANGUAGES.map((language) => (
              <option key={language.slug} value={language.slug}>
                {language.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-[var(--ds-text-muted)]">
          Difficulty
          <select className={fieldClass} name="difficulty" defaultValue={filters.difficulty ?? ""}>
            <option value="">All levels</option>
            {["Easy", "Medium", "Hard"].map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-[var(--ds-text-muted)]">
          Topic
          <select className={fieldClass} name="topic" defaultValue={filters.topic ?? ""}>
            <option value="">All topics</option>
            {PRACTICE_TOPICS.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-[var(--ds-text-muted)]">
          Status
          <select className={fieldClass} name="status" defaultValue={filters.status ?? ""}>
            <option value="">All status</option>
            <option value="Solved">Solved</option>
            <option value="Unsolved">Unsolved</option>
          </select>
        </label>
        <button
          type="submit"
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 self-end rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-5 text-sm font-semibold text-[var(--ds-primary-fg)] transition-colors hover:bg-[var(--ds-primary-hover)]"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Filter</span>
        </button>
      </form>

      {selectedLanguage && (
        <aside className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] p-4">
          <p className="text-sm font-medium text-[var(--ds-text)]">
            Need a refresher before practicing {selectedLanguage.name}?
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-medium text-[var(--ds-primary)]">
            <Link className="inline-flex items-center gap-1.5 hover:underline" href={selectedLanguage.tutorialHref}>
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Read the tutorial
            </Link>
            {selectedLanguage.courseHref && (
              <Link className="hover:underline" href={selectedLanguage.courseHref}>
                Explore the course
              </Link>
            )}
          </div>
        </aside>
      )}

      <section aria-labelledby="exercise-results-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="exercise-results-heading" className="font-display text-xl font-bold text-[var(--ds-text)]">
            {exercises.length} {exercises.length === 1 ? "exercise" : "exercises"}
          </h2>
          <Link href="/practice#programming-languages" className="text-xs font-medium text-[var(--ds-primary)] hover:underline">
            Clear filters
          </Link>
        </div>

        {exercises.length === 0 ? (
          <EmptyState
            title="No exercises match those filters"
            description="Try a different topic, broader search keyword, or clear the filters."
            action={{ label: "Clear filters", href: "/practice#programming-languages" }}
          />
        ) : (
          <div className="divide-y divide-[var(--ds-border)] rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
            {exercises.map((exercise) => {
              const language = LEARNING_LANGUAGES.find((item) => item.slug === exercise.language)
              return (
                <article
                  key={exercise.slug}
                  className="group flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-[var(--ds-canvas)] sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-[var(--ds-text)] group-hover:text-[var(--ds-primary)]">
                        <Link href={`/practice/${exercise.slug}`}>{exercise.title}</Link>
                      </h3>
                      <Badge variant="outline">{language?.name ?? exercise.language}</Badge>
                      <Badge variant="outline">{exercise.difficulty}</Badge>
                      <span className="text-xs text-[var(--ds-text-muted)]">{exercise.topic}</span>
                    </div>
                    <p className="max-w-[66ch] text-sm leading-6 text-[var(--ds-text-muted)]">
                      {exercise.description}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--ds-text-muted)]">
                      {exercise.mode === "prediction"
                        ? "Self-check · no code execution"
                        : "JavaScript · real browser tests"}
                    </p>
                  </div>
                  <Link
                    href={`/practice/${exercise.slug}`}
                    className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-xs font-semibold text-[var(--ds-text)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"
                  >
                    <span>{exercise.mode === "prediction" ? "Self-check" : "Solve"}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
