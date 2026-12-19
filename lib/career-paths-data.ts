export interface CareerPathwaySpec {
  slug: string;
  title: string;
  subtitle: string;
  topicSlug: string;
  difficulty: 'Beginner to Intermediate' | 'Intermediate' | 'Beginner Friendly';
  estimatedWeeks: string;
  skills: string[];
  modules: string[];
  recommendedProjectSlug: string;
  recommendedProjectTitle: string;
  milestones: string[];
}

export const CAREER_PATHWAYS: CareerPathwaySpec[] = [
  {
    slug: 'ai-engineer',
    title: 'AI Engineer',
    subtitle: 'Python problem-solving, structured data querying, AST tooling, and automated software workflows.',
    topicSlug: 'data-ai',
    difficulty: 'Intermediate',
    estimatedWeeks: '8–10 weeks',
    skills: ['Python', 'SQL', 'Data Structures', 'AST Parsing', 'APIs'],
    modules: ['Python Core & Collections', 'SQL Aggregations & Modeling', 'Automated Code Diagnostics'],
    recommendedProjectSlug: 'autonomous-ai-code-reviewer',
    recommendedProjectTitle: 'Autonomous AI Code Reviewer',
    milestones: [
      'Complete Python for problem solving labs',
      'Pass SQL & data thinking assessments',
      'Ship Autonomous AI Code Reviewer capstone',
    ],
  },
  {
    slug: 'backend-developer',
    title: 'Backend Developer',
    subtitle: 'PostgreSQL data modeling, Linux fundamentals, Docker containers, and resilient HTTP APIs.',
    topicSlug: 'cloud-devops',
    difficulty: 'Intermediate',
    estimatedWeeks: '8–12 weeks',
    skills: ['PostgreSQL', 'Linux', 'Docker', 'Python', 'System Design'],
    modules: ['Relational Schema & RLS', 'Shell & Process Control', 'Container Packaging'],
    recommendedProjectSlug: 'distributed-kv-store',
    recommendedProjectTitle: 'Distributed Key-Value Store',
    milestones: [
      'Master SQL joins, indexing & constraints',
      'Build & containerize services in Linux',
      'Ship Distributed Key-Value Store capstone',
    ],
  },
  {
    slug: 'full-stack-developer',
    title: 'Full Stack Developer',
    subtitle: 'Semantic UI craft, TypeScript, relational databases, authentication, and Git collaboration.',
    topicSlug: 'web-development',
    difficulty: 'Beginner to Intermediate',
    estimatedWeeks: '10–12 weeks',
    skills: ['TypeScript', 'Next.js', 'PostgreSQL', 'HTML/CSS', 'Git'],
    modules: ['Modern HTML/CSS/JS', 'Database-Backed Apps', 'Git Team Workflows'],
    recommendedProjectSlug: 'job-portal-platform',
    recommendedProjectTitle: 'Job Portal Platform',
    milestones: [
      'Complete Web Foundations & SQL courses',
      'Pass browser coding assertions',
      'Ship Job Portal Platform capstone',
    ],
  },
  {
    slug: 'frontend-developer',
    title: 'Frontend Developer',
    subtitle: 'Accessible UI engineering, CSS Grid & Flexbox, JavaScript state, and interview readiness.',
    topicSlug: 'web-development',
    difficulty: 'Beginner Friendly',
    estimatedWeeks: '6–8 weeks',
    skills: ['HTML5', 'CSS Grid', 'JavaScript', 'Accessibility', 'UI Systems'],
    modules: ['Semantic Landmarks', 'Responsive Layout Systems', 'Interactive State & Testing'],
    recommendedProjectSlug: 'accessible-design-system-kit',
    recommendedProjectTitle: 'Interactive UI Component Library',
    milestones: [
      'Master semantic HTML & CSS layout',
      'Solve JavaScript array & DOM drills',
      'Ship Accessible UI Component Library',
    ],
  },
  {
    slug: 'data-scientist',
    title: 'Data Scientist',
    subtitle: 'Python algorithmic thinking, SQL joins and aggregations, and analytical data pipelines.',
    topicSlug: 'programming',
    difficulty: 'Beginner to Intermediate',
    estimatedWeeks: '8–10 weeks',
    skills: ['Python', 'SQL', 'Data Cleaning', 'Algorithms', 'Statistics'],
    modules: ['Python Data Collections', 'SQL Window & Group Queries', 'Analytical Workflows'],
    recommendedProjectSlug: 'autonomous-ai-code-reviewer',
    recommendedProjectTitle: 'Autonomous AI Code Reviewer',
    milestones: [
      'Solve Python word-frequency & data challenges',
      'Complete SQL & data thinking curriculum',
      'Verify skills with Course Pass certificate',
    ],
  },
];
