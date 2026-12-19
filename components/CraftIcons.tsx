import React from 'react';

export type CraftIconKey =
  | 'python'
  | 'fullstack'
  | 'frontend'
  | 'backend'
  | 'cloud-devops'
  | 'data-sql'
  | 'ai-agent'
  | 'security-cert'
  | 'courses'
  | 'projects'
  | 'compete'
  | 'careers'
  | 'mentors';

export const CRAFT_ICON_SRC: Record<CraftIconKey, string> = {
  python: '/icons/craft/python.jpg',
  fullstack: '/icons/craft/fullstack.jpg',
  frontend: '/icons/craft/frontend.jpg',
  backend: '/icons/craft/backend.jpg',
  'cloud-devops': '/icons/craft/cloud-devops.jpg',
  'data-sql': '/icons/craft/data-sql.jpg',
  'ai-agent': '/icons/craft/ai-agent.jpg',
  'security-cert': '/icons/craft/security-cert.jpg',
  courses: '/icons/craft/courses.jpg',
  projects: '/icons/craft/projects.jpg',
  compete: '/icons/craft/compete.jpg',
  careers: '/icons/craft/careers.jpg',
  mentors: '/icons/craft/mentors.jpg',
};

export function resolveCraftIconKey(slug = '', topicSlug = '', title = ''): CraftIconKey {
  const key = `${topicSlug} ${slug} ${title}`.toLowerCase();
  if (key.includes('python') || key.includes('programming')) return 'python';
  if (key.includes('frontend') || key.includes('css') || key.includes('html') || key.includes('react')) return 'frontend';
  if (key.includes('web') || key.includes('javascript') || key.includes('full')) return 'fullstack';
  if (key.includes('sql') || key.includes('data') || key.includes('analytics')) return 'data-sql';
  if (key.includes('backend') || key.includes('api') || key.includes('server')) return 'backend';
  if (key.includes('cloud') || key.includes('devops') || key.includes('docker') || key.includes('linux')) return 'cloud-devops';
  if (key.includes('git') || key.includes('project') || key.includes('tools') || key.includes('ui') || key.includes('design')) return 'projects';
  if (key.includes('ai') || key.includes('axel') || key.includes('agent')) return 'ai-agent';
  if (key.includes('security') || key.includes('cert')) return 'security-cert';
  if (key.includes('hack') || key.includes('compet')) return 'compete';
  if (key.includes('career') || key.includes('job') || key.includes('intern') || key.includes('interview')) return 'careers';
  if (key.includes('mentor') || key.includes('live')) return 'mentors';
  return 'courses';
}

