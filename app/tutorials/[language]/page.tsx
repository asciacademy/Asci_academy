import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Terminal,
  Cpu,
  GraduationCap,
  Layers,
  Sparkles,
  CheckCircle2,
  Clock,
  Laptop,
} from "lucide-react"
import { AcademyPageShell } from "@/components/academy/academy-shell"
import { getLearningLanguage, LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { getTutorialLessonHref, getTutorialTrack } from "@/lib/academy/tutorials"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { filterAcademyCourses } from "@/lib/academy/courses"

type Props = { params: Promise<{ language: string }> }

export function generateStaticParams() {
  return LEARNING_LANGUAGES.map(({ slug }) => ({ language: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const language = getLearningLanguage((await params).language)
  return {
    title: language ? `Learn ${language.name} — Tutorial & Courses | ASCI Academy` : "Tutorial not found",
    description: language?.description,
    alternates: language ? { canonical: language.tutorialHref } : undefined,
  }
}

export default async function LanguageTutorialPage({ params }: Props) {
  const { language: slug } = await params
  const language = getLearningLanguage(slug)
  const content = getTutorialTrack(slug)
  if (!language || !content) notFound()

  const firstLesson = content.lessons[0]
  const minutes = content.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0)
  const matchingCourses = filterAcademyCourses(CURRICULUM_COURSES, { language: slug })

  return (
    <AcademyPageShell>
      <div className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        {/* Navigation Breadcrumb */}
        <Link
          href="/tutorials"
          className="mb-6 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-[#171717] transition-colors hover:text-[#F05A00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F05A00] dark:text-[#E6E6E3] dark:hover:text-[#FF9B6A]"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          All Tutorials & Tracks
        </Link>

        {/* Track Hero Header */}
        <header className="rounded-2xl border border-[#E6E6E3] bg-white p-6 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#FAFAF8] text-xl font-extrabold shadow-inner dark:bg-[#0B0E14]"
                style={{ color: language.color }}
              >
                {language.shortLabel}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-md border border-[#E6E6E3] bg-[#FAFAF8] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#667085] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF]">
                    {language.category.toUpperCase()} TRACK
                  </span>
                  <span className="inline-flex items-center rounded-md border border-[#FED7AA] bg-[#FFF2EB] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#F05A00] dark:border-[#F05A00]/30 dark:bg-[#F05A00]/10 dark:text-[#FF9B6A]">
                    BEGINNER TO ADVANCED
                  </span>
                </div>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717] dark:text-white sm:text-4xl">
                  Learn {language.name}
                </h1>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] px-3 py-2 font-mono text-xs font-semibold text-[#667085] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF]">
                <Clock className="size-3.5 text-[#F05A00]" aria-hidden="true" />
                ~{minutes} Min Read
              </span>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-base leading-7 text-[#667085] dark:text-[#A7B0BF]">
            {content.introduction}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-medium text-[#667085] dark:text-[#A7B0BF]">
            <span className="flex items-center gap-1.5">
              <BookOpen className="size-3.5 text-[#F05A00]" aria-hidden="true" />
              {language.lessonCount} introductory chapters
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <Code2 className="size-3.5 text-[#F05A00]" aria-hidden="true" />
              {language.exampleCount} explained code examples
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <GraduationCap className="size-3.5 text-[#F05A00]" aria-hidden="true" />
              {matchingCourses.length} complete production {matchingCourses.length === 1 ? "course" : "courses"}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            {firstLesson && (
              <Link
                href={getTutorialLessonHref(slug, firstLesson.slug)}
                className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-xl bg-[#F05A00] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#D94F00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00] focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                <span>Start Chapter 1</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            )}
            <Link
              href={language.practiceHref}
              className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#D0D0CB] hover:text-[#F05A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white dark:hover:text-[#FF9B6A]"
            >
              Practice {language.name}
            </Link>
            {matchingCourses.length > 0 && (
              <a
                href="#courses"
                className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-xl border border-[#E6E6E3] bg-white px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#D0D0CB] hover:text-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white dark:hover:text-[#FF9B6A]"
              >
                <GraduationCap className="h-4 w-4 text-[#F05A00]" aria-hidden="true" />
                View Complete Courses ({matchingCourses.length})
              </a>
            )}
          </div>
        </header>

        {/* Section: Complete Production Courses for this Language */}
        {matchingCourses.length > 0 && (
          <section
            id="courses"
            aria-labelledby="courses-heading"
            className="mt-8 scroll-mt-24 space-y-5 rounded-2xl border border-[#E6E6E3] bg-white p-6 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] sm:p-8"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-md bg-[#FFF2EB] text-[#F05A00] dark:bg-[#F05A00]/10 dark:text-[#FF9B6A]">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F05A00] dark:text-[#FF9B6A]">
                    ASCI Course Catalog
                  </span>
                </div>
                <h2 id="courses-heading" className="mt-1 text-2xl font-bold tracking-tight text-[#171717] dark:text-white">
                  Complete Production Courses for {language.name}
                </h2>
                <p className="mt-1 text-xs text-[#667085] dark:text-[#A7B0BF]">
                  Beyond beginner syntax: deep dives into memory models, concurrent architecture, microservices, and enterprise production systems.
                </p>
              </div>
              <Link
                href={language.courseHref ?? "/courses"}
                className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] px-3.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#D0D0CB] hover:text-[#F05A00] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white sm:self-auto"
              >
                <span>Filter Courses</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {matchingCourses.map((course) => (
                <div
                  key={course.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#E6E6E3] bg-[#FAFAF8] p-6 transition-all duration-200 hover:border-[#F05A00]/40 hover:shadow-sm dark:border-[#232D3F] dark:bg-[#0B0E14]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#FED7AA] bg-[#FFF2EB] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F05A00] dark:border-[#F05A00]/30 dark:bg-[#F05A00]/10 dark:text-[#FF9B6A]">
                        <Cpu className="size-3" aria-hidden="true" />
                        {course.level} · {course.category}
                      </span>
                      <span className="font-mono text-xs text-[#8C95A6] dark:text-[#667085]">
                        {course.weeks} · {course.duration_hours}h
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-[#171717] transition-colors group-hover:text-[#F05A00] dark:text-white">
                      <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-[#667085] dark:text-[#A7B0BF]">
                      {course.description}
                    </p>

                    {/* Tools Tags */}
                    {course.tools.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {course.tools.slice(0, 5).map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-[#E6E6E3] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#171717] dark:border-[#232D3F] dark:bg-[#111722] dark:text-[#E6E6E3]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Key Highlights */}
                    {course.highlights && course.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-[#E6E6E3] pt-3 text-xs text-[#667085] dark:border-[#232D3F] dark:text-[#A7B0BF]">
                        {course.highlights.slice(0, 3).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-3.5 shrink-0 text-[#F05A00] mt-0.5" aria-hidden="true" />
                            <span className="line-clamp-1">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5 pt-3">
                    <Link
                      href={`/courses/${course.slug}/learn`}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#F05A00] px-4 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#D94F00] active:scale-[0.98]"
                    >
                      <span>Start Course Curriculum</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[#E6E6E3] bg-white px-3.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#D0D0CB] hover:text-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white"
                    >
                      Course Syllabus
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section: Comprehensive Topic Spectrum & Skills Roadmap */}
        <section
          aria-labelledby="topics-heading"
          className="mt-8 rounded-2xl border border-[#E6E6E3] bg-[#FAFAF8] p-6 dark:border-[#232D3F] dark:bg-[#0B0E14] sm:p-8"
        >
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-md bg-[#FFF2EB] text-[#F05A00] dark:bg-[#F05A00]/10 dark:text-[#FF9B6A]">
              <Layers className="size-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F05A00] dark:text-[#FF9B6A]">
              Curriculum Roadmap
            </span>
          </div>
          <h2 id="topics-heading" className="mt-1 text-2xl font-bold tracking-tight text-[#171717] dark:text-white">
            {language.name} Skill & Topic Progression
          </h2>
          <p className="mt-1 text-xs text-[#667085] dark:text-[#A7B0BF]">
            From foundational syntax to enterprise production systems. Everything you master throughout this track:
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {language.topics.map((topic, index) => {
              const isIntroChapter = index < content.lessons.length
              return (
                <div
                  key={topic}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 transition-colors ${
                    isIntroChapter
                      ? "border-[#F05A00]/30 bg-white dark:border-[#F05A00]/20 dark:bg-[#111722]"
                      : "border-[#E6E6E3] bg-white dark:border-[#232D3F] dark:bg-[#111722]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#8C95A6] dark:text-[#667085]">
                      Stage {String(index + 1).padStart(2, "0")}
                    </span>
                    {isIntroChapter ? (
                      <span className="rounded bg-[#FFF2EB] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#F05A00] dark:bg-[#F05A00]/10 dark:text-[#FF9B6A]">
                        Intro Chapter
                      </span>
                    ) : (
                      <span className="rounded bg-[#FAFAF8] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#667085] dark:bg-[#0B0E14] dark:text-[#A7B0BF]">
                        Full Course
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs font-semibold text-[#171717] dark:text-white">
                    {topic}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Section: Your First Chapters & Setup Grid */}
        <div className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Left Column: Chapters */}
          <section aria-labelledby="chapters-title">
            <h2 id="chapters-title" className="mb-4 flex items-center gap-2 text-xl font-bold text-[#171717] dark:text-white">
              <BookOpen aria-hidden="true" className="h-5 w-5 text-[#F05A00]" />
              Introductory Chapters
            </h2>
            <ol className="space-y-3">
              {content.lessons.map((lesson, index) => (
                <li key={lesson.slug}>
                  <Link
                    href={getTutorialLessonHref(slug, lesson.slug)}
                    className="group flex min-h-24 gap-4 rounded-2xl border border-[#E6E6E3] bg-white p-5 outline-none transition-all hover:border-[#D0D0CB] hover:shadow-xs focus-visible:ring-2 focus-visible:ring-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455A]"
                  >
                    <span
                      aria-hidden="true"
                      className="pt-1 font-mono text-sm font-bold text-[#F05A00] dark:text-[#FF9B6A]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-[#171717] transition-colors group-hover:text-[#F05A00] dark:text-white">
                        {lesson.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
                        {lesson.summary}
                      </p>
                      <p className="mt-2 text-xs text-[#8C95A6] dark:text-[#667085]">
                        ~{lesson.minutes} min · Example + self-check
                      </p>
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-[#8C95A6] transition-colors group-hover:text-[#F05A00]"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          {/* Right Column: Prerequisites & Local Setup */}
          <aside className="space-y-5">
            <section className="rounded-2xl border border-[#E6E6E3] bg-white p-5 shadow-xs dark:border-[#232D3F] dark:bg-[#111722]">
              <h2 className="flex items-center gap-2 font-bold text-[#171717] dark:text-white">
                <Laptop className="h-4 w-4 text-[#F05A00]" aria-hidden="true" />
                Before You Start
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
                {content.prerequisites}
              </p>
            </section>

            <section className="rounded-2xl border border-[#262626] bg-[#111111] p-5 text-white shadow-xs">
              <h2 className="flex items-center gap-2 font-bold text-white">
                <Terminal aria-hidden="true" className="h-4 w-4 text-[#F05A00]" />
                Try the Code Locally
              </h2>
              <p className="mt-3 text-xs leading-6 text-[#A7B0BF]">
                {content.setup}
              </p>
            </section>
          </aside>
        </div>

        {/* Section: Explained Examples */}
        <section
          id="examples"
          aria-labelledby="examples-title"
          className="mt-8 scroll-mt-24 rounded-2xl border border-[#E6E6E3] bg-white p-5 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] sm:p-6"
        >
          <div className="flex items-center gap-2">
            <Code2 aria-hidden="true" className="h-5 w-5 text-[#F05A00]" />
            <h2 id="examples-title" className="text-xl font-bold text-[#171717] dark:text-white">
              Explained Code Examples
            </h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
            Each example includes verified source code, a reference terminal result, and line-by-line explanation of language mechanics.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {content.lessons.map((lesson) => (
              <li key={lesson.slug}>
                <Link
                  href={`${getTutorialLessonHref(slug, lesson.slug)}#example`}
                  className="group flex min-h-12 items-center justify-between gap-2 rounded-xl border border-[#E6E6E3] bg-[#FAFAF8] px-4 py-3 text-sm font-medium text-[#171717] transition-colors hover:border-[#D0D0CB] hover:text-[#F05A00] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white"
                >
                  <span className="truncate">{lesson.example.title}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#8C95A6] group-hover:text-[#F05A00]" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AcademyPageShell>
  )
}
