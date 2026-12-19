import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { PageHeader } from "@/components/ui/page-header"
import { Skeleton } from "@/components/ui/skeleton"
import { TutorialCatalog, type TutorialCatalogLanguage } from "@/components/academy/tutorial-catalog"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { getTutorialTrack } from "@/lib/academy/tutorials"

export const metadata: Metadata = {
  title: "Programming Tutorials",
  description: "Original introductory tutorials for Python, C, C++, Java, JavaScript, TypeScript, HTML, CSS, React, SQL, Go, Rust, C#, and PHP with explained examples and self-checks.",
  alternates: { canonical: "/tutorials" },
}

export default function TutorialsPage() {
  const catalogLanguages: TutorialCatalogLanguage[] = LEARNING_LANGUAGES.map((language) => {
    const track = getTutorialTrack(language.slug)
    const totalMinutes = (track?.lessons ?? []).reduce((sum, lesson) => sum + lesson.minutes, 0)
    return {
      ...language,
      totalMinutes,
      level: "beginner" as const,
      access: "free" as const,
    }
  })

  const lessonCount = catalogLanguages.reduce((sum, language) => sum + language.lessonCount, 0)
  const exampleCount = catalogLanguages.reduce((sum, language) => sum + language.exampleCount, 0)

  return (
    <AcademyPageShell>
      <div className="mx-auto w-full max-w-[1240px] space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">
                Tutorials
              </span>
            </nav>
          }
          title="Tutorials"
          description="Pick a language, read a focused lesson, inspect or run the example, and check your understanding. Every tutorial track is free."
          actions={
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--ds-heading)]">
              <span className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] px-3.5 py-1.5 text-[var(--ds-primary-text)]">
                {catalogLanguages.length} tracks
              </span>
              <span className="rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3.5 py-1.5 text-[var(--ds-text-muted)]">
                {lessonCount} introductory lessons · {exampleCount} examples
              </span>
            </div>
          }
        />

        <Suspense
          fallback={
            <div className="space-y-4">
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          }
        >
          <TutorialCatalog languages={catalogLanguages} />
        </Suspense>

        <p className="max-w-[70ch] text-xs leading-5 text-[var(--ds-text-muted)]">
          JavaScript and Python tutorial examples can run directly in browser Web Workers. Other language tracks display read-and-trace reference examples with local setup notes.
        </p>
      </div>
    </AcademyPageShell>
  )
}
