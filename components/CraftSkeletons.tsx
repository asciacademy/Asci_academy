import React from 'react';

export function CourseCardSkeleton() {
  return (
    <div className="glass-card overflow-hidden">
      <div className="skeleton aspect-[16/9] rounded-none" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-3 w-24" />
        <div className="skeleton h-5 w-4/5" />
        <div className="skeleton h-3.5 w-full" />
        <div className="flex gap-3 pt-2">
          <div className="skeleton h-3 w-16" />
          <div className="skeleton h-3 w-16" />
        </div>
      </div>
    </div>
  );
}

export function CareersSkeleton() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2.5">
          <div className="skeleton h-4 w-20" />
          <div className="skeleton h-9 w-72" />
          <div className="skeleton h-4 w-96 max-w-full" />
        </div>
        <div className="skeleton h-5 w-32" />
      </div>
      <div className="flex gap-2 pb-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton h-10 w-28 rounded-full" />
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="glass-card h-44 space-y-3 p-5">
            <div className="skeleton h-3.5 w-28" />
            <div className="skeleton h-5 w-4/5" />
            <div className="flex gap-2 pt-1">
              <div className="skeleton h-5 w-16 rounded-full" />
              <div className="skeleton h-5 w-20 rounded-full" />
            </div>
            <div className="skeleton mt-auto h-3 w-2/3" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function PublicHeaderSkeleton() {
  return (
    <div className="border-b border-[#E5E9F0] bg-white/95">
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between px-4 sm:px-6">
        <div className="skeleton h-8 w-36" />
        <div className="hidden gap-5 lg:flex">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-4 w-16" />
          ))}
        </div>
        <div className="skeleton h-9 w-28 rounded-full" />
      </div>
    </div>
  );
}
