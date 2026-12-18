export default function SectionLoading() {
  return (
    <div className="mx-auto max-w-[1240px] px-4 py-12" aria-busy="true" aria-label="Loading Instructor Studio">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="h-32 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-900" />
        <div className="h-32 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-900" />
        <div className="h-32 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-900" />
      </div>
    </div>
  )
}
