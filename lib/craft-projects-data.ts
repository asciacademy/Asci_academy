export interface ProjectMilestone {
  id: string;
  title: string;
  summary: string;
  tasks: string[];
}

export interface ProjectArchitectureNode {
  label: string;
  sublabel: string;
  tone: 'blue' | 'yellow' | 'green' | 'navy';
}

export interface ProjectBlueprint {
  slug: string;
  title: string;
  category: 'Full Stack' | 'Systems' | 'AI Tooling' | 'Frontend' | 'DevOps';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  description: string;
  technologies: string[];
  outcomes: string[];
  courseSlug: string;
  courseTitle: string;
  statusNote: string;
  architectureNodes: ProjectArchitectureNode[];
  previewHeader: string;
  previewLines: string[];
  milestones: ProjectMilestone[];
}

export const PROJECT_BLUEPRINTS: ProjectBlueprint[] = [
  {
    slug: 'job-portal-platform',
    title: 'Job Portal Platform',
    category: 'Full Stack',
    difficulty: 'Intermediate',
    duration: '6–8 hrs',
    description:
      'Design a full-stack candidate application pipeline with role-based permissions, search filters, and PostgreSQL row-level security.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    outcomes: [
      'Implement multi-role authentication & guarded routes',
      'Query relational schemas with indexed filtering',
      'Build accessible search, saved items & status tracking',
    ],
    courseSlug: 'sql-and-data-thinking',
    courseTitle: 'SQL & data thinking',
    statusNote: 'Capstone blueprint',
    architectureNodes: [
      { label: 'Next.js App Router', sublabel: 'Server Actions & SSR', tone: 'navy' },
      { label: 'Auth & Role Guard', sublabel: 'Student / Recruiter', tone: 'blue' },
      { label: 'PostgreSQL + RLS', sublabel: 'Indexed queries', tone: 'green' },
    ],
    previewHeader: 'schema.sql · opportunities_rls',
    previewLines: [
      'CREATE INDEX opp_kind_status_idx ON opportunities(status, kind);',
      'SELECT o.title, org.name FROM opportunities o',
      'JOIN organizations org ON org.id = o.organization_id',
      "WHERE o.status = 'published' ORDER BY o.deadline ASC;",
    ],
    milestones: [
      {
        id: 'schema',
        title: 'Relational schema & RLS boundaries',
        summary: 'Model organizations, opportunities, and applications with strict ownership rules.',
        tasks: [
          'Define foreign keys and composite indexes on status and deadline',
          'Add row-level policies separating student applicants and verified recruiters',
          'Seed realistic roles and verify query plans',
        ],
      },
      {
        id: 'discovery',
        title: 'Filterable opportunity marketplace',
        summary: 'Connect URL-backed search, category tabs, and work-mode filters.',
        tasks: [
          'Implement debounced keyword search across title, company, and skill tags',
          'Add bookmark toggle and persisted saved opportunities list',
          'Render clear empty states and pagination controls',
        ],
      },
      {
        id: 'pipeline',
        title: 'Application workflow & review desk',
        summary: 'Allow multi-step application submission and recruiter stage updates.',
        tasks: [
          'Validate cover note and portfolio links before submit',
          'Support withdraw action for active student applications',
          'Add recruiter status transitions (applied → shortlisted → hired)',
        ],
      },
    ],
  },
  {
    slug: 'distributed-kv-store',
    title: 'Distributed Key-Value Store',
    category: 'Systems',
    difficulty: 'Advanced',
    duration: '8–10 hrs',
    description:
      'Build an append-only storage engine with in-memory indexing, container packaging, and predictable crash recovery.',
    technologies: ['Python', 'Linux', 'Docker', 'HTTP APIs'],
    outcomes: [
      'Model durable write-ahead logs & fast dictionary lookups',
      'Containerize & test service endpoints reliably',
      'Benchmark compaction and cold-start replay latency',
    ],
    courseSlug: 'linux-command-line-and-containers',
    courseTitle: 'Linux command line & containers',
    statusNote: 'Systems blueprint',
    architectureNodes: [
      { label: 'HTTP Router', sublabel: 'GET / PUT / DELETE', tone: 'blue' },
      { label: 'In-Memory Index', sublabel: 'Key → Byte Offset', tone: 'yellow' },
      { label: 'Append-Only Log', sublabel: 'Docker Volume', tone: 'navy' },
    ],
    previewHeader: 'engine.py · wal_append',
    previewLines: [
      'def put(self, key: str, value: bytes) -> int:',
      '    offset = self.log_file.tell()',
      '    self.log_file.write(encode_record(key, value))',
      '    self.index[key] = offset; return offset',
    ],
    milestones: [
      {
        id: 'wal',
        title: 'Write-ahead log & binary framing',
        summary: 'Persist records sequentially on disk with length prefixes and CRC verification.',
        tasks: [
          'Design fixed header format (timestamp, key size, value size, checksum)',
          'Flush writes safely and handle partial-tail records on startup',
          'Verify cold-restart index reconstruction in unit tests',
        ],
      },
      {
        id: 'compaction',
        title: 'Log compaction & tombstones',
        summary: 'Reclaim disk space by merging superseded keys without blocking reads.',
        tasks: [
          'Write deletion tombstones for removed keys',
          'Implement background segment compaction and atomic swap',
          'Add read benchmarks comparing warm vs compacted segments',
        ],
      },
      {
        id: 'docker',
        title: 'Container packaging & health probes',
        summary: 'Ship reproducible multi-node containers using Docker Compose.',
        tasks: [
          'Write minimal multi-stage Dockerfile with non-root user',
          'Mount persistent volume for log segments',
          'Add /healthz endpoint and automated integration checks',
        ],
      },
    ],
  },
  {
    slug: 'autonomous-ai-code-reviewer',
    title: 'Autonomous AI Code Reviewer',
    category: 'AI Tooling',
    difficulty: 'Intermediate',
    duration: '5–7 hrs',
    description:
      'Create an automated pull-request checker that parses Python/JS diffs, flags anti-patterns, and runs structured diagnostics.',
    technologies: ['Python', 'Git', 'AST Parsing', 'REST APIs'],
    outcomes: [
      'Parse Git diffs & inspect syntax trees programmatically',
      'Detect common bugs, complexity traps & missing guards',
      'Ship clean CLI & GitHub workflow checks',
    ],
    courseSlug: 'python-for-problem-solving',
    courseTitle: 'Python for problem solving',
    statusNote: 'AI & tooling',
    architectureNodes: [
      { label: 'Git Diff Parser', sublabel: 'Changed hunks', tone: 'yellow' },
      { label: 'AST Rule Engine', sublabel: 'Python ast / checks', tone: 'blue' },
      { label: 'PR Annotation', sublabel: 'Actionable feedback', tone: 'green' },
    ],
    previewHeader: 'reviewer.py · check_ast',
    previewLines: [
      'tree = ast.parse(source_code)',
      'for node in ast.walk(tree):',
      '    if isinstance(node, ast.FunctionDef):',
      '        check_mutable_defaults(node)',
    ],
    milestones: [
      {
        id: 'diff',
        title: 'Git unified diff parser',
        summary: 'Extract modified file paths and added line ranges from PR patches.',
        tasks: [
          'Tokenize hunk headers (`@@ -a,b +c,d @@`) cleanly',
          'Filter ignored lockfiles and generated build artifacts',
          'Map changed line numbers back to AST function scopes',
        ],
      },
      {
        id: 'rules',
        title: 'AST diagnostic & complexity rules',
        summary: 'Flag mutable default args, bare excepts, nested loops, and unhandled nulls.',
        tasks: [
          'Implement Python `ast.NodeVisitor` rules with line/column coordinates',
          'Add severity classification (error, warning, suggestion)',
          'Write test fixtures covering positive and false-positive cases',
        ],
      },
      {
        id: 'cli',
        title: 'CLI & CI report formatter',
        summary: 'Emit human-readable Markdown summaries and JSON exit codes.',
        tasks: [
          'Format inline code suggestions with minimal context snippets',
          'Return non-zero exit status on high-severity findings',
          'Document setup inside a crisp project README',
        ],
      },
    ],
  },
  {
    slug: 'accessible-design-system-kit',
    title: 'Interactive UI Component Library',
    category: 'Frontend',
    difficulty: 'Beginner',
    duration: '4–6 hrs',
    description:
      'Build an accessible, keyboard-navigable React & CSS component kit with zero layout shift and responsive tokens.',
    technologies: ['HTML/CSS', 'JavaScript', 'React', 'ARIA'],
    outcomes: [
      'Author semantic modals, tabs & dropdowns with keyboard traps',
      'Structure design tokens for color, spacing & typography',
      'Test contrast, focus visibility & reduced-motion support',
    ],
    courseSlug: 'modern-html-css-and-javascript',
    courseTitle: 'Modern HTML, CSS & JavaScript',
    statusNote: 'Frontend craft',
    architectureNodes: [
      { label: 'Design Tokens', sublabel: 'CSS Custom Props', tone: 'yellow' },
      { label: 'Focus & ARIA', sublabel: 'WAI-ARIA Patterns', tone: 'blue' },
      { label: 'Preview Sandbox', sublabel: 'Responsive Grid', tone: 'green' },
    ],
    previewHeader: 'tokens.css · theme',
    previewLines: [
      ':root { --surface: #FFFDF8; --ink: #0B1020; }',
      '[role="tab"][aria-selected="true"] {',
      '  background: var(--ink); color: #FFFDF8;',
      '}',
    ],
    milestones: [
      {
        id: 'tokens',
        title: 'Token scale & typography hierarchy',
        summary: 'Establish consistent surface, ink, spacing, and focus-ring variables.',
        tasks: [
          'Audit foreground/background color pairs for WCAG AA contrast',
          'Define responsive clamp() fluid type sizes',
          'Add prefers-reduced-motion fallbacks',
        ],
      },
      {
        id: 'widgets',
        title: 'Keyboard-accessible interactive controls',
        summary: 'Build Tabs, Modal, Dropdown, and SearchCombobox with Escape & arrow navigation.',
        tasks: [
          'Implement Escape key close and outside-click dismissal',
          'Manage aria-expanded, aria-selected, and aria-controls attributes',
          'Verify full keyboard-only walkthrough without mouse clicks',
        ],
      },
    ],
  },
  {
    slug: 'git-release-automation-cli',
    title: 'Git Workflow & Release Checker',
    category: 'DevOps',
    difficulty: 'Beginner',
    duration: '3–5 hrs',
    description:
      'Automate branch hygiene, conventional commit validation, and changelog generation for team repositories.',
    technologies: ['Git', 'GitHub', 'CLI', 'Markdown'],
    outcomes: [
      'Inspect repository commit graphs and branch diffs safely',
      'Validate PR titles, semantic tags & release checklists',
      'Generate structured Markdown release notes automatically',
    ],
    courseSlug: 'git-and-github-basics',
    courseTitle: 'Git & GitHub basics',
    statusNote: 'Workflow automation',
    architectureNodes: [
      { label: 'Git Log Stream', sublabel: 'Commit metadata', tone: 'navy' },
      { label: 'Tag & SemVer', sublabel: 'Version bump', tone: 'blue' },
      { label: 'CHANGELOG.md', sublabel: 'Grouped notes', tone: 'yellow' },
    ],
    previewHeader: 'release.sh · changelog',
    previewLines: [
      'git log v1.2.0..HEAD --pretty=format:"%h %s"',
      'parse_commits --group feat,fix,docs',
      'emit_markdown > CHANGELOG.md',
    ],
    milestones: [
      {
        id: 'commits',
        title: 'Commit parser & validator',
        summary: 'Parse commit prefixes (`feat:`, `fix:`, `docs:`) and flag malformed messages.',
        tasks: [
          'Read git commit range between latest tag and HEAD',
          'Group changes cleanly by category and scope',
          'Handle breaking change annotations',
        ],
      },
      {
        id: 'changelog',
        title: 'Automated release notes & tag check',
        summary: 'Output a clean Markdown changelog ready for GitHub Releases.',
        tasks: [
          'Compute next semantic version bump automatically',
          'Format contributor attribution and PR references',
          'Verify dry-run output before creating release tags',
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectBlueprint | undefined {
  return PROJECT_BLUEPRINTS.find((p) => p.slug === slug);
}
