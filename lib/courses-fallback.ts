import type { Course, CourseLevel, CourseModule, LearningPath, Lesson, LessonKind, Topic } from '@/lib/types';
import type { FeaturedCourse, HomeCourse, HomeTopic } from '@/components/home/types';
import type { PathCardData } from '@/components/learn/PathCard';

export type FallbackCatalogCourse = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  cover_url: string | null;
  level: CourseLevel;
  instructor_name: string | null;
  topic_id: string | null;
  topic: { id?: string; slug: string; name: string } | null;
  lessonCount: number;
  minutes: number;
};

type FallbackCourseSpec = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  topicSlug: string;
  level: CourseLevel;
  instructorName: string;
  outcomes: string[];
  prerequisites: string[];
  modules: {
    id: string;
    title: string;
    lessons: {
      id: string;
      title: string;
      kind: LessonKind;
      minutes: number;
    }[];
  }[];
};

export const FALLBACK_TOPICS: Topic[] = [
  { id: 'topic-web', slug: 'web-development', name: 'Web development', position: 1 },
  { id: 'topic-prog', slug: 'programming', name: 'Programming fundamentals', position: 2 },
  { id: 'topic-data', slug: 'data-ai', name: 'Data & AI', position: 3 },
  { id: 'topic-tools', slug: 'tools-workflow', name: 'Tools & workflow', position: 4 },
  { id: 'topic-cloud', slug: 'cloud-devops', name: 'Cloud & DevOps', position: 5 },
  { id: 'topic-career', slug: 'career-skills', name: 'Career skills', position: 6 },
];

const TOPIC_BY_SLUG = new Map(FALLBACK_TOPICS.map((t) => [t.slug, t]));

