export default function DashboardLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading student workspace"
      className="space-y-7 animate-pulse select-none"
    >
      {/* Executive Welcome Hero Skeleton */}
      <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E2E2E2] bg-white p-6 lg:flex-row lg:items-center">
        <div className="space-y-2.5">
          <div className="h-5 w-36 rounded-full bg-[#DEEDFC]" />
          <div className="h-8 w-64 rounded-xl bg-[#E2E8F0]" />
          <div className="h-4 w-96 max-w-full rounded-md bg-[#F1F5F9]" />
        </div>
        <div className="flex gap-2.5">
          <div className="h-10 w-36 rounded-full bg-[#DEEDFC]" />
          <div className="h-10 w-28 rounded-full bg-[#F1F5F9]" />
        </div>
      </div>

      {/* 6 Unstop Category Quick-Tiles Skeleton */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-24 rounded-2xl border border-[#E2E8F0] bg-white p-3.5">
            <div className="h-8 w-8 rounded-xl bg-[#F1F5F9]" />
            <div className="mt-3 h-3.5 w-20 rounded bg-[#E2E8F0]" />
            <div className="mt-1.5 h-2.5 w-14 rounded bg-[#F1F5F9]" />
          </div>
        ))}
      </div>

      {/* 2-Column Split Portal Layout Skeleton */}
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="space-y-6 xl:col-span-8">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="h-40 rounded-2xl border border-[#DEEDFC] bg-[#F2F8FE]/70 p-5" />
            <div className="h-40 rounded-2xl border border-[#FDE68A] bg-[#FFF8DE]/70 p-5" />
          </div>

          <div className="space-y-3 rounded-2xl border border-[#E2E2E2] bg-white p-5">
            <div className="h-5 w-56 rounded bg-[#E2E8F0]" />
            <div className="h-9 w-72 rounded-full bg-[#F1F5F9]" />
            <div className="space-y-2 pt-2">
              <div className="h-14 rounded-xl bg-[#F6F8FA]" />
              <div className="h-14 rounded-xl bg-[#F6F8FA]" />
              <div className="h-14 rounded-xl bg-[#F6F8FA]" />
            </div>
          </div>
        </div>

        <div className="space-y-5 xl:col-span-4">
          <div className="h-64 rounded-2xl border border-[#E2E2E2] bg-white p-5" />
          <div className="h-56 rounded-2xl border border-[#E2E2E2] bg-white p-5" />
        </div>
      </div>
    </div>
  );
}
