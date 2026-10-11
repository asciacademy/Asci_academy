import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ChevronRight, Clock3, Code2, AlertTriangle, Lightbulb } from "lucide-react"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { TutorialChapterNav } from "@/components/academy/tutorial-chapter-nav"
import { TutorialSelfCheck } from "@/components/academy/tutorial-self-check"
import { LessonCourseBridge } from "@/components/academy/lesson-course-bridge"
import { getLearningLanguage, LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { getTutorialLesson, getTutorialLessonHref, getTutorialNeighbors, getTutorialTrack } from "@/lib/academy/tutorials"

type Props = { params: Promise<{ language: string; lesson: string }> }

export function generateStaticParams() {
  return LEARNING_LANGUAGES.flatMap(({ slug }) => (getTutorialTrack(slug)?.lessons ?? []).map((lesson) => ({ language: slug, lesson: lesson.slug })))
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
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-x-2 text-sm text-[#667085] dark:text-[#A7B0BF]">
          <Link
            href="/tutorials"
            className="inline-flex min-h-11 items-center rounded-lg text-[#171717] transition-colors hover:text-[#F05A00] focus-visible:outline-2 focus-visible:outline-[#F05A00] dark:text-white dark:hover:text-[#FF9B6A]"
          >
            Tutorials
          </Link>
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-[#8C95A6]" />
          <Link
            href={language.tutorialHref}
            className="inline-flex min-h-11 items-center rounded-lg text-[#171717] transition-colors hover:text-[#F05A00] focus-visible:outline-2 focus-visible:outline-[#F05A00] dark:text-white dark:hover:text-[#FF9B6A]"
          >
            {language.name}
          </Link>
          <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-[#8C95A6]" />
          <span aria-current="page" className="font-semibold text-[#171717] dark:text-white">
            Lesson {index + 1}
          </span>
        </nav>

        {/* 2-Column Layout */}
        <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
          <TutorialChapterNav language={slug} languageName={language.name} chapters={track.lessons} current={lessonSlug} />

          <article className="min-w-0 space-y-7">
            {/* Lesson Header */}
            <header className="rounded-2xl border border-[#E6E6E3] bg-white p-6 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#F05A00] dark:text-[#FF9B6A]">
                  {language.name} · Lesson {index + 1} of {track.lessons.length}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E6E3] bg-[#FAFAF8] px-3 py-1 font-mono text-xs text-[#667085] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF]">
                  <Clock3 aria-hidden="true" className="h-3.5 w-3.5 text-[#F05A00]" />
                  About {lesson.minutes} min · Foundational
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-[#171717] dark:text-white sm:text-3xl lg:text-4xl">
                {lesson.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-[#667085] dark:text-[#A7B0BF]">
                {lesson.summary}
              </p>

              <div className="mt-6 border-t border-[#E6E6E3] pt-5 dark:border-[#232D3F]">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#171717] dark:text-white">
                  What you&apos;ll learn
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
                  {lesson.objectives.map((objective) => (
                    <li key={objective} className="flex items-start gap-2.5">
                      <span className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#FFF2EB] text-[#F05A00] dark:bg-[#F05A00]/10 dark:text-[#FF9B6A]">
                        ✓
                      </span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </header>

            {/* Concept Explanation */}
            <section
              aria-labelledby="concept-title"
              className="rounded-2xl border border-[#E6E6E3] bg-white p-6 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] sm:p-8"
            >
              <h2 id="concept-title" className="text-xl font-bold tracking-tight text-[#171717] dark:text-white">
                Understand the idea
              </h2>
              <div className="mt-4 space-y-4 text-base leading-8 text-[#171717] dark:text-[#E6E6E3]">
                {lesson.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* Code Example & Output */}
            <section
              id="example"
              aria-labelledby="example-title"
              className="min-w-0 scroll-mt-24 overflow-hidden rounded-2xl border border-[#E6E6E3] bg-white shadow-xs dark:border-[#232D3F] dark:bg-[#111722]"
            >
              <div className="border-b border-[#E6E6E3] p-5 dark:border-[#232D3F] sm:p-6">
                <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#F05A00] dark:text-[#FF9B6A]">
                  <Code2 aria-hidden="true" className="h-4 w-4" />
                  Explained example
                </p>
                <h2 id="example-title" className="mt-1 text-xl font-bold text-[#171717] dark:text-white">
                  {lesson.example.title}
                </h2>
              </div>

              {/* Technical Code Editor Surface */}
              <div className="border-b border-[#262626] bg-[#111111] text-[#E6E6E3]">
                <div className="flex items-center justify-between border-b border-[#262626] px-5 py-2.5 text-xs font-mono text-[#8C95A6]">
                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#F05A00]" />
                    {lesson.example.language} · Reference source
                  </span>
                  <span>Read-only reference</span>
                </div>
                <pre
                  aria-label={`${language.name} example source code`}
                  tabIndex={0}
                  className="max-w-full overflow-x-auto p-5 font-mono text-sm leading-7 text-[#FAFAF8] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F05A00] sm:px-7"
                >
                  <code>{lesson.example.code}</code>
                </pre>
              </div>

              {/* Code Walkthrough & Output */}
              <div className="p-5 sm:p-7">
                <h3 className="text-sm font-bold text-[#171717] dark:text-white">
                  {lesson.example.outputLabel ?? "Expected output"}
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#667085] dark:text-[#A7B0BF]">
                  Reference expectation written for this example. Not an execution result; this reader does not run code.
                </p>
                <pre
                  aria-label="Reference expected result"
                  tabIndex={0}
                  className="mt-3 max-w-full overflow-x-auto rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] p-4 font-mono text-sm leading-6 text-[#171717] outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#E6E6E3]"
                >
                  {lesson.example.expectedOutput}
                </pre>

                <h3 className="mb-3 mt-7 font-bold text-[#171717] dark:text-white">
                  Walk through the code
                </h3>
                <ol className="list-decimal space-y-3 pl-5 text-sm leading-7 text-[#667085] marker:font-semibold marker:text-[#F05A00] dark:text-[#A7B0BF]">
                  {lesson.example.explanation.map((step) => (
                    <li key={step} className="pl-1">
                      {step}
                    </li>
                  ))}
                </ol>

                <details className="mt-7 rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] px-4 transition-colors dark:border-[#232D3F] dark:bg-[#0B0E14]">
                  <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-[#171717] focus-visible:outline-2 focus-visible:outline-[#F05A00] dark:text-white">
                    How to try this locally
                  </summary>
                  <p className="pb-4 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
                    {track.setup}
                  </p>
                </details>
              </div>
            </section>

            {/* Pitfall & TryIt Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <section className="rounded-2xl border border-amber-300 bg-amber-50/70 p-5 shadow-xs dark:border-amber-900/50 dark:bg-amber-950/20">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="size-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                  <h2 className="font-bold text-amber-950 dark:text-amber-100">Watch for this</h2>
                </div>
                <p className="mt-2 text-sm leading-7 text-amber-900 dark:text-amber-200">
                  {lesson.pitfall}
                </p>
              </section>

              <section className="rounded-2xl border border-[#E6E6E3] bg-white p-5 shadow-xs dark:border-[#232D3F] dark:bg-[#111722]">
                <div className="flex items-center gap-2">
                  <Lightbulb className="size-4 text-[#F05A00]" aria-hidden="true" />
                  <h2 className="font-bold text-[#171717] dark:text-white">Make one change</h2>
                </div>
                <p className="mt-2 text-sm leading-7 text-[#667085] dark:text-[#A7B0BF]">
                  {lesson.tryIt}
                </p>
              </section>
            </div>

            {/* Formative Self-Check */}
            <TutorialSelfCheck key={`${slug}/${lessonSlug}`} check={lesson.selfCheck} />

            {/* Course Progression & Deep-Dive Bridge Component */}
            <LessonCourseBridge
              languageSlug={slug}
              languageName={language.name}
              currentLessonSlug={lessonSlug}
              courseHref={language.courseHref}
            />

            {/* Prev / Next Pagination */}
            <nav aria-label="Previous and next lesson" className="grid gap-4 sm:grid-cols-2">
              <Link
                href={previous ? getTutorialLessonHref(slug, previous.slug) : language.tutorialHref}
                className="flex min-h-20 items-center gap-3.5 rounded-2xl border border-[#E6E6E3] bg-white p-5 text-[#171717] shadow-xs transition-all hover:border-[#D0D0CB] hover:bg-[#FAFAF8] outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white dark:hover:bg-[#1A2230]"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0 text-[#8C95A6]" />
                <span className="min-w-0">
                  <span className="block text-xs text-[#8C95A6] dark:text-[#667085]">
                    {previous ? "Previous lesson" : "Back to track"}
                  </span>
                  <span className="mt-1 block truncate text-sm font-semibold">
                    {previous?.title ?? `${language.name} overview`}
                  </span>
                </span>
              </Link>

              <Link
                href={next ? getTutorialLessonHref(slug, next.slug) : language.practiceHref}
                className="flex min-h-20 items-center justify-between gap-3.5 rounded-2xl border border-[#FED7AA] bg-[#FFF2EB]/50 p-5 text-[#171717] shadow-xs transition-all hover:border-[#F05A00] hover:bg-[#FFF2EB] outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00] dark:border-[#F05A00]/40 dark:bg-[#F05A00]/10 dark:text-white dark:hover:border-[#F05A00]"
              >
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-[#F05A00] dark:text-[#FF9B6A]">
                    {next ? "Next lesson" : "Keep learning"}
                  </span>
                  <span className="mt-1 block truncate text-sm font-semibold">
                    {next?.title ?? `Practice ${language.name}`}
                  </span>
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F05A00] dark:text-[#FF9B6A]" />
              </Link>
            </nav>

            {/* Quick Practice & Course Links */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#E6E6E3] pt-5 dark:border-[#232D3F]">
              <Link
                href={language.practiceHref}
                className="inline-flex min-h-11 items-center rounded-xl bg-[#FAFAF8] px-4 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#E6E6E3]/60 hover:text-[#F05A00] focus-visible:outline-2 focus-visible:outline-[#F05A00] dark:bg-[#111722] dark:text-white dark:hover:text-[#FF9B6A]"
              >
                Explore {language.name} practice
              </Link>
              {language.courseHref && (
                <Link
                  href={language.courseHref}
                  className="inline-flex min-h-11 items-center rounded-xl bg-[#FAFAF8] px-4 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#E6E6E3]/60 hover:text-[#F05A00] focus-visible:outline-2 focus-visible:outline-[#F05A00] dark:bg-[#111722] dark:text-white dark:hover:text-[#FF9B6A]"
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
