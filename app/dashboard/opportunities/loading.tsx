export default function OpportunitiesLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="skeleton h-8 w-48" />
        <div className="skeleton h-4 w-96 max-w-full" />
      </div>
      <div className="flex gap-2 overflow-hidden pb-1">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="skeleton h-9 w-24 shrink-0 rounded-full" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div className="glass-card hidden h-[420px] space-y-4 p-4 lg:block">
          <div className="skeleton h-5 w-24" />
          <div className="skeleton h-9 w-full rounded-xl" />
          <div className="skeleton h-9 w-full rounded-xl" />
          <div className="skeleton h-9 w-full rounded-xl" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="glass-card h-48 space-y-3 p-5">
              <div className="skeleton h-4 w-32" />
              <div className="skeleton h-5 w-4/5" />
              <div className="flex gap-2">
                <div className="skeleton h-5 w-20 rounded-md" />
                <div className="skeleton h-5 w-24 rounded-md" />
              </div>
              <div className="skeleton mt-auto h-4 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
