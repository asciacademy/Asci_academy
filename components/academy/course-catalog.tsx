import Link from "next/link"
import { ArrowRight, BookOpen, Layers, Search, Sparkles } from "lucide-react"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { LEARNING_LANGUAGES, getLearningLanguage } from "@/lib/academy/catalog"
import { courseLessonCount, filterAcademyCourses, type CourseFilters } from "@/lib/academy/courses"
import { AcademyCardMeta, AcademyPageHeader, AcademyState } from "./academy-primitives"

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F05A00]"
const field = `mt-2 h-11 w-full min-w-0 rounded-xl border border-[#E6E6E3] bg-white px-3.5 text-base text-[#171717] sm:text-sm transition-colors focus:border-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white ${focus}`

export const ACADEMY_CATEGORIES = [
  "AI & ML",
  "Programming",
  "DSA",
  "Web Development",
  "Data Science",
  "Git & DevOps",
  "Cybersecurity",
  "Cloud & Infra",
  "Backend",
] as const

export function AcademyCourseCatalog({ filters }: { filters: CourseFilters }) {
  const courses = filterAcademyCourses(CURRICULUM_COURSES, filters)
  const language = filters.language ? getLearningLanguage(filters.language) : undefined
  const filtered = Boolean(filters.q || filters.language || filters.category || filters.level || filters.access)

  return (
    <div className="mx-auto max-w-[1240px] space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <AcademyPageHeader
        eyebrow="Follow a structured path"
        title="Find your next course."
        description="Build your engineering knowledge in order, from foundational concepts to capstone projects. Filter by domain, language, experience level, or access."
        actions={
          <Link
            href={language?.tutorialHref ?? "/tutorials"}
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-[#F05A00] hover:text-[#D94F00] dark:text-[#FF9B6A] ${focus}`}
          >
            <span>Just looking up a topic? Read a tutorial</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />

      <form
        action="/courses"
        method="get"
        aria-label="Filter courses"
        className="grid gap-4 rounded-2xl border border-[#E6E6E3] bg-white p-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.8fr_1fr_1fr_1fr_1fr_auto] lg:items-end shadow-xs dark:border-[#232D3F] dark:bg-[#111722]"
      >
        <label className="min-w-0 text-sm font-medium text-[#171717] dark:text-white">
          Search courses
          <input
            type="search"
            name="q"
            defaultValue={filters.q}
            maxLength={120}
            placeholder="Try Python or system design"
            className={field}
          />
        </label>
        <label className="text-sm font-medium text-[#171717] dark:text-white">
          Track
          <select name="category" defaultValue={filters.category ?? ""} className={field}>
            <option value="">All tracks</option>
            {ACADEMY_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-[#171717] dark:text-white">
          Language
          <select name="language" defaultValue={filters.language ?? ""} className={field}>
            <option value="">All languages</option>
            {filters.language && !language && <option value={filters.language}>Unknown language</option>}
            {LEARNING_LANGUAGES.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-[#171717] dark:text-white">
          Experience
          <select name="level" defaultValue={filters.level ?? ""} className={field}>
            <option value="">Any level</option>
            {["Beginner", "Intermediate", "Advanced", "All Levels"].map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-[#171717] dark:text-white">
          Access
          <select name="access" defaultValue={filters.access ?? ""} className={field}>
            <option value="">All courses</option>
            <option value="free">Free to start</option>
            <option value="premium">Premium</option>
          </select>
        </label>
        <button
          type="submit"
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#F05A00] px-5 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:bg-[#D94F00] active:scale-[0.98] ${focus}`}
        >
          <Search className="size-4" aria-hidden="true" />
          <span>Find courses</span>
        </button>
      </form>

      {/* Track Quick Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <Link
          href="/courses"
          className={`rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors ${
            !filters.category
              ? "bg-[#171717] text-white dark:bg-white dark:text-[#171717]"
              : "border border-[#E6E6E3] bg-white text-[#667085] hover:border-[#D0D0CB] hover:text-[#171717] dark:border-[#232D3F] dark:bg-[#111722] dark:text-[#A7B0BF]"
          } ${focus}`}
        >
          All ({CURRICULUM_COURSES.length})
        </Link>
        {ACADEMY_CATEGORIES.map((cat) => {
          const isSelected = filters.category?.toLowerCase() === cat.toLowerCase()
          return (
            <Link
              key={cat}
              href={`/courses?category=${encodeURIComponent(cat)}`}
              className={`rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors ${
                isSelected
                  ? "bg-[#F05A00] text-white"
                  : "border border-[#E6E6E3] bg-white text-[#667085] hover:border-[#D0D0CB] hover:text-[#171717] dark:border-[#232D3F] dark:bg-[#111722] dark:text-[#A7B0BF]"
              } ${focus}`}
            >
              {cat}
            </Link>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E6E3] pt-6 dark:border-[#232D3F]">
        <h2 className="text-lg font-bold text-[#171717] dark:text-white">
          {courses.length} {courses.length === 1 ? "course" : "courses"}
          {language ? ` for ${language.name}` : filters.category ? ` in ${filters.category}` : " to explore"}
        </h2>
        {filtered && (
          <Link
            href="/courses"
            className={`inline-flex min-h-11 items-center rounded-lg text-sm font-medium text-[#F05A00] hover:text-[#D94F00] dark:text-[#FF9B6A] ${focus}`}
          >
            Clear filters
          </Link>
        )}
      </div>

      {courses.length ? (
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <li
              key={course.slug}
              className="group flex min-w-0 flex-col rounded-2xl border border-[#E6E6E3] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#D0D0CB] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.06)] dark:border-[#232D3F] dark:bg-[#111722] dark:hover:border-[#38455B]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF2EB] text-[#F05A00] dark:border-[#F05A00]/30 dark:bg-[#F05A00]/10 dark:text-[#FF9B6A]">
                  <BookOpen className="size-5" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-[#E6E6E3] bg-[#FAFAF8] px-3 py-1 font-mono text-xs font-medium text-[#667085] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF]">
                  {course.is_premium ? "Premium course" : "Free to start"}
                </span>
              </div>
              <AcademyCardMeta className="mt-5">
                {course.category} · {course.level}
              </AcademyCardMeta>
              <h3 className="mt-2 text-lg font-bold leading-snug text-[#171717] dark:text-white">
                <Link
                  href={`/courses/${course.slug}`}
                  className={`rounded-md transition-colors group-hover:text-[#F05A00] ${focus}`}
                >
                  {course.title}
                </Link>
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
                {course.description}
              </p>
              <AcademyCardMeta className="mt-4">
                <span className="flex items-center gap-2">
                  <Layers className="size-4 text-[#F05A00]" aria-hidden="true" />
                  {course.modules.length} modules · {courseLessonCount(course)} published lessons
                </span>
              </AcademyCardMeta>
              <ul aria-label="Course skills" className="mb-5 mt-4 flex flex-wrap gap-2">
                {course.tools.slice(0, 3).map((tool, index) => (
                  <li
                    key={`${tool}-${index}`}
                    className="rounded-md border border-[#E6E6E3] bg-[#FAFAF8] px-2.5 py-1 font-mono text-xs text-[#171717] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-[#A7B0BF]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
              <Link
                href={`/courses/${course.slug}`}
                className={`mt-auto inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[#E6E6E3] bg-white px-4 text-sm font-semibold text-[#171717] transition-all duration-150 hover:border-[#F05A00] hover:bg-[#FFF2EB]/20 hover:text-[#F05A00] dark:border-[#232D3F] dark:bg-[#111722] dark:text-white dark:hover:border-[#FF9B6A] ${focus}`}
              >
                <span>View curriculum</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <AcademyState
          variant="empty"
          title="No courses match these filters"
          message={
            <>
              Try a broader search.{" "}
              {language
                ? `A full ${language.name} course may not be available yet; you can start with the introductory tutorials.`
                : "You can also explore short tutorials by language."}
            </>
          }
          action={
            <Link
              href={language?.tutorialHref ?? "/tutorials"}
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#F05A00] px-4 text-sm font-semibold text-white shadow-xs hover:bg-[#D94F00] ${focus}`}
            >
              <span>Browse tutorials</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
      )}
      <p className="text-xs leading-6 text-[#8C95A6] dark:text-[#667085]">
        Counts reflect the published curriculum. Review each course’s access options before enrolling. A course listing is not a saved enrollment or a guarantee of certification.
      </p>
    </div>
  )
}
