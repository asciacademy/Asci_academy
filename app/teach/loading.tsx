import { PublicHeaderSkeleton } from '@/components/CraftSkeletons';

export default function TeachLoading() {
  return (
    <div className="min-h-screen bg-canvas">
      <PublicHeaderSkeleton />
      <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="space-y-5">
            <div className="skeleton h-5 w-28" />
            <div className="skeleton h-11 w-5/6" />
            <div className="skeleton h-4 w-full max-w-[540px]" />
            <div className="space-y-4 pt-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex gap-4">
                  <div className="skeleton h-11 w-11 shrink-0 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="skeleton h-4 w-40" />
                    <div className="skeleton h-3.5 w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-card h-96 space-y-4 p-6">
            <div className="skeleton h-6 w-48" />
            <div className="skeleton h-24 w-full rounded-xl" />
            <div className="skeleton h-10 w-full rounded-xl" />
            <div className="skeleton h-11 w-full rounded-xl" />
          </div>
        </div>
      </main>
    </div>
  );
}