const FALLBACK_SPECS: FallbackCourseSpec[] = [
  {
    id: 'seed-python-problem-solving',
    slug: 'python-for-problem-solving',
    title: 'Python for problem solving',
    subtitle: 'Variables, loops, functions, data structures and solving real coding problems in Python.',
    description:
      "Python is one of the clearest languages for learning how to break a problem into steps. You'll start with values and control flow, build reusable functions, work with lists and dictionaries, and test your solutions directly in the browser.\n\nEvery module ends with a hands-on exercise or checkpoint so you practice writing code, not just reading it.",
    topicSlug: 'programming',
    level: 'beginner',
    instructorName: 'ASCI Curriculum Team',
    outcomes: [
      'Store and transform text, numbers and booleans in Python',
      'Write conditionals and loops without off-by-one bugs',
      'Break logic into clean, testable functions',
      'Choose between lists, sets and dictionaries for fast lookups',
      'Solve beginner coding problems directly in the browser',
    ],
    prerequisites: [
      'No prior programming experience required',
      'Curiosity to experiment and test small snippets',
    ],
    modules: [
      {
        id: 'mod-py-1',
        title: 'Getting started with Python',
        lessons: [
          { id: 'les-py-1', title: 'How Python thinks: values, types and variables', kind: 'reading', minutes: 7 },
          { id: 'les-py-2', title: 'Input, strings and formatting', kind: 'reading', minutes: 8 },
        ],
      },
      {
        id: 'mod-py-2',
        title: 'Control flow and functions',
        lessons: [
          { id: 'les-py-3', title: 'Conditions and loops', kind: 'reading', minutes: 9 },
          { id: 'les-py-4', title: 'Writing reusable functions', kind: 'reading', minutes: 8 },
          { id: 'les-py-5', title: 'Practice: FizzBuzz classifier', kind: 'code', minutes: 12 },
        ],
      },
      {
        id: 'mod-py-3',
        title: 'Lists, dictionaries and strings',
        lessons: [
          { id: 'les-py-6', title: 'Lists and sets', kind: 'reading', minutes: 9 },
          { id: 'les-py-7', title: 'Dictionaries for counting and lookup', kind: 'reading', minutes: 10 },
          { id: 'les-py-8', title: 'Practice: Count word frequencies', kind: 'code', minutes: 15 },
        ],
      },
      {
        id: 'mod-py-4',
        title: 'Checkpoint',
        lessons: [{ id: 'les-py-9', title: 'Python fundamentals quiz', kind: 'quiz', minutes: 8 }],
      },
    ],
  },
  {
    id: 'seed-html-css-js',
    slug: 'modern-html-css-and-javascript',
    title: 'Modern HTML, CSS & JavaScript',
    subtitle: 'Build semantic pages, responsive Flexbox and Grid layouts, and interactive browser logic.',
    description:
      'Every web app—whether plain static HTML or Next.js—still ships HTML, CSS and JavaScript to the browser.\n\nThis course builds your fundamentals in order: accessible document structure first, modern Flexbox and Grid layout second, and clean JavaScript functions third.',
    topicSlug: 'web-development',
    level: 'beginner',
    instructorName: 'ASCI Curriculum Team',
    outcomes: [
      'Structure accessible pages using semantic HTML landmarks',
      'Build responsive layouts with Flexbox and CSS Grid',
      'Use modern JavaScript arrays, objects and pure functions',
      'Avoid common layout overflow and specificity traps',
    ],
    prerequisites: ['A modern web browser', 'Any text editor (VS Code recommended)'],
    modules: [
      {
        id: 'mod-web-1',
        title: 'Semantic HTML structure',
        lessons: [
          { id: 'les-web-1', title: 'Landmarks, headings and accessible forms', kind: 'reading', minutes: 8 },
          { id: 'les-web-2', title: 'The box model and responsive units', kind: 'reading', minutes: 7 },
        ],
      },
      {
        id: 'mod-web-2',
        title: 'CSS layout: Flexbox & Grid',
        lessons: [
          { id: 'les-web-3', title: 'Flexbox for one-dimensional rows and columns', kind: 'reading', minutes: 9 },
          { id: 'les-web-4', title: 'CSS Grid for two-dimensional page layouts', kind: 'reading', minutes: 10 },
        ],
      },
      {
        id: 'mod-web-3',
        title: 'JavaScript fundamentals',
        lessons: [
          { id: 'les-web-5', title: 'JavaScript arrays, objects and map/filter', kind: 'reading', minutes: 9 },
          { id: 'les-web-6', title: 'Practice: Filter and format course durations', kind: 'code', minutes: 12 },
        ],
      },
      {
        id: 'mod-web-4',
        title: 'Checkpoint',
        lessons: [{ id: 'les-web-7', title: 'HTML, CSS & JS quiz', kind: 'quiz', minutes: 8 }],
      },
    ],
  },
  {
    id: 'seed-sql-data',
    slug: 'sql-and-data-thinking',
    title: 'SQL & data thinking',
    subtitle: 'Query tables, filter and aggregate data, join relations and turn raw rows into answers.',
    description:
      'Whether you build backend services, dashboards or AI data pipelines, you eventually need to ask clear questions of relational data.\n\nThis course walks through SELECT, filtering, GROUP BY, joins and data sanity checks using everyday product tables.',
    topicSlug: 'data-ai',
    level: 'beginner',
    instructorName: 'ASCI Curriculum Team',
    outcomes: [
      'Filter, sort and paginate rows with SELECT, WHERE and ORDER BY',
      'Summarize metrics using COUNT, SUM, AVG and GROUP BY',
      'Combine related tables accurately with INNER and LEFT JOIN',
      'Spot duplicate-row traps when joining one-to-many tables',
    ],
    prerequisites: ['Basic familiarity with spreadsheets or tables'],
    modules: [
      {
        id: 'mod-sql-1',
        title: 'Tables and SELECT basics',
        lessons: [
          { id: 'les-sql-1', title: 'Filtering and sorting with SELECT', kind: 'reading', minutes: 8 },
          { id: 'les-sql-2', title: 'NULLs, DISTINCT and derived columns', kind: 'reading', minutes: 7 },
        ],
      },
      {
        id: 'mod-sql-2',
        title: 'Aggregations and grouping',
        lessons: [
          { id: 'les-sql-3', title: 'Summarizing with GROUP BY and HAVING', kind: 'reading', minutes: 9 },
          { id: 'les-sql-4', title: 'Conditional counts with FILTER / CASE', kind: 'reading', minutes: 8 },
        ],
      },
      {
        id: 'mod-sql-3',
        title: 'Joins and data pitfalls',
        lessons: [
          { id: 'les-sql-5', title: 'INNER JOIN vs LEFT JOIN', kind: 'reading', minutes: 10 },
          { id: 'les-sql-6', title: 'Spotting the fan-out join trap', kind: 'reading', minutes: 8 },
        ],
      },
      {
        id: 'mod-sql-4',
        title: 'Data check',
        lessons: [
          { id: 'les-sql-7', title: 'Practice: Group rows by topic', kind: 'code', minutes: 12 },
          { id: 'les-sql-8', title: 'SQL & data thinking quiz', kind: 'quiz', minutes: 8 },
        ],
      },
    ],
  },
  {
    id: 'seed-git-basics',
    slug: 'git-and-github-basics',
    title: 'Git & GitHub basics',
    subtitle: 'Track your code, undo mistakes, work on branches and share projects on GitHub.',
    description:
      "Git is the version-control tool almost every software team uses. This short, hands-on course takes you from installing Git to opening your first pull request on GitHub.\n\nYou'll type every command yourself in a terminal, so keep one open while you read. Each lesson is short and builds on the one before it.",
    topicSlug: 'tools-workflow',
    level: 'beginner',
    instructorName: 'ASCI Curriculum Team',
    outcomes: [
      'Explain what Git does and why teams rely on it',
      'Create a repository and record changes as commits',
      'Read history and see exactly what changed',
      'Undo mistakes without losing work',
      'Work on branches and merge them, including conflicts',
      'Publish a project on GitHub and open a pull request',
    ],
    prerequisites: [
      'You can open a terminal (Command Prompt, PowerShell, Terminal or a shell)',
      'A free GitHub account for the last module',
    ],
    modules: [
      {
        id: 'mod-git-1',
        title: 'Getting started',
        lessons: [
          { id: 'les-git-1', title: 'What Git is and why teams use it', kind: 'reading', minutes: 6 },
          { id: 'les-git-2', title: 'Install and configure Git', kind: 'reading', minutes: 8 },
        ],
      },
      {
        id: 'mod-git-2',
        title: 'Everyday Git',
        lessons: [
          { id: 'les-git-3', title: 'Your first repository: init, add, commit', kind: 'reading', minutes: 10 },
          { id: 'les-git-4', title: 'Reading history: status, log and diff', kind: 'reading', minutes: 8 },
          { id: 'les-git-5', title: 'Undoing changes safely', kind: 'reading', minutes: 10 },
        ],
      },
      {
        id: 'mod-git-3',
        title: 'Branches',
        lessons: [
          { id: 'les-git-6', title: 'Branches and switching', kind: 'reading', minutes: 8 },
          { id: 'les-git-7', title: 'Merging and resolving conflicts', kind: 'reading', minutes: 12 },
        ],
      },
      {
        id: 'mod-git-4',
        title: 'Working with GitHub',
        lessons: [
          { id: 'les-git-8', title: 'Push your repository to GitHub', kind: 'reading', minutes: 10 },
          { id: 'les-git-9', title: 'Pull requests and code review', kind: 'reading', minutes: 10 },
        ],
      },
    ],
  },
  {
    id: 'seed-linux-docker',
    slug: 'linux-command-line-and-containers',
    title: 'Linux command line & Docker basics',
    subtitle: 'Navigate the shell, manage permissions and processes, and package apps with Docker.',
    description:
      'Most production apps run on Linux inside containers. Learning the shell and Docker removes the mystery around servers, deployments and "it works on my machine" bugs.\n\nYou will cover filesystem navigation, permissions, pipes, environment variables and writing clean Dockerfiles.',
    topicSlug: 'cloud-devops',
    level: 'intermediate',
    instructorName: 'ASCI Curriculum Team',
    outcomes: [
      'Navigate filesystems, search logs and chain commands with pipes',
      'Read and set Unix file permissions safely',
      'Inspect running processes, ports and environment variables',
      'Write a clean Dockerfile and run containers locally',
    ],
    prerequisites: ['Comfort using a basic terminal (see Git & GitHub basics)'],
    modules: [
      {
        id: 'mod-ops-1',
        title: 'Shell navigation & files',
        lessons: [
          { id: 'les-ops-1', title: 'Essential shell navigation and inspection', kind: 'reading', minutes: 8 },
          { id: 'les-ops-2', title: 'Pipes, redirection and environment variables', kind: 'reading', minutes: 9 },
        ],
      },
      {
        id: 'mod-ops-2',
        title: 'Permissions, pipes & processes',
        lessons: [
          { id: 'les-ops-3', title: 'File permissions and executable scripts', kind: 'reading', minutes: 8 },
          { id: 'les-ops-4', title: 'Processes and listening ports', kind: 'reading', minutes: 7 },
        ],
      },
      {
        id: 'mod-ops-3',
        title: 'Containers with Docker',
        lessons: [
          { id: 'les-ops-5', title: 'Images vs containers and your first Dockerfile', kind: 'reading', minutes: 10 },
          { id: 'les-ops-6', title: 'Running, inspecting and cleaning up containers', kind: 'reading', minutes: 8 },
        ],
      },
      {
        id: 'mod-ops-4',
        title: 'Ops readiness check',
        lessons: [{ id: 'les-ops-7', title: 'Linux & Docker quiz', kind: 'quiz', minutes: 8 }],
      },
    ],
  },
  {
    id: 'seed-interviews-portfolios',
    slug: 'technical-interviews-and-portfolios',
    title: 'Technical interviews & engineering portfolios',
    subtitle: 'Write clear project READMEs, structure problem-solving explanations and prepare for coding interviews.',
    description:
      "Strong technical skills don't automatically turn into interview callbacks unless hiring teams can see how you think and what you've built.\n\nThis practical course covers proof-of-work portfolios, crisp engineering resumes, and a repeatable method for solving live coding questions.",
    topicSlug: 'career-skills',
    level: 'beginner',
    instructorName: 'ASCI Curriculum Team',
    outcomes: [
      'Turn class or side projects into credible portfolio pieces with clear READMEs',
      'Write concise, impact-focused resume bullets engineers respect',
      'Follow a structured 5-step approach in live coding interviews',
      'Communicate trade-offs, edge cases and complexity calmly',
    ],
    prerequisites: ['At least one small project or course repository you can improve'],
    modules: [
      {
        id: 'mod-car-1',
        title: 'Proof of work & GitHub profiles',
        lessons: [
          { id: 'les-car-1', title: 'What makes a project stand out on GitHub', kind: 'reading', minutes: 8 },
          { id: 'les-car-2', title: 'Writing commits and issues that show engineering maturity', kind: 'reading', minutes: 6 },
        ],
      },
      {
        id: 'mod-car-2',
        title: 'Resumes engineers actually read',
        lessons: [{ id: 'les-car-3', title: 'Writing impact-focused resume bullets', kind: 'reading', minutes: 8 }],
      },
      {
        id: 'mod-car-3',
        title: 'Approaching coding interviews',
        lessons: [
          { id: 'les-car-4', title: 'The 5-step live coding interview loop', kind: 'reading', minutes: 9 },
          { id: 'les-car-5', title: 'Practice: Two Sum indices', kind: 'code', minutes: 15 },
        ],
      },
      {
        id: 'mod-car-4',
        title: 'Readiness check',
        lessons: [{ id: 'les-car-6', title: 'Portfolio & interview quiz', kind: 'quiz', minutes: 6 }],
      },
    ],
  },
];

