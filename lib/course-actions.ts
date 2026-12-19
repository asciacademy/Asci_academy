'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession, requireProfile } from '@/lib/auth';
import { slugify, videoEmbedUrl } from '@/lib/courses';
import type { CourseLevel, LessonKind } from '@/lib/types';

type ActionState = { error?: string; message?: string } | null;

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const opt = (f: FormData, k: string) => str(f, k) || null;
const lines = (f: FormData, k: string, max = 12) =>
  str(f, k).split('\n').map((s) => s.trim().replace(/^[-*•]\s*/, '')).filter(Boolean).slice(0, max);
const friendly = (msg: string) =>
  msg.includes('duplicate key') ? 'That already exists.' : msg.replace(/^.*?ERROR:\s*/, '');
const isHttps = (v: string) => /^https:\/\/\S+\.\S+/.test(v);
const LEVELS: CourseLevel[] = ['beginner', 'intermediate', 'advanced'];
const level = (f: FormData): CourseLevel => (LEVELS.includes(str(f, 'level') as CourseLevel) ? (str(f, 'level') as CourseLevel) : 'beginner');

/** Rupees field → paise, or null when empty. Returns 'bad' for garbage. */
function rupees(f: FormData, k: string): number | null | 'bad' {
  const raw = str(f, k).replace(/[₹,\s]/g, '');
  if (!raw) return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0 || n > 1_000_000) return 'bad';
  return Math.round(n * 100);
}

const lessonKind = (f: FormData): LessonKind =>
  (['video', 'quiz', 'code'] as const).find((k) => k === str(f, 'kind')) ?? 'reading';

const studio = () => requireProfile(['instructor', 'admin']);
const refreshStudio = (courseId?: string) => {
  revalidateTag('catalog', 'max');
  revalidatePath('/dashboard/studio');
  if (courseId) revalidatePath(`/dashboard/studio/courses/${courseId}`, 'layout');
  revalidatePath('/courses', 'layout');
  revalidatePath('/learn', 'layout');
  revalidatePath('/');
};

// ─────────────── Teach on ASCI ───────────────
export async function applyToTeach(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase, userId, profile } = await getSession();
  if (!userId || !profile) redirect('/auth/login?next=/teach');
  if (profile.role !== 'student') return { error: 'Only student accounts can apply to teach.' };

  const expertise = str(form, 'expertise');
  const sample = str(form, 'sample_url');
  if (expertise.length < 10) return { error: 'Tell us a little more about what you would teach (at least 10 characters).' };
  if (sample && !isHttps(sample)) return { error: 'Please give a full https:// link for your sample.' };

  const row = { expertise, sample_url: sample || null, motivation: opt(form, 'motivation') };
  const { data: existing } = await supabase.from('instructor_applications').select('id, status').eq('user_id', userId).maybeSingle();
  const { error } = existing
    ? await supabase.from('instructor_applications').update(row).eq('id', existing.id)
    : await supabase.from('instructor_applications').insert(row);
  if (error) return { error: friendly(error.message) };
  revalidatePath('/teach');
  return { message: 'Application sent. The ASCI team will review it and you will get a notification.' };
}

// ─────────────── Admin ───────────────
export async function reviewInstructorApplication(form: FormData) {
  const { supabase } = await requireProfile(['admin']);
  const decision = str(form, 'decision');
  const status = decision === 'approve' ? 'approved' : decision === 'reject' ? 'rejected' : null;
  if (!status) return;
  await supabase
    .from('instructor_applications')
    .update({ status, review_note: status === 'rejected' ? opt(form, 'note') : null })
    .eq('id', str(form, 'id'));
  revalidatePath('/dashboard', 'layout');
}

