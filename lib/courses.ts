import type { CourseLevel, Lesson } from './types';

export const LEVEL_LABEL: Record<CourseLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export const LESSON_KIND_LABEL: Record<Lesson['kind'], string> = {
  video: 'Video',
  reading: 'Reading',
  quiz: 'Quiz',
  code: 'Coding',
};

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
}

export function formatPaise(paise: number | null | undefined) {
  if (paise == null) return null;
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(paise / 100);
}

export function formatMinutes(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/**
 * Turns a YouTube or Vimeo page link into its embed URL.
 * Returns null for anything else, so only those two hosts are ever framed.
 */
export function videoEmbedUrl(raw: string | null | undefined) {
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;
  const host = url.hostname.replace(/^www\./, '');
  const idOk = (id: string | undefined | null): id is string => !!id && /^[\w-]{6,20}$/.test(id);

  if (host === 'youtu.be') {
    const id = url.pathname.slice(1);
    return idOk(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    const [, first, second] = url.pathname.split('/');
    const id = first === 'watch' ? url.searchParams.get('v') : ['embed', 'shorts', 'live'].includes(first) ? second : null;
    return idOk(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const parts = url.pathname.split('/').filter(Boolean);
    const idx = parts[0] === 'video' ? 1 : 0;
    const id = parts[idx];
    if (!id || !/^\d{5,12}$/.test(id)) return null;
    const hash = parts[idx + 1] ?? url.searchParams.get('h');
    return `https://player.vimeo.com/video/${id}${hash && /^[a-f0-9]{6,20}$/.test(hash) ? `?h=${hash}` : ''}`;
  }
  return null;
}

/** Lessons in syllabus order (modules by position, then lessons by position). */
export function orderLessons<T extends Pick<Lesson, 'module_id' | 'position'>>(
  modules: { id: string; position: number }[],
  lessons: T[],
) {
  const modPos = new Map(modules.map((m) => [m.id, m.position]));
  return [...lessons].sort(
    (a, b) => (modPos.get(a.module_id) ?? 0) - (modPos.get(b.module_id) ?? 0) || a.position - b.position,
  );
}
