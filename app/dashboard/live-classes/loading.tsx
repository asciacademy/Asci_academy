export default function LiveClassesLoading() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="skeleton h-5 w-32" />
        <div className="skeleton h-8 w-44" />
        <div className="skeleton h-4 w-80 max-w-full" />
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="glass-card space-y-3 p-5">
            <div className="skeleton h-5 w-24 rounded-full" />
            <div className="skeleton h-6 w-4/5" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-9 w-32 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
