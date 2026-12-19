export default function StudioLoading() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="skeleton h-8 w-44" />
          <div className="skeleton h-4 w-96 max-w-full" />
        </div>
        <div className="skeleton h-10 w-36 rounded-xl" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="glass-card space-y-3 p-5">
            <div className="skeleton h-5 w-5 rounded" />
            <div className="skeleton h-7 w-16" />
            <div className="skeleton h-3.5 w-24" />
          </div>
        ))}
      </div>
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="glass-card flex items-center gap-4 p-3">
            <div className="skeleton hidden h-[72px] w-[128px] rounded-xl sm:block" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-5 w-56" />
              <div className="skeleton h-3.5 w-40" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
