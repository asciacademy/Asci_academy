import Link from "next/link"
import { Search } from "lucide-react"
import { HeroVisual } from "./hero-visual"

const suggestedSearches = ["Python", "AI & ML", "Web development"]

export function HeroSection() {
  return (
    <section className="w-full border-b border-[#E2E8F0] bg-[#FFFFFF] dark:border-[#232D3F] dark:bg-[#0B0E14]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="lg:col-span-6">
          <p className="mb-4 text-sm font-semibold text-[#667085] dark:text-[#A7B0BF]">
            Practical technology learning, from fundamentals to projects
          </p>
          <h1 className="max-w-[650px] text-[40px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0F172A] dark:text-white sm:text-5xl lg:text-[56px]">
            Build the skills companies actually need.
          </h1>
          <p className="mt-5 max-w-[560px] text-base leading-7 text-[#667085] dark:text-[#A7B0BF] sm:text-lg">
            Learn through structured courses, hands-on practice, projects, and career tools—with a clear next step at every stage.
          </p>

          <form action="/search" method="get" role="search" className="mt-7 flex w-full max-w-[600px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] focus-within:border-[#0D6EFD] focus-within:ring-2 focus-within:ring-[#0D6EFD]/15 dark:border-[#303847] dark:bg-[#111722]">
            <Search aria-hidden="true" className="ml-2 h-5 w-5 shrink-0 text-[#667085] dark:text-[#A7B0BF]" />
            <label htmlFor="home-search" className="sr-only">Search courses, skills, and learning paths</label>
            <input
              id="home-search"
              type="search"
              name="q"
              placeholder="Search courses, skills, and learning paths"
              className="h-11 min-w-0 flex-1 bg-transparent px-1 text-sm text-[#0F172A] outline-none placeholder:text-[#8C95A6] dark:text-white"
            />
            <button type="submit" className="inline-flex h-11 shrink-0 items-center justify-center rounded-[9px] bg-[#0D6EFD] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0B5ED7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]/50">
              Search
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#667085] dark:text-[#A7B0BF]">
            <span className="font-medium">Popular:</span>
            {suggestedSearches.map((term) => (
              <Link key={term} href={`/search?q=${encodeURIComponent(term)}`} className="rounded-sm underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#0952BD] hover:decoration-[#0D6EFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD] dark:decoration-[#4B5563]">
                {term}
              </Link>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/courses" className="inline-flex min-h-11 items-center justify-center rounded-[9px] bg-[#0D6EFD] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0B5ED7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]/50">
              Explore courses
            </Link>
            <Link href="/paths" className="inline-flex min-h-11 items-center justify-center rounded-[9px] border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F5F9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]/50 dark:border-[#303847] dark:bg-[#111722] dark:text-white dark:hover:bg-[#171E2A]">
              Browse learning paths
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