export async function reviewCourse(form: FormData) {
  const { supabase } = await requireProfile(['admin']);
  const decision = str(form, 'decision');
  const status =
    decision === 'publish' ? 'published' : decision === 'reject' ? 'rejected' : decision === 'archive' ? 'archived' : null;
  if (!status) return;
  const id = str(form, 'id');
  await supabase.from('courses').update({ status, review_note: status === 'rejected' ? opt(form, 'note') : null }).eq('id', id);
  revalidatePath('/dashboard', 'layout');
  refreshStudio(id);
}

export async function savePriceBands(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile(['admin']);
  const rows: { level: CourseLevel; min_paise: number; max_paise: number; updated_at: string }[] = [];
  for (const lv of LEVELS) {
    const min = rupees(form, `${lv}_min`);
    const max = rupees(form, `${lv}_max`);
    if (min === 'bad' || max === 'bad') return { error: `Enter plain rupee amounts for ${lv}.` };
    if (min === null && max === null) continue;
    if (min === null || max === null) return { error: `Fill both the minimum and maximum for ${lv}, or leave both empty.` };
    if (max < min) return { error: `The maximum for ${lv} is below the minimum.` };
    rows.push({ level: lv, min_paise: min, max_paise: max, updated_at: new Date().toISOString() });
  }
  const cleared = LEVELS.filter((lv) => !rows.some((r) => r.level === lv));
  if (rows.length) {
    const { error } = await supabase.from('price_bands').upsert(rows);
    if (error) return { error: friendly(error.message) };
  }
  if (cleared.length) await supabase.from('price_bands').delete().in('level', cleared);
  revalidatePath('/dashboard/admin/pricing');
  return { message: 'Price ranges saved.' };
}

// ─────────────── Studio: courses ───────────────
export async function createCourse(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await studio();
  const title = str(form, 'title');
  if (title.length < 3) return { error: 'Give the course a title (at least 3 characters).' };
  const base = slugify(title) || 'course';

  for (let attempt = 0; attempt < 4; attempt++) {
    const slug = attempt === 0 ? base : `${base.slice(0, 73)}-${Math.random().toString(36).slice(2, 7)}`;
    const { data, error } = await supabase
      .from('courses')
      .insert({ title, slug, level: level(form), topic_id: opt(form, 'topic_id'), subtitle: opt(form, 'subtitle') })
      .select('id')
      .single();
    if (!error && data) {
      refreshStudio();
      redirect(`/dashboard/studio/courses/${data.id}`);
    }
    if (error && !error.message.includes('duplicate key')) return { error: friendly(error.message) };
  }
  return { error: 'Could not create a unique link for this course. Try a slightly different title.' };
}

export async function updateCourseDetails(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await studio();
  const id = str(form, 'id');
  const title = str(form, 'title');
  if (title.length < 3) return { error: 'The title needs at least 3 characters.' };
  const cover = str(form, 'cover_url');
  if (cover && !isHttps(cover)) return { error: 'The cover image must be a full https:// link.' };
  const price = rupees(form, 'price');
  if (price === 'bad') return { error: 'Enter the price as a plain rupee amount, e.g. 499.' };

  const patch: Record<string, unknown> = {
    title,
    subtitle: opt(form, 'subtitle'),
    description: opt(form, 'description'),
    topic_id: opt(form, 'topic_id'),
    level: level(form),
    cover_url: cover || null,
    outcomes: lines(form, 'outcomes'),
    prerequisites: lines(form, 'prerequisites'),
    price_paise: price,
  };
  if (form.has('slug')) {
    const slug = slugify(str(form, 'slug'));
    if (!slug) return { error: 'The link can only use letters, numbers and dashes.' };
    patch.slug = slug;
  }
  const { error } = await supabase.from('courses').update(patch).eq('id', id);
  if (error) return { error: friendly(error.message) };
  refreshStudio(id);
  return { message: 'Course details saved.' };
}

