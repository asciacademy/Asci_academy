'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  Breadcrumbs,
  NotebookPanel,
  PaperCard,
  ProgressIndicator,
  SketchBorder,
  SketchCheckmark,
} from '@/components/tactile';
import type { ProjectBlueprint } from '@/lib/craft-projects-data';

const NODE_STYLE = {
  navy: 'border-[#0A192D] bg-[#0A192D] text-white',
  blue: 'border-[#0D6EFD] bg-[#E9F4FF] text-[#0A192D]',
  yellow: 'border-[#0A192D] bg-[#FFF8DE] text-[#0A192D]',
  green: 'border-[#049A51] bg-[#DEF7EB] text-[#03743D]',
} as const;

export default function ProjectWorkspaceClient({
  project,
  signedIn,
}: {
  project: ProjectBlueprint;
  signedIn: boolean;
}) {
  const storageKey = `asci:project:${project.slug}`;
  const allTaskIds = project.milestones.flatMap((m) =>
    m.tasks.map((_, ti) => `${m.id}:${ti}`),
  );

  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [repoUrl, setRepoUrl] = useState('');
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as { tasks?: Record<string, boolean>; repoUrl?: string };
          if (parsed.tasks) setCompleted(parsed.tasks);
          if (parsed.repoUrl) setRepoUrl(parsed.repoUrl);
        }
      } catch {
        // ignore storage errors
      }
    });
    return () => { active = false; };
  }, [storageKey]);

  const persist = (nextTasks: Record<string, boolean>, nextRepo = repoUrl) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ tasks: nextTasks, repoUrl: nextRepo }));
    } catch {
      // ignore
    }
  };

  const toggleTask = (taskId: string) => {
    const next = { ...completed, [taskId]: !completed[taskId] };
    setCompleted(next);
    persist(next);
  };

  const doneCount = allTaskIds.filter((id) => completed[id]).length;
  const pct = allTaskIds.length ? (doneCount / allTaskIds.length) * 100 : 0;

  const handleSaveSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = repoUrl.trim();
    if (!cleaned) return;
    persist(completed, cleaned);
    setSubmittedNote('Repository link saved in this browser workspace.');
  };

  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
          { label: project.title },
        ]}
      />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* Main Workspace */}
        <div className="min-w-0 space-y-6">
          <PaperCard className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <SketchBorder tone="yellow">{project.difficulty}</SketchBorder>
              <span className="tl-mono rounded-md border border-[var(--tl-rule)] bg-[var(--tl-paper)] px-2.5 py-1 text-[12px] font-semibold text-[var(--tl-ink)]">
                {project.category}
              </span>
              <span className="tl-mono inline-flex items-center gap-1 text-[12.5px] font-semibold text-[var(--tl-ink-muted)]">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                {project.duration}
              </span>
            </div>

            <h1 className="tl-display mt-4 text-[clamp(1.9rem,3vw,2.65rem)]">
              {project.title}
            </h1>
            <p className="mt-3 max-w-[65ch] text-[15.5px] leading-relaxed text-[var(--tl-ink-soft)]">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="tl-mono rounded-md border border-[var(--tl-rule-strong)] bg-[var(--tl-paper)] px-2.5 py-1 text-[12px] font-semibold text-[var(--tl-ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-[var(--tl-rule)] pt-5">
              <h2 className="text-[16px] font-bold text-[var(--tl-ink)]">Learning Outcomes</h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-[14px] text-[var(--tl-ink-soft)]">
                    <SketchCheckmark className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </PaperCard>

          {/* Technical Architecture Diagram & Code Preview */}
          <PaperCard className="p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="tl-display text-[20px]">System Architecture &amp; Preview</h2>
              <span className="tl-hand text-[17px] font-bold text-[var(--tl-blue)]">
                Blueprint topology
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {project.architectureNodes.map((node, idx) => (
                <div
                  key={node.label}
                  className={`relative rounded-xl border-2 p-4 ${NODE_STYLE[node.tone]}`}
                >
                  <p className="tl-mono text-[10.5px] font-bold uppercase opacity-75">
                    Layer 0{idx + 1}
                  </p>
                  <p className="mt-1 text-[15px] font-bold">{node.label}</p>
                  <p className="mt-0.5 text-[12.5px] opacity-80">{node.sublabel}</p>
                </div>
              ))}
            </div>

            <NotebookPanel variant="navy" label={project.previewHeader} className="mt-5 p-4">
              <pre className="tl-mono overflow-x-auto text-[12.5px] leading-[1.65] text-[#E4F9FD]">
                <code>{project.previewLines.join('\n')}</code>
              </pre>
            </NotebookPanel>
          </PaperCard>

          {/* Milestones & Interactive Tasks */}
          <section aria-label="Project milestones" className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="tl-display text-[22px]">Milestones &amp; Build Tasks</h2>
              <span className="tl-mono text-[13px] font-bold text-[var(--tl-blue)]">
                {doneCount} / {allTaskIds.length} completed
              </span>
            </div>

            <div className="space-y-4">
              {project.milestones.map((ms, mi) => {
                const msDone = ms.tasks.filter((_, ti) => completed[`${ms.id}:${ti}`]).length;
                return (
                  <PaperCard key={ms.id} className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="tl-mono grid h-7 min-w-7 place-items-center rounded-md bg-[var(--tl-blue-soft)] px-2 text-[12px] font-bold text-[var(--tl-blue)]">
                          M{mi + 1}
                        </span>
                        <h3 className="text-[17px] font-bold text-[var(--tl-ink)]">
                          {ms.title}
                        </h3>
                      </div>
                      <span className="tl-mono text-[12px] font-semibold text-[var(--tl-ink-muted)]">
                        {msDone}/{ms.tasks.length} tasks
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14px] text-[var(--tl-ink-soft)]">{ms.summary}</p>

                    <ul className="mt-4 space-y-2 border-t border-[var(--tl-rule)] pt-3.5">
                      {ms.tasks.map((task, ti) => {
                        const tid = `${ms.id}:${ti}`;
                        const checked = Boolean(completed[tid]);
                        return (
                          <li key={tid}>
                            <button
                              type="button"
                              onClick={() => toggleTask(tid)}
                              aria-pressed={checked}
                              className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-[14px] transition-colors cursor-pointer ${
                                checked
                                  ? 'border-[#049A51]/35 bg-[#DEF7EB]/60 text-[#03743D]'
                                  : 'border-[#E5E9F0] bg-[#F6F8FA] text-[#0A192D] hover:border-[#C2D0E3]'
                              }`}
                            >
                              {checked ? (
                                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#229B5B]" />
                              ) : (
                                <Circle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--tl-ink-muted)]" />
                              )}
                              <span className={checked ? 'line-through' : 'font-medium'}>
                                {task}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </PaperCard>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Progress, Paired Course, Repo Draft */}
        <aside className="space-y-4 lg:sticky lg:top-24">
          <PaperCard className="space-y-4 p-5">
            <h2 className="text-[16px] font-bold text-[var(--tl-ink)]">Workspace Progress</h2>
            <ProgressIndicator value={pct} label="Milestones completed" />
            <p className="text-[12.5px] text-[var(--tl-ink-muted)]">
              Checklist progress saves locally in this browser while you build.
            </p>
          </PaperCard>

          <PaperCard accentCorner="blue" className="space-y-3 p-5">
            <p className="tl-mono text-[11px] font-bold uppercase tracking-wider text-[var(--tl-blue)]">
              Paired Foundation Course
            </p>
            <h3 className="text-[16.5px] font-bold text-[var(--tl-ink)]">
              {project.courseTitle}
            </h3>
            <p className="text-[13.5px] text-[var(--tl-ink-soft)]">
              Review concepts, run quizzes, and pass automated code checks before finishing this build.
            </p>
            <Link
              href={`/courses/${project.courseSlug}`}
              className="tl-btn tl-btn-primary w-full !text-[13.5px]"
            >
              <BookOpen className="h-4 w-4" aria-hidden />
              <span>Open Course</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </PaperCard>

          <PaperCard className="space-y-3 p-5">
            <h3 className="text-[15.5px] font-bold text-[var(--tl-ink)]">
              Repository &amp; Showcase Link
            </h3>
            <form onSubmit={handleSaveSubmission} className="space-y-2.5">
              <label htmlFor="project-repo-url" className="sr-only">
                GitHub repository URL
              </label>
              <input
                id="project-repo-url"
                type="url"
                value={repoUrl}
                onChange={(e) => {
                  setRepoUrl(e.target.value);
                  setSubmittedNote(null);
                }}
                placeholder="https://github.com/you/project"
                className="doodle-input !text-[13.5px]"
              />
              <button type="submit" className="tl-btn tl-btn-secondary w-full !min-h-[38px] !text-[13px]">
                Save Draft Link
              </button>
              {submittedNote && (
                <p role="status" className="text-[12.5px] font-semibold text-[#166B3E]">
                  {submittedNote}
                </p>
              )}
            </form>

            <div className="space-y-2 border-t border-[var(--tl-rule)] pt-3 text-[13px] font-semibold">
              <Link href="/practice" className="flex items-center gap-2 text-[var(--tl-blue)] hover:underline">
                <Code2 className="h-4 w-4" aria-hidden /> Test logic in Practice Arena
              </Link>
              <Link href="/axel" className="flex items-center gap-2 text-[var(--tl-blue)] hover:underline">
                <Sparkles className="h-4 w-4" aria-hidden /> Ask Axel to inspect a snippet
              </Link>
              {signedIn && (
                <Link href="/dashboard/community" className="flex items-center gap-2 text-[var(--tl-blue)] hover:underline">
                  <Terminal className="h-4 w-4" aria-hidden /> Share feedback thread in Community
                </Link>
              )}
            </div>
          </PaperCard>
        </aside>
      </div>
    </div>
  );
}
