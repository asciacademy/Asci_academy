import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PracticeCatalog } from '@/components/academy/practice-catalog';

export const metadata: Metadata = {
  title: 'Practice Workbench | Dashboard',
  description: 'Interactive coding drills, browser tests, and language self-checks inside your dashboard.',
};

export default async function DashboardPracticeArenaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const value = (key: string) => (typeof params[key] === 'string' ? (params[key] as string) : '');
  const filters = {
    query: value('query'),
    language: value('language'),
    difficulty: value('difficulty'),
    topic: value('topic'),
    status: value('status'),
  };

  return (
    <div className="space-y-4">
      <Link
        href="/dashboard/practice"
        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0D6EFD] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> Back to Practice
      </Link>
      <PracticeCatalog key={JSON.stringify(filters)} filters={filters} />
    </div>
  );
}