const FALLBACK_PATH_SPECS: {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  sequential: boolean;
  courseSlugs: string[];
}[] = [
  {
    id: 'seed-path-foundations',
    slug: 'software-craft-foundations',
    title: 'Software Craft Foundations',
    subtitle: 'Go from zero to building and shipping clean web & Python projects with Git.',
    description:
      'Start with version control, build solid problem-solving habits in Python, and learn how modern HTML, CSS and JavaScript fit together in the browser.',
    sequential: false,
    courseSlugs: [
      'git-and-github-basics',
      'python-for-problem-solving',
      'modern-html-css-and-javascript',
    ],
  },
  {
    id: 'seed-path-backend-career',
    slug: 'backend-and-career-starter',
    title: 'Data, Cloud & Career Starter',
    subtitle: 'Learn SQL, Linux & Docker, and turn your projects into interview-ready proof.',
    description:
      'Pair practical data querying and container workflows with the GitHub portfolio and interview habits hiring teams look for.',
    sequential: false,
    courseSlugs: [
      'git-and-github-basics',
      'sql-and-data-thinking',
      'linux-command-line-and-containers',
      'technical-interviews-and-portfolios',
    ],
  },
];

function summarizeSpec(spec: FallbackCourseSpec): FallbackCatalogCourse {
  const topic = TOPIC_BY_SLUG.get(spec.topicSlug) ?? null;
  const lessons = spec.modules.flatMap((m) => m.lessons);
  return {
    id: spec.id,
    slug: spec.slug,
    title: spec.title,
    subtitle: spec.subtitle,
    cover_url: null,
    level: spec.level,
    instructor_name: spec.instructorName,
    topic_id: topic?.id ?? null,
    topic: topic ? { id: topic.id, slug: topic.slug, name: topic.name } : null,
    lessonCount: lessons.length,
    minutes: lessons.reduce((sum, l) => sum + l.minutes, 0),
  };
}

