import Link from "next/link"
import { BookOpen, ChevronDown } from "lucide-react"

interface Chapter {
  slug: string
  title: string
  minutes: number
}

export function TutorialChapterNav({ language, languageName, chapters, current }: { language: string; languageName: string; chapters: Chapter[]; current: string }) {
  const content = (
    <nav aria-label={`${languageName} chapters`}>
      <Link
        href={`/tutorials/${language}`}
        className="mb-3 flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-[#171717] transition-colors hover:text-[#F05A00] focus-visible:outline-2 focus-visible:outline-[#F05A00] dark:text-[#E6E6E3] dark:hover:text-[#FF9B6A]"
      >
        <BookOpen aria-hidden="true" className="h-4 w-4 text-[#F05A00]" />
        {languageName} overview
      </Link>
      <ol className="space-y-1">
        {chapters.map((chapter, index) => {
          const isCurrent = chapter.slug === current
          return (
            <li key={chapter.slug}>
              <Link
                href={`/tutorials/${language}/${chapter.slug}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex min-h-12 items-start gap-3 rounded-xl px-3 py-2.5 text-sm leading-5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00] ${
                  isCurrent
                    ? "border-l-2 border-[#F05A00] bg-[#FFF2EB] font-semibold text-[#171717] shadow-xs dark:bg-[#F05A00]/10 dark:text-white"
                    : "text-[#667085] hover:bg-[#FAFAF8] hover:text-[#171717] dark:text-[#A7B0BF] dark:hover:bg-[#1A2230] dark:hover:text-white"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 font-mono text-xs ${isCurrent ? "font-bold text-[#F05A00] dark:text-[#FF9B6A]" : "text-[#8C95A6] opacity-70"}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block truncate">{chapter.title}</span>
                  <span className="mt-0.5 block text-xs font-normal text-[#8C95A6] dark:text-[#667085]">
                    About {chapter.minutes} min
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
      <details className="group rounded-2xl border border-[#E6E6E3] bg-white p-3 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] lg:hidden">
        <summary className="flex min-h-11 cursor-pointer touch-manipulation list-none items-center justify-between rounded-xl px-2 font-semibold text-[#171717] focus-visible:outline-2 focus-visible:outline-[#F05A00] dark:text-white">
          Chapters
          <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-180" />
        </summary>
        <div className="pt-3">{content}</div>
      </details>
      <aside className="hidden self-start rounded-2xl border border-[#E6E6E3] bg-white p-3.5 shadow-xs dark:border-[#232D3F] dark:bg-[#111722] lg:sticky lg:top-36 lg:block">
        <p className="px-3 pb-3 pt-2 text-[11px] font-bold uppercase tracking-wider text-[#8C95A6] dark:text-[#667085]">
          In this track
        </p>
        {content}
      </aside>
    </>
  )
}