export async function setCourseStatus(form: FormData) {
  const { supabase } = await studio();
  const id = str(form, 'id');
  const to = str(form, 'to');
  if (!['draft', 'pending', 'archived'].includes(to)) return;
  const { error } = await supabase.from('courses').update({ status: to }).eq('id', id);
  if (error) redirect(`/dashboard/studio/courses/${id}?error=${encodeURIComponent(friendly(error.message))}`);
  refreshStudio(id);
}

export async function deleteCourse(form: FormData) {
  const { supabase } = await studio();
  await supabase.from('courses').delete().eq('id', str(form, 'id'));
  refreshStudio();
  redirect('/dashboard/studio');
}

// ─────────────── Studio: curriculum ───────────────
async function nextPosition(table: 'course_modules' | 'lessons' | 'quiz_questions', column: 'course_id' | 'module_id' | 'quiz_id', value: string) {
  const { supabase } = await studio();
  const { data } = await supabase.from(table).select('position').eq(column, value).order('position', { ascending: false }).limit(1);
  return (data?.[0]?.position ?? -1) + 1;
}

export async function addModule(form: FormData) {
  const { supabase } = await studio();
  const courseId = str(form, 'course_id');
  const title = str(form, 'title') || 'New module';
  await supabase.from('course_modules').insert({ course_id: courseId, title, position: await nextPosition('course_modules', 'course_id', courseId) });
  refreshStudio(courseId);
}

export async function renameModule(form: FormData) {
  const { supabase } = await studio();
  const title = str(form, 'title');
  if (!title) return;
  await supabase.from('course_modules').update({ title }).eq('id', str(form, 'id'));
  refreshStudio(str(form, 'course_id'));
}

export async function deleteModule(form: FormData) {
  const { supabase } = await studio();
  await supabase.from('course_modules').delete().eq('id', str(form, 'id'));
  refreshStudio(str(form, 'course_id'));
}

/** Swap an item with its neighbour above/below. */
async function move(table: 'course_modules' | 'lessons' | 'quiz_questions', parentColumn: 'course_id' | 'module_id' | 'quiz_id', form: FormData) {
  const { supabase } = await studio();
  const id = str(form, 'id');
  const up = str(form, 'dir') === 'up';
  const { data: item } = await supabase.from(table).select(`id, position, ${parentColumn}`).eq('id', id).single<Record<string, string | number>>();
  if (!item) return;
  const { data: neighbours } = await supabase
    .from(table)
    .select('id, position')
    .eq(parentColumn, item[parentColumn] as string)
    .filter('position', up ? 'lt' : 'gt', item.position)
    .order('position', { ascending: !up })
    .limit(1);
  const other = neighbours?.[0];
  if (!other) return;
  await supabase.from(table).update({ position: other.position }).eq('id', id);
  await supabase.from(table).update({ position: item.position }).eq('id', other.id);
  refreshStudio(str(form, 'course_id'));
}

export async function moveModule(form: FormData) {
  await move('course_modules', 'course_id', form);
}

export async function moveLesson(form: FormData) {
  await move('lessons', 'module_id', form);
}

export async function addLesson(form: FormData) {
  const { supabase } = await studio();
  const moduleId = str(form, 'module_id');
  const courseId = str(form, 'course_id');
  const kind = lessonKind(form);
  const title = str(form, 'title') || { video: 'New video lesson', quiz: 'New quiz', code: 'New coding exercise', reading: 'New reading' }[kind];
  const { data, error } = await supabase
    .from('lessons')
    .insert({ module_id: moduleId, course_id: courseId, title, kind, position: await nextPosition('lessons', 'module_id', moduleId) })
    .select('id')
    .single();
  if (!error && data && kind === 'quiz') await supabase.from('quizzes').insert({ lesson_id: data.id, course_id: courseId });
  if (!error && data && kind === 'code') await supabase.from('code_problems').insert({ lesson_id: data.id });
  refreshStudio(courseId);
  if (!error && data && form.get('open') === '1') redirect(`/dashboard/studio/courses/${courseId}/lessons/${data.id}`);
}