function renderProgrammingVector(name: CraftIconKey) {
  switch (name) {
    case 'python':
      return (
        <>
          <rect x="10" y="12" width="44" height="40" rx="10" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M10 22 H54" stroke="#0F172A" strokeWidth="2" />
          <circle cx="17" cy="17" r="1.8" fill="#0D6EFD" />
          <circle cx="23" cy="17" r="1.8" fill="#FDE047" />
          <path d="M22 31 L17 36 L22 41 M42 31 L47 36 L42 41" stroke="#0D6EFD" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35 29 L29 43" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="48" cy="15" r="7" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
          <text x="48" y="18" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontWeight="700" fontFamily="monospace">py</text>
        </>
      );
    case 'fullstack':
      return (
        <>
          <rect x="8" y="20" width="34" height="28" rx="7" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2.2" />
          <rect x="22" y="12" width="34" height="28" rx="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M28 22 H48 M28 29 H42" stroke="#0D6EFD" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="18" cy="40" r="5" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
          <path d="M46 42 L53 49" stroke="#0D6EFD" strokeWidth="2.6" strokeLinecap="round" />
        </>
      );
    case 'frontend':
      return (
        <>
          <rect x="10" y="12" width="44" height="40" rx="9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <rect x="10" y="12" width="44" height="11" rx="9" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="18" cy="17.5" r="1.8" fill="#0D6EFD" />
          <circle cx="24" cy="17.5" r="1.8" fill="#60A5FA" />
          <rect x="16" y="29" width="16" height="16" rx="4" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
          <path d="M37 32 H48 M37 38 H46 M37 44 H44" stroke="#0D6EFD" strokeWidth="2.3" strokeLinecap="round" />
        </>
      );
    case 'backend':
      return (
        <>
          <rect x="12" y="12" width="40" height="14" rx="5" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.2" />
          <rect x="12" y="30" width="40" height="14" rx="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="20" cy="19" r="2.5" fill="#0D6EFD" />
          <circle cx="20" cy="37" r="2.5" fill="#FDE047" stroke="#0F172A" strokeWidth="1.2" />
          <path d="M28 19 H45 M28 37 H45" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32 44 V53 M20 53 H44" stroke="#0D6EFD" strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'cloud-devops':
      return (
        <>
          <path d="M18 42 H47 C52 42, 55 38, 55 34 C55 30, 52 26, 48 26 C46 19, 39 15, 32 16 C25 16, 19 21, 18 28 C13 28, 10 32, 10 36 C10 40, 13 42, 18 42 Z" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M26 32 L22 36 L26 40 M38 32 L42 36 L38 40" stroke="#0D6EFD" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="48" cy="16" r="6" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
          <path d="M32 45 V53 M25 50 L32 54 L39 50" stroke="#0D6EFD" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'data-sql':
      return (
        <>
          <ellipse cx="32" cy="18" rx="18" ry="6.5" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M14 18 V44 C14 48, 50 48, 50 44 V18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <ellipse cx="32" cy="18" rx="18" ry="6.5" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M14 31 C14 35, 50 35, 50 31" stroke="#0D6EFD" strokeWidth="2.2" />
          <circle cx="49" cy="43" r="7" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
          <path d="M46.5 43 L48.5 45 L52 41" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'ai-agent':
      return (
        <>
          <rect x="14" y="16" width="36" height="32" rx="10" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M32 10 V16" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="9" r="3" fill="#FDE047" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="25" cy="30" r="3.5" fill="#0D6EFD" />
          <circle cx="39" cy="30" r="3.5" fill="#0D6EFD" />
          <path d="M25 39 H39" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'security-cert':
      return (
        <>
          <path d="M24 39 L19 55 L27 50 L32 56 L32 41" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M40 39 L45 55 L37 50 L32 56 L32 41" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="26" r="15" fill="#FFFFFF" stroke="#0D6EFD" strokeWidth="2.5" />
          <circle cx="32" cy="26" r="10.5" fill="#FEF9C3" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M27.5 26.5 L30.8 29.8 L37 22.8" stroke="#0D6EFD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'projects':
      return (
        <>
          <circle cx="20" cy="18" r="6" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="44" cy="22" r="6" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="26" cy="46" r="6" fill="#0D6EFD" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M20 24 V34 C20 39, 26 39, 26 40 M44 28 C44 37, 26 35, 26 40" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'compete':
      return (
        <>
          <path d="M20 14 H44 V28 C44 36, 38.5 41, 32 41 C25.5 41, 20 36, 20 28 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M20 18 H13 C13 26, 16.5 29, 20 29 M44 18 H51 C51 26, 47.5 29, 44 29" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32 41 V49 M23 50 H41" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 21 L34 25.5 L39 26 L35.2 29.3 L36.3 34 L32 31.4 L27.7 34 L28.8 29.3 L25 26 L30 25.5 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" strokeLinejoin="round" />
        </>
      );
    case 'careers':
      return (
        <>
          <rect x="11" y="21" width="42" height="30" rx="7" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M24 21 V16 C24 14, 26 13, 28 13 H36 C38 13, 40 14, 40 16 V21" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M11 33 H53" stroke="#0F172A" strokeWidth="2" />
          <rect x="28" y="29.5" width="8" height="7" rx="2" fill="#0D6EFD" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="49" cy="17" r="6.5" fill="#FDE047" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M46.5 17 L48.3 18.8 L51.8 15" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'mentors':
      return (
        <>
          <circle cx="25" cy="24" r="8" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M13 48 C13 40, 18 36, 25 36 C32 36, 37 40, 37 48" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="36" y="14" width="18" height="14" rx="5" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
          <path d="M41 21 H49" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'courses':
    default:
      return (
        <>
          <path d="M12 18 C20 15, 28 17, 32 22 C36 17, 44 15, 52 18 V47 C44 44, 36 46, 32 50 C28 46, 20 44, 12 47 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 22 V50" stroke="#0F172A" strokeWidth="2" />
          <path d="M18 26 H27 M18 33 H26 M37 26 H46 M37 33 H44" stroke="#0D6EFD" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="48" cy="15" r="7" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
          <path d="M45.5 15 L47.3 16.8 L50.8 13" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
  }
}

export function CraftIcon({
  name,
  size = 48,
  alt = '',
  className = '',
}: {
  name: CraftIconKey;
  size?: number;
  alt?: string;
  className?: string;
}) {
  return (
    <svg
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      className={`shrink-0 select-none ${className}`}
    >
      {renderProgrammingVector(name)}
    </svg>
  );
}
