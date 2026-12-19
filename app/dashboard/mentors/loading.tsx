export default function MentorsLoading() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="skeleton h-5 w-40" />
        <div className="skeleton h-8 w-36" />
        <div className="skeleton h-4 w-96 max-w-full" />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="glass-card space-y-4 p-6">
            <div className="flex items-center gap-3">
              <div className="skeleton h-12 w-12 rounded-xl" />
              <div className="space-y-2">
                <div className="skeleton h-5 w-40" />
                <div className="skeleton h-3.5 w-52" />
              </div>
            </div>
            <div className="skeleton h-4 w-full" />
            <div className="flex flex-wrap gap-2">
              {[0, 1, 2].map((j) => (
                <div key={j} className="skeleton h-8 w-28 rounded-lg" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