export async function updateLesson(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await studio();
  const id = str(form, 'id');
  const courseId = str(form, 'course_id');
  const title = str(form, 'title');
  if (!title) return { error: 'The lesson needs a title.' };
  const kind = lessonKind(form);
  const video = str(form, 'video_url');
  if (kind === 'video') {
    if (!video) return { error: 'Paste the YouTube or Vimeo link for this video lesson.' };
    if (!videoEmbedUrl(video)) return { error: 'That does not look like a YouTube or Vimeo video link.' };
  }
  const minutes = Number(str(form, 'est_minutes'));
  const { error } = await supabase
    .from('lessons')
    .update({
      title,
      kind,
      video_url: kind === 'video' ? video : null,
      body_md: opt(form, 'body_md'),
      est_minutes: Number.isInteger(minutes) && minutes > 0 ? Math.min(minutes, 600) : null,
      required: form.get('required') === 'on',
    })
    .eq('id', id);
  if (error) return { error: friendly(error.message) };
  if (kind === 'quiz') {
    await supabase.from('quizzes').upsert({ lesson_id: id, course_id: courseId }, { onConflict: 'lesson_id', ignoreDuplicates: true });
  }
  if (kind === 'code') {
    await supabase.from('code_problems').upsert({ lesson_id: id }, { onConflict: 'lesson_id', ignoreDuplicates: true });
  }
  refreshStudio(courseId);
  return { message: 'Lesson saved.' };
}

export async function deleteLesson(form: FormData) {
  const { supabase } = await studio();
  const courseId = str(form, 'course_id');
  await supabase.from('lessons').delete().eq('id', str(form, 'id'));
  refreshStudio(courseId);
  if (form.get('back') === '1') redirect(`/dashboard/studio/courses/${courseId}`);
}

// ─────────────── Learners ───────────────
export async function enrollInCourse(form: FormData) {
  const slug = str(form, 'slug');
  const { supabase, userId, profile } = await getSession();
  if (!userId) redirect(`/auth/signup?next=${encodeURIComponent(`/courses/${slug}`)}`);
  if (!profile?.onboarded) redirect('/onboarding');
  const { error } = await supabase.from('enrollments').insert({ course_id: str(form, 'course_id') });
  if (error && !error.message.includes('duplicate key')) {
    redirect(`/courses/${slug}?error=${encodeURIComponent(friendly(error.message))}`);
  }
  revalidatePath('/dashboard/learning');
  redirect(`/learn/${slug}`);
}

/**
 * Tick a video/reading lesson on or off. The client navigates afterwards: a redirect from inside the
 * action, combined with revalidation, sometimes left the player stuck on the old lesson.
 */
export async function setLessonComplete(lessonId: string, courseId: string, done: boolean): Promise<{ error?: string }> {
  const { supabase, profile } = await requireProfile();
  if (done) {
    const { error } = await supabase.from('lesson_progress').insert({ lesson_id: lessonId });
    if (error && !error.message.includes('duplicate key')) return { error: friendly(error.message) };
  } else {
    await supabase.from('lesson_progress').delete().eq('lesson_id', lessonId).eq('user_id', profile.id);
  }
  await supabase
    .from('enrollments')
    .update({ last_lesson_id: lessonId, last_activity_at: new Date().toISOString() })
    .eq('course_id', courseId)
    .eq('user_id', profile.id);
  revalidatePath('/dashboard/learning');
  return {};
}

/** Moves the "Continue learning" pointer. Called from the browser when a lesson is shown. */
export async function rememberLesson(courseId: string, lessonId: string) {
  const { supabase, userId } = await getSession();
  if (!userId) return;
  await supabase
    .from('enrollments')
    .update({ last_lesson_id: lessonId, last_activity_at: new Date().toISOString() })
    .eq('course_id', courseId)
    .eq('user_id', userId);
}

// ─────────────── Quizzes ───────────────
const OPTION_IDS = 'abcdefgh';
const MAX_OPTIONS = 6;

