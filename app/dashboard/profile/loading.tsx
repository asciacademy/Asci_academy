export default function ProfileLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="skeleton h-8 w-36" />
        <div className="skeleton h-4 w-72 max-w-full" />
      </div>
      <div className="glass-card max-w-3xl space-y-5 p-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <div className="skeleton h-4 w-28" />
            <div className="skeleton h-10 w-full rounded-xl" />
          </div>
        ))}
        <div className="skeleton h-10 w-32 rounded-xl" />
      </div>
    </div>
  );
}