export const FALLBACK_CATALOG_COURSES: FallbackCatalogCourse[] = FALLBACK_SPECS.map(summarizeSpec);

export const FALLBACK_PATH_CARDS: PathCardData[] = FALLBACK_PATH_SPECS.map((p) => ({
  slug: p.slug,
  title: p.title,
  subtitle: p.subtitle,
  cover_url: null,
  courseCount: p.courseSlugs.length,
}));

export function getFallbackLandingCatalog(): {
  courses: HomeCourse[];
  topics: HomeTopic[];
  featured: FeaturedCourse | null;
  paths: PathCardData[];
  lessonCount: number;
  practiceCount: number;
} {
  const courses: HomeCourse[] = FALLBACK_CATALOG_COURSES.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle,
    cover_url: c.cover_url,
    level: c.level,
    instructor_name: c.instructor_name,
    topic: c.topic ? { slug: c.topic.slug, name: c.topic.name } : null,
    lessonCount: c.lessonCount,
    minutes: c.minutes,
  }));

  const topics: HomeTopic[] = FALLBACK_TOPICS.map((t) => ({
    slug: t.slug,
    name: t.name,
    count: FALLBACK_CATALOG_COURSES.filter((c) => c.topic?.slug === t.slug).length,
  })).filter((t) => t.count > 0);

  const firstSpec = FALLBACK_SPECS[0];
  const firstCourse = courses[0];
  const featured: FeaturedCourse = {
    ...firstCourse,
    lessonCount: firstCourse.lessonCount ?? 0,
    minutes: firstCourse.minutes ?? 0,
    outline: firstSpec.modules
      .flatMap((m) => m.lessons)
      .slice(0, 4)
      .map((l) => ({ title: l.title, kind: l.kind })),
  };

  const allLessons = FALLBACK_SPECS.flatMap((s) => s.modules.flatMap((m) => m.lessons));
  const practiceCount = allLessons.filter((l) => l.kind === 'code' || l.kind === 'quiz').length;

  return {
    courses,
    topics,
    featured,
    paths: FALLBACK_PATH_CARDS,
    lessonCount: allLessons.length,
    practiceCount,
  };
}

