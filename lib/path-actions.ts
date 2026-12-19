'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession, requireProfile } from '@/lib/auth';
import { slugify } from '@/lib/courses';

type ActionState = { error?: string; message?: string } | null;

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const opt = (f: FormData, k: string) => str(f, k) || null;
const friendly = (msg: string) =>
  msg.includes('duplicate key') ? 'That already exists.' : msg.replace(/^.*?ERROR:\s*/, '');

const admin = () => requireProfile(['admin']);
const refresh = (id?: string) => {
  revalidateTag('catalog', 'max');
  revalidatePath('/dashboard/admin/paths');
  if (id) revalidatePath(`/dashboard/admin/paths/${id}`);
  revalidatePath('/paths', 'layout');
  revalidatePath('/');
};

// ─────────────── Admin: paths ───────────────
export async function createPath(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await admin();
  const title = str(form, 'title');
  if (title.length < 3) return { error: 'Give the path a title (at least 3 characters).' };
  const base = slugify(title) || 'path';
  for (let attempt = 0; attempt < 4; attempt++) {
    const slug = attempt === 0 ? base : `${base.slice(0, 73)}-${Math.random().toString(36).slice(2, 7)}`;
    const { data, error } = await supabase.from('paths').insert({ title, slug, subtitle: opt(form, 'subtitle') }).select('id').single();
    if (!error && data) {
      refresh();
      redirect(`/dashboard/admin/paths/${data.id}`);
    }
    if (error && !error.message.includes('duplicate key')) return { error: friendly(error.message) };
  }
  return { error: 'Could not create a unique link for this path. Try a different title.' };
}

export async function updatePath(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await admin();
  const id = str(form, 'id');
  const title = str(form, 'title');
  if (title.length < 3) return { error: 'The title needs at least 3 characters.' };
  const cover = str(form, 'cover_url');
  if (cover && !/^https:\/\/\S+\.\S+/.test(cover)) return { error: 'The cover image must be a full https:// link.' };
  const slug = slugify(str(form, 'slug'));
  if (!slug) return { error: 'The link can only use letters, numbers and dashes.' };
  const { error } = await supabase
    .from('paths')
    .update({
      title,
      slug,
      subtitle: opt(form, 'subtitle'),
      description: opt(form, 'description'),
      cover_url: cover || null,
      sequential: form.get('sequential') === 'on',
    })
    .eq('id', id);
  if (error) return { error: friendly(error.message) };
  refresh(id);
  return { message: 'Path saved.' };
}

export async function setPathStatus(form: FormData) {
  const { supabase } = await admin();
  const id = str(form, 'id');
  const to = str(form, 'to');
  if (!['draft', 'published', 'archived'].includes(to)) return;
  if (to === 'published') {
    const { count } = await supabase.from('path_courses').select('course_id', { count: 'exact', head: true }).eq('path_id', id);
    if (!count) redirect(`/dashboard/admin/paths/${id}?error=${encodeURIComponent('Add at least one course before publishing.')}`);
  }
  await supabase.from('paths').update({ status: to }).eq('id', id);
  refresh(id);
}

export async function deletePath(form: FormData) {
  const { supabase } = await admin();
  await supabase.from('paths').delete().eq('id', str(form, 'id'));
  refresh();
  redirect('/dashboard/admin/paths');
}

export async function addPathCourse(form: FormData) {
  const { supabase } = await admin();
  const pathId = str(form, 'path_id');
  const courseId = str(form, 'course_id');
  if (!courseId) return;
  const { data } = await supabase.from('path_courses').select('position').eq('path_id', pathId).order('position', { ascending: false }).limit(1);
  await supabase.from('path_courses').insert({ path_id: pathId, course_id: courseId, position: (data?.[0]?.position ?? -1) + 1 });
  refresh(pathId);
}

export async function removePathCourse(form: FormData) {
  const { supabase } = await admin();
  const pathId = str(form, 'path_id');
  await supabase.from('path_courses').delete().eq('path_id', pathId).eq('course_id', str(form, 'course_id'));
  refresh(pathId);
}

export async function movePathCourse(form: FormData) {
  const { supabase } = await admin();
  const pathId = str(form, 'path_id');
  const courseId = str(form, 'course_id');
  const up = str(form, 'dir') === 'up';
  const { data: rows } = await supabase.from('path_courses').select('course_id, position').eq('path_id', pathId).order('position');
  const list = rows ?? [];
  const i = list.findIndex((r) => r.course_id === courseId);
  const j = up ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= list.length) return;
  // Re-number so positions are unique even if older rows shared one.
  [list[i], list[j]] = [list[j], list[i]];
  await Promise.all(list.map((r, n) => supabase.from('path_courses').update({ position: n }).eq('path_id', pathId).eq('course_id', r.course_id)));
  refresh(pathId);
}

// ─────────────── Learners ───────────────
export async function joinPath(form: FormData) {
  const slug = str(form, 'slug');
  const { supabase, userId, profile } = await getSession();
  if (!userId) redirect(`/auth/login?next=${encodeURIComponent(`/paths/${slug}`)}`);
  if (!profile?.onboarded) redirect('/onboarding');
  const { error } = await supabase.from('path_enrollments').insert({ path_id: str(form, 'path_id') });
  if (error && !error.message.includes('duplicate key')) {
    redirect(`/paths/${slug}?error=${encodeURIComponent(friendly(error.message))}`);
  }
  revalidatePath(`/paths/${slug}`);
  revalidatePath('/dashboard/learning');
}

export async function leavePath(form: FormData) {
  const { supabase, profile } = await requireProfile();
  await supabase.from('path_enrollments').delete().eq('path_id', str(form, 'path_id')).eq('user_id', profile.id);
  revalidatePath(`/paths/${str(form, 'slug')}`);
  revalidatePath('/dashboard/learning');
}