export async function saveQuizSettings(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await studio();
  const raw = str(form, 'max_attempts');
  const attempts = raw ? Number(raw) : null;
  if (attempts !== null && (!Number.isInteger(attempts) || attempts < 1 || attempts > 50)) {
    return { error: 'Attempts must be a whole number from 1 to 50, or empty for unlimited.' };
  }
  const { error } = await supabase
    .from('quizzes')
    .update({ max_attempts: attempts, shuffle: form.get('shuffle') === 'on' })
    .eq('id', str(form, 'quiz_id'));
  if (error) return { error: friendly(error.message) };
  refreshStudio(str(form, 'course_id'));
  return { message: 'Quiz settings saved.' };
}

export async function saveQuestion(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await studio();
  const quizId = str(form, 'quiz_id');
  const courseId = str(form, 'course_id');
  const questionId = str(form, 'question_id');
  const kind = (['single', 'multi', 'short'] as const).find((k) => k === str(form, 'kind')) ?? 'single';
  const prompt = str(form, 'prompt_md');
  if (!prompt) return { error: 'Write the question.' };

  let options: { id: string; text: string }[] = [];
  let answer: Record<string, unknown>;
  if (kind === 'short') {
    // Not lines(): accepted answers may legitimately start with "-" (e.g. "--global").
    const accepted = str(form, 'accepted').split('\n').map((s) => s.trim().slice(0, 200)).filter(Boolean).slice(0, 20);
    if (!accepted.length) return { error: 'Add at least one accepted answer (one per line).' };
    answer = { accepted };
  } else {
    const correct: string[] = [];
    for (let i = 0; i < MAX_OPTIONS; i++) {
      const text = str(form, `option_${i}`);
      if (!text) continue;
      const id = OPTION_IDS[options.length];
      options.push({ id, text: text.slice(0, 500) });
      const marked = kind === 'single' ? str(form, 'correct') === String(i) : form.has(`correct_${i}`);
      if (marked) correct.push(id);
    }
    if (options.length < 2) return { error: 'Add at least two answer options.' };
    if (kind === 'single' && correct.length !== 1) return { error: 'Mark the one correct option.' };
    if (kind === 'multi' && correct.length < 1) return { error: 'Mark at least one correct option.' };
    answer = kind === 'single' ? { choice: correct[0] } : { choices: correct };
  }
  if (kind === 'short') options = [];

  let id = questionId;
  if (id) {
    const { error } = await supabase.from('quiz_questions').update({ kind, prompt_md: prompt, options }).eq('id', id);
    if (error) return { error: friendly(error.message) };
  } else {
    const { data, error } = await supabase
      .from('quiz_questions')
      .insert({ quiz_id: quizId, course_id: courseId, kind, prompt_md: prompt, options, position: await nextPosition('quiz_questions', 'quiz_id', quizId) })
      .select('id')
      .single();
    if (error || !data) return { error: friendly(error?.message ?? 'Could not add the question.') };
    id = data.id;
  }
  const { error: keyError } = await supabase
    .from('quiz_answer_keys')
    .upsert({ question_id: id, course_id: courseId, answer, explanation_md: opt(form, 'explanation_md') });
  if (keyError) return { error: friendly(keyError.message) };
  refreshStudio(courseId);
  return { message: questionId ? 'Question saved.' : 'Question added.' };
}

export async function deleteQuestion(form: FormData) {
  const { supabase } = await studio();
  await supabase.from('quiz_questions').delete().eq('id', str(form, 'id'));
  refreshStudio(str(form, 'course_id'));
}

export async function moveQuestion(form: FormData) {
  await move('quiz_questions', 'quiz_id', form);
}

export type QuizResult = {
  score: number;
  max_score: number;
  passed: boolean;
  pass_mark: number;
  attempts_used: number;
  max_attempts: number | null;
  revealed: boolean;
  results: { question_id: string; correct: boolean; explanation: string | null; answer?: Record<string, unknown> }[];
};