export function getFallbackCourseDetail(slug: string): {
  course: Course;
  modules: CourseModule[];
  lessons: Lesson[];
} | null {
  const spec = FALLBACK_SPECS.find((s) => s.slug === slug);
  if (!spec) return null;
  const topic = TOPIC_BY_SLUG.get(spec.topicSlug) ?? null;
  const now = '2026-01-01T00:00:00.000Z';

  const course: Course = {
    id: spec.id,
    slug: spec.slug,
    title: spec.title,
    subtitle: spec.subtitle,
    description: spec.description,
    cover_url: null,
    topic_id: topic?.id ?? null,
    level: spec.level,
    outcomes: spec.outcomes,
    prerequisites: spec.prerequisites,
    instructor_id: 'seed-admin',
    instructor_name: spec.instructorName,
    status: 'published',
    review_note: null,
    pass_mark: 70,
    enrolled_count: 0,
    price_paise: null,
    submitted_at: now,
    published_at: now,
    created_at: now,
    updated_at: now,
    topic: topic ? { id: topic.id, slug: topic.slug, name: topic.name } : null,
  };

  const modules: CourseModule[] = spec.modules.map((m, idx) => ({
    id: m.id,
    course_id: spec.id,
    title: m.title,
    position: idx,
  }));

  const lessons: Lesson[] = spec.modules.flatMap((m) =>
    m.lessons.map((l, idx) => ({
      id: l.id,
      course_id: spec.id,
      module_id: m.id,
      title: l.title,
      kind: l.kind,
      position: idx,
      est_minutes: l.minutes,
      required: true,
      video_url: null,
      body_md: null,
      file_url: null,
      file_name: null,
      file_bytes: null,
      pass_only: false,
    })),
  );

  return { course, modules, lessons };
}

export function getFallbackPathDetail(slug: string): {
  path: LearningPath;
  courses: Pick<Course, 'id' | 'slug' | 'title' | 'subtitle' | 'cover_url' | 'level' | 'instructor_name'>[];
  lessons: { id: string; course_id: string; est_minutes: number | null }[];
} | null {
  const spec = FALLBACK_PATH_SPECS.find((p) => p.slug === slug);
  if (!spec) return null;
  const now = '2026-01-01T00:00:00.000Z';

  const path: LearningPath = {
    id: spec.id,
    slug: spec.slug,
    title: spec.title,
    subtitle: spec.subtitle,
    description: spec.description,
    cover_url: null,
    sequential: spec.sequential,
    status: 'published',
    created_at: now,
    updated_at: now,
  };

  const matchedSpecs = spec.courseSlugs
    .map((s) => FALLBACK_SPECS.find((c) => c.slug === s))
    .filter((c): c is FallbackCourseSpec => Boolean(c));

  const courses = matchedSpecs.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle,
    cover_url: null,
    level: c.level,
    instructor_name: c.instructorName,
  }));

  const lessons = matchedSpecs.flatMap((c) =>
    c.modules.flatMap((m) =>
      m.lessons.map((l) => ({
        id: l.id,
        course_id: c.id,
        est_minutes: l.minutes,
      })),
    ),
  );

  return { path, courses, lessons };
}
