import Link from "next/link"
import { BookOpen, ChevronDown } from "lucide-react"

interface Chapter {
  slug: string
  title: string
  minutes: number
}

export function TutorialChapterNav({
  language,
  languageName,
  chapters,
  current,
}: {
  language: string
  languageName: string
  chapters: Chapter[]
  current: string
}) {
  const content = (
    <nav aria-label={`${languageName} chapters`}>
      <Link
        href={`/tutorials/${language}`}
        className="mb-3 flex min-h-10 items-center gap-2 rounded-[var(--ds-radius-md)] px-2.5 text-sm font-semibold text-[var(--ds-text)] transition-colors hover:text-[var(--ds-primary)] focus-visible:outline-2 focus-visible:outline-[var(--ds-focus-ring)]"
      >
        <BookOpen aria-hidden="true" className="h-4 w-4 text-[var(--ds-primary)]" />
        {languageName} overview
      </Link>
      <ol className="space-y-0.5">
        {chapters.map((chapter, index) => {
          const isCurrent = chapter.slug === current
          return (
            <li key={chapter.slug}>
              <Link
                href={`/tutorials/${language}/${chapter.slug}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex min-h-11 items-start gap-2.5 rounded-[var(--ds-radius-md)] px-2.5 py-2 text-sm leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--ds-focus-ring)] ${
                  isCurrent
                    ? "border-l-2 border-[var(--ds-primary)] bg-[var(--ds-primary-soft)] font-semibold text-[var(--ds-text)]"
                    : "text-[var(--ds-text-muted)] hover:bg-[var(--ds-canvas)] hover:text-[var(--ds-text)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 font-mono text-xs ${isCurrent ? "font-semibold text-[var(--ds-primary)]" : "opacity-70"}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block truncate">{chapter.title}</span>
                  <span className="mt-0.5 block text-xs font-normal text-[var(--ds-text-muted)]">
                    {chapter.minutes} min
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )

  return (
    <>
      <details className="group rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-3 lg:hidden">
        <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between rounded-[var(--ds-radius-md)] px-2 text-sm font-semibold text-[var(--ds-text)] focus-visible:outline-2 focus-visible:outline-[var(--ds-focus-ring)] [&::-webkit-details-marker]:hidden">
          Chapters ({chapters.length})
          <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="pt-3">{content}</div>
      </details>
      <aside className="hidden self-start rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-3 lg:sticky lg:top-24 lg:block">
        <p className="px-2.5 pb-2 pt-1 text-xs font-semibold text-[var(--ds-text-muted)]">
          Chapters
        </p>
        {content}
      </aside>
    </>
  )
}
