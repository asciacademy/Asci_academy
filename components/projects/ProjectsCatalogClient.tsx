'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FolderGit2, Search, X } from 'lucide-react';
import {
  FilterControl,
  PaperCard,
  ProjectCard,
  SectionHeading,
} from '@/components/tactile';
import type { ProjectBlueprint } from '@/lib/craft-projects-data';

export default function ProjectsCatalogClient({
  projects,
}: {
  projects: ProjectBlueprint[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (difficulty !== 'all' && p.difficulty.toLowerCase() !== difficulty) return false;
      if (needle) {
        const hay = `${p.title} ${p.description} ${p.technologies.join(' ')} ${p.category}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [projects, query, category, difficulty]);

  return (
    <div className="space-y-8">
      <SectionHeading
        as="h1"
        note="Build real systems · Technical blueprints"
        title="Build Projects That Prove Your Craft."
        subtitle="Pick an engineering blueprint, inspect the architecture preview, track your milestone checklist, and connect with paired ASCI courses."
        underlineColor="#FFC700"
        action={
          <Link href="/practice" className="tl-btn tl-btn-secondary !text-[13.5px]">
            <span>Open Practice Arena</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        }
      />

      <PaperCard className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="tl-search-pill flex flex-1 items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 focus-within:border-[#0D6EFD] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0D6EFD]/15">
            <Search className="h-4 w-4 shrink-0 text-[var(--tl-ink-muted)]" aria-hidden />
            <label htmlFor="projects-search" className="sr-only">
              Search projects
            </label>
            <input
              id="projects-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by stack, system, or project name (Python, Docker, Next.js...)"
              className="h-10 min-w-0 flex-1 bg-transparent text-[14px] text-[var(--tl-ink)] outline-none placeholder:text-[var(--tl-ink-subtle)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="rounded-md p-1 text-[var(--tl-ink-muted)] hover:bg-[var(--tl-paper-2)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <FilterControl
            label="Filter by difficulty"
            options={[
              { id: 'all', label: 'All levels' },
              { id: 'beginner', label: 'Beginner' },
              { id: 'intermediate', label: 'Intermediate' },
              { id: 'advanced', label: 'Advanced' },
            ]}
            activeId={difficulty}
            onChange={setDifficulty}
          />
        </div>

        <div className="border-t border-[var(--tl-rule)] pt-3.5">
          <FilterControl
            label="Filter by category"
            options={[
              { id: 'all', label: 'All Tracks' },
              { id: 'Full Stack', label: 'Full Stack' },
              { id: 'Systems', label: 'Systems' },
              { id: 'AI Tooling', label: 'AI Tooling' },
              { id: 'Frontend', label: 'Frontend' },
              { id: 'DevOps', label: 'DevOps' },
            ]}
            activeId={category}
            onChange={setCategory}
          />
        </div>
      </PaperCard>

      {filtered.length === 0 ? (
        <PaperCard className="p-10 text-center">
          <FolderGit2 className="mx-auto h-8 w-8 text-[var(--tl-blue)]" aria-hidden />
          <h2 className="mt-3 text-[18px] font-bold text-[var(--tl-ink)]">
            No project blueprints match those filters
          </h2>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
              setDifficulty('all');
            }}
            className="tl-btn tl-btn-secondary mt-4 !text-[13px]"
          >
            Reset Filters
          </button>
        </PaperCard>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard
              key={p.slug}
              project={{
                ...p,
                href: `/projects/${p.slug}`,
                actionLabel: 'Open Workspace',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