/** Graded in the database (public.submit_quiz); the browser never sees the answer key before submitting. */
export async function submitQuiz(quizId: string, answers: Record<string, string | string[]>): Promise<{ result?: QuizResult; error?: string }> {
  const { supabase } = await requireProfile();
  const { data, error } = await supabase.rpc('submit_quiz', { p_quiz: quizId, p_answers: answers });
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard/learning');
  return { result: data as QuizResult };
}

// ─────────────── Coding lessons ───────────────
export async function saveCodeProblem(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await studio();
  const fn = str(form, 'function_name');
  if (!/^[A-Za-z_][A-Za-z0-9_]{0,40}$/.test(fn)) return { error: 'The function name can use letters, numbers and _ only.' };
  let tests: unknown;
  try {
    tests = JSON.parse(str(form, 'tests') || '[]');
  } catch {
    return { error: 'Tests must be valid JSON.' };
  }
  const ok = Array.isArray(tests) && tests.length <= 50 &&
    tests.every((t) => t && typeof t === 'object' && Array.isArray((t as { args?: unknown }).args) && 'expected' in t);
  if (!ok) return { error: 'Tests must be a list like [{"args": [1, 2], "expected": 3}] (up to 50).' };
  const { error } = await supabase
    .from('code_problems')
    .update({
      language: str(form, 'language') === 'python' ? 'python' : 'javascript',
      function_name: fn,
      starter_code: String(form.get('starter_code') ?? '').slice(0, 20000),
      tests,
    })
    .eq('lesson_id', str(form, 'lesson_id'));
  if (error) return { error: friendly(error.message) };
  refreshStudio(str(form, 'course_id'));
  return { message: 'Exercise saved.' };
}

// ─────────────── Lesson PDFs (bucket "course-files", see migration 20261120020000) ───────────────
/** Records a PDF the editor already uploaded from the browser (uploads skip the server-action size limit). */
export async function addLessonFile(lessonId: string, courseId: string, label: string, path: string): Promise<{ error?: string }> {
  const { supabase } = await studio();
  if (!path.startsWith(`${courseId}/${lessonId}/`)) return { error: 'Unexpected file location.' };
  const { error } = await supabase.from('lesson_files').insert({ lesson_id: lessonId, label: label.trim().slice(0, 160) || 'Download', path });
  if (error) return { error: friendly(error.message) };
  refreshStudio(courseId);
  return {};
}

export async function deleteLessonFile(form: FormData) {
  const { supabase } = await studio();
  const { data } = await supabase.from('lesson_files').delete().eq('id', str(form, 'id')).select('path').maybeSingle();
  if (data?.path) await supabase.storage.from('course-files').remove([data.path]);
  refreshStudio(str(form, 'course_id'));
}

/** Short-lived download link; Storage RLS refuses it while the course's extras are locked. */
export async function lessonFileUrl(fileId: string): Promise<{ url?: string; error?: string }> {
  const { supabase } = await requireProfile();
  const { data: file } = await supabase.from('lesson_files').select('path').eq('id', fileId).maybeSingle();
  if (!file) return { error: 'File not found.' };
  const { data, error } = await supabase.storage.from('course-files').createSignedUrl(file.path, 60, { download: true });
  if (error || !data) return { error: 'This file comes with the Course Pass.' };
  return { url: data.signedUrl };
}

/** Results come from the learner's browser, so this is a self-checked completion (see the migration). */
export async function completeCodeLesson(lessonId: string, code: string, passed: number): Promise<{ completed?: boolean; error?: string }> {
  const { supabase } = await requireProfile();
  const { data, error } = await supabase.rpc('complete_code_lesson', { p_lesson: lessonId, p_code: code, p_passed: passed });
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard/learning');
  return { completed: Boolean(data) };
}
