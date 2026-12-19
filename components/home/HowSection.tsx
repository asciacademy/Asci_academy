const STEPS = [
  {
    title: 'Learn the fundamentals',
    body: 'Read crisp Markdown lessons and watch focused videos free. Every completed step saves automatically.',
  },
  {
    title: 'Practice in the browser',
    body: 'Test yourself with auto-graded quizzes and Python or JavaScript exercises without installing local runtimes.',
  },
  {
    title: 'Prove your work',
    body: 'Earn verifiable course and path certificates backed by public verification URLs anyone can check.',
  },
  {
    title: 'Apply to real openings',
    body: 'Take your skills and portfolio straight to verified internships, full-time roles, hackathons, and contests.',
  },
];

const BUILT_IN_TOOLS = [
  { tag: 'Markdown', label: 'Copyable code blocks', detail: 'One-click copy on Git, SQL and Docker snippets' },
  { tag: 'Instant', label: 'Auto-graded quizzes', detail: 'Explanations appear right after submission' },
  { tag: 'Pyodide', label: 'Browser JS and Python runner', detail: 'Executes test cases locally in Web Workers' },
];

export default function HowSection() {
  return (
    <section id="how" className="cv-section scroll-mt-20 py-16 sm:py-24">
      <div className="hm-container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="hm-display text-[clamp(2rem,2.8vw+0.8rem,3.25rem)] text-[var(--hm-ink)] lg:col-span-6">
            From first lesson to first offer
          </h2>
          <p className="max-w-[52ch] text-[16px] leading-relaxed text-[var(--hm-ink-2)] lg:col-span-6">
            Every course combines reading, video, interactive exercises, and verifiable proof inside one focused workspace.
          </p>
        </div>

        {/* Genuine <ol> in a 4-cell ruled Werkstatt grid */}
        <ol
          data-stagger
          className="mt-10 grid grid-cols-1 border-[3px] border-[var(--hm-ink)] bg-[var(--hm-paper-3)] divide-y-2 divide-[var(--hm-ink)] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x-2 lg:divide-y-0"
        >
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex flex-col justify-between p-6">
              <div>
                <p className="hm-num text-[42px] text-[var(--hm-ink)]" aria-hidden>
                  {i + 1}
                </p>
                <h3 className="hm-display mt-4 text-[19px] leading-[1.12] text-[var(--hm-ink)]">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--hm-ink-2)]">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Blackboard Band: Built-in Lesson Workspace */}
        <div className="hm-band-ink mt-8 border-[3px] border-[var(--hm-ink)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hm-paper-3)]/25 px-6 py-4">
            <h3 className="hm-display text-[18px] text-[var(--hm-paper-3)]">
              Built into every lesson
            </h3>
            <span className="font-[family-name:var(--hm-mono)] text-[12px] text-[var(--hm-yellow)]">
              Zero local setup
            </span>
          </div>

          <div className="grid divide-y divide-[var(--hm-paper-3)]/25 md:grid-cols-3 md:divide-x md:divide-y-0">
            {BUILT_IN_TOOLS.map((t) => (
              <div key={t.label} className="p-6">
                <span className="font-[family-name:var(--hm-mono)] text-[11.5px] font-medium text-[var(--hm-yellow)]">
                  {t.tag}
                </span>
                <p className="mt-2 text-[16px] font-bold text-white">{t.label}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--hm-paper-3)]/75">
                  {t.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
