import Link from 'next/link'

export default function SectionNotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center space-y-4">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Instructor Studio page not found</h2>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        The page you requested does not exist or may have moved.
      </p>
      <div className="flex items-center justify-center gap-3">
        <Link
          href="/studio"
          className="rounded-lg bg-[#0D6EFD] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          Open Instructor Studio
        </Link>
        <Link
          href="/"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
        >
          Go home
        </Link>
      </div>
    </div>
  )
}
