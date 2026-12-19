import { CourseCardSkeleton } from '@/components/CraftSkeletons';

export default function MyLearningLoading() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="skeleton h-8 w-44" />
          <div className="skeleton h-4 w-80 max-w-full" />
        </div>
        <div className="skeleton h-10 w-36 rounded-xl" />
      </div>
      <div className="glass-card overflow-hidden sm:flex">
        <div className="skeleton aspect-[16/9] rounded-none sm:aspect-auto sm:w-[320px]" />
        <div className="flex-1 space-y-3 p-6">
          <div className="skeleton h-3.5 w-32" />
          <div className="skeleton h-6 w-2/3" />
          <div className="skeleton h-2 w-80 max-w-full rounded-full" />
          <div className="skeleton h-10 w-28 rounded-xl" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <CourseCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
