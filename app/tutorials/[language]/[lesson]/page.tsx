import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ChevronRight, Clock3, AlertTriangle, Lightbulb } from "lucide-react"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { TutorialChapterNav } from "@/components/academy/tutorial-chapter-nav"
import { TutorialSelfCheck } from "@/components/academy/tutorial-self-check"
import { TutorialCodeExample } from "@/components/academy/tutorial-code-example"
import { TutorialLessonActions } from "@/components/academy/tutorial-lesson-actions"
import { LessonCourseBridge } from "@/components/academy/lesson-course-bridge"
import { getLearningLanguage, LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { getTutorialLesson, getTutorialLessonHref, getTutorialNeighbors, getTutorialTrack } from "@/lib/academy/tutorials"

type Props = { params: Promise<{ language: string; lesson: string }> }

export function generateStaticParams() {
  return LEARNING_LANGUAGES.flatMap(({ slug }) =>
    (getTutorialTrack(slug)?.lessons ?? []).map((lesson) => ({ language: slug, lesson: lesson.slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { language, lesson } = await params
  const track = getLearningLanguage(language)
  const content = getTutorialLesson(language, lesson)
  return {
    title: track && content ? `${content.title} · ${track.name} Tutorial | ASCI Academy` : "Lesson not found | ASCI Academy",
    description: content?.summary,
    alternates: track && content ? { canonical: getTutorialLessonHref(language, lesson) } : undefined,
  }
}

export default async function TutorialLessonPage({ params }: Props) {
  const { language: slug, lesson: lessonSlug } = await params
  const language = getLearningLanguage(slug)
  const track = getTutorialTrack(slug)
  const lesson = getTutorialLesson(slug, lessonSlug)
  if (!language || !track || !lesson) notFound()
  const { previous, next, index } = getTutorialNeighbors(slug, lessonSlug)

  return (
    <AcademyPageShell>
      <div className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-1.5 text-sm text-[var(--ds-text-muted)]">
          <Link
            href="/tutorials"
            className="inline-flex min-h-10 items-center rounded-[var(--ds-radius-sm)] text-[var(--ds-text)] hover:text-[var(--ds-primary)]"
          >
            Tutorials
          </Link>
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
          <Link
            href={language.tutorialHref}
            className="inline-flex min-h-10 items-center rounded-[var(--ds-radius-sm)] text-[var(--ds-text)] hover:text-[var(--ds-primary)]"
          >
            {language.name}
          </Link>
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
          <span aria-current="page" className="font-medium text-[var(--ds-text)]">
            Lesson {index + 1} of {track.lessons.length}
          </span>
        </nav>

        {/* Approved Phase 5 Lesson Layout: Sidebar + Readable 70ch Column */}
        <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          <TutorialChapterNav
            language={slug}
            languageName={language.name}
            chapters={track.lessons}
            current={lessonSlug}
          />

          <article className="min-w-0 max-w-[74ch] space-y-8">
            {/* Lesson Header */}
            <header className="space-y-4 border-b border-[var(--ds-border)] pb-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ds-text-muted)]">
                <span className="font-medium text-[var(--ds-primary)]">
                  {language.name} · Lesson {index + 1} of {track.lessons.length}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock3 aria-hidden="true" className="h-3.5 w-3.5" />
                  About {lesson.minutes} min
                </span>
                <span>Beginner</span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[var(--ds-text)] sm:text-4xl">
                {lesson.title}
              </h1>
              <p className="max-w-[68ch] text-base leading-7 text-[var(--ds-text-muted)]">
                {lesson.summary}
              </p>

              <div className="pt-2">
                <h2 className="text-sm font-semibold text-[var(--ds-text)]">What you will learn</h2>
                <ul className="mt-2.5 space-y-2 text-sm leading-6 text-[var(--ds-text-muted)]">
                  {lesson.objectives.map((objective) => (
                    <li key={objective} className="flex items-start gap-2.5">
                      <span className="mt-1 text-[var(--ds-success)]" aria-hidden="true">✓</span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </header>

            {/* Readable Concept Column */}
            <section aria-labelledby="concept-title" className="space-y-4">
              <h2 id="concept-title" className="font-display text-2xl font-bold text-[var(--ds-text)]">
                Understand the idea
              </h2>
              <div className="max-w-[68ch] space-y-4 text-[16px] leading-8 text-[var(--ds-text)]">
                {lesson.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* Signature Runnable / Reference Code Example */}
            <section id="example" aria-labelledby="example-title" className="scroll-mt-24 space-y-4">
              <div>
                <h2 id="example-title" className="font-display text-2xl font-bold text-[var(--ds-text)]">
                  {lesson.example.title}
                </h2>
              </div>

              <TutorialCodeExample
                languageSlug={slug}
                languageName={language.name}
                exampleLanguage={lesson.example.language}
                title={lesson.example.title}
                code={lesson.example.code}
                expectedOutput={lesson.example.expectedOutput}
                outputLabel={lesson.example.outputLabel}
              />

              <div className="space-y-2.5 pt-2">
                <h3 className="text-base font-semibold text-[var(--ds-text)]">Walk through the code</h3>
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-7 text-[var(--ds-text-muted)] marker:font-semibold marker:text-[var(--ds-primary)]">
                  {lesson.example.explanation.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <details className="rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-4">
                <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-[var(--ds-text)]">
                  How to run this locally
                </summary>
                <p className="pb-4 text-sm leading-6 text-[var(--ds-text-muted)]">{track.setup}</p>
              </details>
            </section>

            {/* Pitfall & Practice Prompt */}
            <div className="grid gap-4 sm:grid-cols-2">
              <section className="rounded-[var(--ds-radius-lg)] border border-[#F59E0B] bg-[#F59E0B]/10 p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--ds-text)]">
                  <AlertTriangle className="h-4 w-4 text-[#0F172A] dark:text-[#F59E0B]" aria-hidden="true" />
                  Watch out for
                </h2>
                <p className="mt-2 text-sm leading-6 text-[var(--ds-text)]">{lesson.pitfall}</p>
              </section>

              <section className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--ds-text)]">
                  <Lightbulb className="h-4 w-4 text-[var(--ds-primary)]" aria-hidden="true" />
                  Try one change
                </h2>
                <p className="mt-2 text-sm leading-6 text-[var(--ds-text-muted)]">{lesson.tryIt}</p>
              </section>
            </div>

            {/* Self-check */}
            <TutorialSelfCheck key={`${slug}/${lessonSlug}`} check={lesson.selfCheck} />

            {/* Progress Toggle + Collapsible Ask Axel */}
            <TutorialLessonActions
              languageSlug={slug}
              languageName={language.name}
              lessonSlug={lessonSlug}
              lessonTitle={lesson.title}
              lessonSummary={lesson.summary}
              lessonContent={lesson.paragraphs.join("\n\n")}
            />

            {/* Course Bridge */}
            <LessonCourseBridge
              languageSlug={slug}
              languageName={language.name}
              currentLessonSlug={lessonSlug}
              courseHref={language.courseHref}
            />

            {/* Previous / Next Navigation */}
            <nav aria-label="Previous and next lesson" className="grid gap-3 border-t border-[var(--ds-border)] pt-6 sm:grid-cols-2">
              <Link
                href={previous ? getTutorialLessonHref(slug, previous.slug) : language.tutorialHref}
                className="flex min-h-18 items-center gap-3 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4 text-[var(--ds-text)] transition-colors hover:border-[var(--ds-primary)]"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--ds-text-muted)]" />
                <span className="min-w-0">
                  <span className="block text-xs text-[var(--ds-text-muted)]">
                    {previous ? "Previous lesson" : "Back to track"}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-semibold">
                    {previous?.title ?? `${language.name} overview`}
                  </span>
                </span>
              </Link>

              <Link
                href={next ? getTutorialLessonHref(slug, next.slug) : language.practiceHref}
                className="flex min-h-18 items-center justify-between gap-3 rounded-[var(--ds-radius-lg)] border border-[var(--ds-primary)] bg-[var(--ds-primary-soft)] p-4 text-[var(--ds-text)] transition-opacity hover:opacity-90"
              >
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-[var(--ds-primary)]">
                    {next ? "Next lesson" : "Keep learning"}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-semibold">
                    {next?.title ?? `Practice ${language.name}`}
                  </span>
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--ds-primary)]" />
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--ds-border)] pt-5">
              <Link
                href={language.practiceHref}
                className="inline-flex min-h-10 items-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-sm font-medium text-[var(--ds-text)] hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"
              >
                Explore {language.name} practice
              </Link>
              {language.courseHref && (
                <Link
                  href={language.courseHref}
                  className="inline-flex min-h-10 items-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-sm font-medium text-[var(--ds-text)] hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"
                >
                  Browse related courses
                </Link>
              )}
            </div>
          </article>
        </div>
      </div>
    </AcademyPageShell>
  )
}
