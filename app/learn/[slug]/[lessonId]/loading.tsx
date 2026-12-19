export default function LessonLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <header className="glass-navbar sticky top-0 z-30 flex h-14 items-center gap-3 px-4 sm:px-6">
        <div className="skeleton h-7 w-7 rounded-lg" />
        <span className="h-5 w-px bg-navy-border" />
        <div className="skeleton h-4 w-48" />
        <div className="skeleton ml-auto hidden h-3 w-40 sm:block" />
      </header>
      <div className="mx-auto flex w-full max-w-[1400px] flex-1">
        <aside className="hidden w-[300px] shrink-0 border-r border-navy-border bg-white/80 p-4 lg:block">
          <div className="space-y-5">
            {[0, 1, 2].map((m) => (
              <div key={m} className="space-y-2">
                <div className="skeleton h-3 w-32" />
                <div className="skeleton h-8 w-full rounded-lg" />
                <div className="skeleton h-8 w-5/6 rounded-lg" />
              </div>
            ))}
          </div>
        </aside>
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-[820px] space-y-5">
            <div className="skeleton h-3.5 w-44" />
            <div className="skeleton h-9 w-3/4" />
            <div className="glass-card space-y-4 p-6 sm:p-8">
              <div className="skeleton h-6 w-48" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-11/12" />
              <div className="skeleton h-4 w-4/5" />
              <div className="skeleton h-32 w-full rounded-xl" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-2/3" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
