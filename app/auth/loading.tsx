export default function AuthLoading() {
  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[1fr_1.1fr]">
      <div className="hidden border-r border-navy/10 bg-lavender-subtle p-10 lg:flex lg:flex-col lg:justify-between">
        <div className="skeleton h-9 w-36" />
        <div className="my-auto max-w-[460px] space-y-4">
          <div className="skeleton h-7 w-48 rounded-full" />
          <div className="skeleton h-10 w-full" />
          <div className="skeleton h-4 w-5/6" />
        </div>
        <div className="skeleton h-3 w-32" />
      </div>
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="glass-card w-full max-w-[420px] space-y-4 p-8">
          <div className="skeleton h-8 w-44" />
          <div className="skeleton h-4 w-64" />
          <div className="skeleton h-11 w-full rounded-xl" />
          <div className="skeleton h-11 w-full rounded-xl" />
          <div className="skeleton h-11 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
