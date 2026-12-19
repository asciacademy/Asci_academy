'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession, requireProfile } from '@/lib/auth';
import { videoEmbedUrl } from '@/lib/courses';
import type { ApplicationStatus, OpportunityKind, Role } from '@/lib/types';

export type ActionState = { error?: string; message?: string } | null;

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const opt = (f: FormData, k: string) => str(f, k) || null;
const list = (f: FormData, k: string) => str(f, k).split(',').map((s) => s.trim()).filter(Boolean).slice(0, 20);
const friendly = (msg: string) =>
  msg.includes('duplicate key') ? 'You have already done that.' : msg.replace(/^.*?ERROR:\s*/, '');

// ─────────────── Onboarding & profile ───────────────
export async function completeOnboarding(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase, userId, profile } = await getSession();
  if (!userId || !profile) redirect('/auth/login');
  if (profile.onboarded) redirect('/dashboard');

  const role = str(form, 'role') === 'employer' ? 'employer' : 'student';
  const fullName = str(form, 'full_name');
  if (!fullName) return { error: 'Please tell us your name.' };

  const { error } = await supabase.from('profiles').update({ full_name: fullName, role }).eq('id', userId);
  if (error) return { error: friendly(error.message) };

  if (role === 'employer' && !profile.organization_id) {
    const orgName = str(form, 'org_name');
    if (orgName.length < 2) return { error: 'Please add your organisation’s name.' };
    const { error: orgError } = await supabase.rpc('create_my_organization', {
      org_name: orgName, org_description: opt(form, 'org_description'),
      org_website: opt(form, 'org_website'), org_location: opt(form, 'org_location'),
    });
    if (orgError) return { error: friendly(orgError.message) };
  }

  const { error: doneError } = await supabase.from('profiles').update({ onboarded: true }).eq('id', userId);
  if (doneError) return { error: friendly(doneError.message) };
  redirect('/dashboard');
}

export async function updateProfile(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase, profile } = await requireProfile();
  const year = Number(str(form, 'graduation_year'));
  for (const k of ['resume_url', 'github_url', 'linkedin_url', 'portfolio_url']) {
    const v = str(form, k);
    if (v && !/^https?:\/\/\S+\.\S+/.test(v)) return { error: `Please enter a full link (https://…) for ${k.replace('_url', '').replace('_', ' ')}.` };
  }
  const { error } = await supabase.from('profiles').update({
    full_name: str(form, 'full_name') || profile.full_name,
    headline: opt(form, 'headline'), bio: opt(form, 'bio'), college: opt(form, 'college'),
    graduation_year: Number.isFinite(year) && year > 0 ? year : null,
    location: opt(form, 'location'), skills: list(form, 'skills'),
    resume_url: opt(form, 'resume_url'), github_url: opt(form, 'github_url'),
    linkedin_url: opt(form, 'linkedin_url'), portfolio_url: opt(form, 'portfolio_url'),
  }).eq('id', profile.id);
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard', 'layout');
  return { message: 'Profile saved.' };
}

// ─────────────── Students ───────────────
export async function toggleSave(form: FormData) {
  const { supabase, profile } = await requireProfile();
  const id = str(form, 'opportunity_id');
  if (str(form, 'saved') === '1') {
    await supabase.from('saved_opportunities').delete().eq('user_id', profile.id).eq('opportunity_id', id);
  } else {
    await supabase.from('saved_opportunities').insert({ opportunity_id: id });
  }
  revalidatePath('/dashboard', 'layout');
}

export async function applyToOpportunity(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase, profile } = await requireProfile(['student']);
  const oppId = str(form, 'opportunity_id');
  const coverNote = opt(form, 'cover_note')?.slice(0, 1500) ?? null;
  const givenResume = opt(form, 'resume_url');
  if (givenResume && !/^https?:\/\/\S+\.\S+/.test(givenResume)) return { error: 'Résumé link must be a full URL starting with https://' };
  const resumeUrl = givenResume ?? profile.resume_url;
  // First résumé link a student provides is kept on their profile for next time.
  if (givenResume && !profile.resume_url) await supabase.from('profiles').update({ resume_url: givenResume }).eq('id', profile.id);
  const redirectToConf = str(form, 'redirect_to_confirmation') === '1';

  const { data, error } = await supabase
    .from('applications')
    .insert({
      opportunity_id: oppId,
      cover_note: coverNote,
      resume_url: resumeUrl,
    })
    .select('id')
    .single();

  if (error) {
    if (error.message.includes('unique') || error.code === '23505') {
      return { error: 'You have already submitted an application for this opportunity.' };
    }
    return { error: friendly(error.message) };
  }

  revalidatePath('/dashboard', 'layout');
  revalidatePath(`/dashboard/opportunities/${oppId}`);
  revalidatePath('/dashboard/applications');

  if (redirectToConf && data?.id) {
    redirect(`/dashboard/opportunities/${oppId}/apply/confirmation?appId=${data.id}`);
  }

  return { message: 'Application sent! Track it under My applications.' };
}

export async function withdrawApplication(form: FormData) {
  const { supabase } = await requireProfile(['student']);
  await supabase.from('applications').update({ status: 'withdrawn' }).eq('id', str(form, 'id'));
  revalidatePath('/dashboard', 'layout');
}

export async function requestMentor(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile(['student']);
  const { error } = await supabase.from('mentor_requests').insert({ mentor_id: str(form, 'mentor_id'), message: opt(form, 'message') });
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard/mentors');
  return { message: 'Request sent. The ASCI team will connect you with the mentor.' };
}

export async function cancelMentorRequest(form: FormData) {
  const { supabase } = await requireProfile(['student']);
  await supabase.from('mentor_requests').update({ status: 'cancelled' }).eq('id', str(form, 'id'));
  revalidatePath('/dashboard/mentors');
}

// ─────────────── Employers ───────────────
export async function createOrganization(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile(['employer']);
  const { error } = await supabase.rpc('create_my_organization', {
    org_name: str(form, 'name'), org_description: opt(form, 'description'),
    org_website: opt(form, 'website'), org_location: opt(form, 'location'),
  });
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard', 'layout');
  return { message: 'Organisation created.' };
}

export async function updateOrganization(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase, profile } = await requireProfile(['employer']);
  if (!profile.organization_id) return { error: 'Create your organisation first.' };
  const { error } = await supabase.from('organizations').update({
    name: str(form, 'name'), description: opt(form, 'description'), website: opt(form, 'website'),
    location: opt(form, 'location'), logo_text: (opt(form, 'logo_text') ?? '').slice(0, 4) || null,
  }).eq('id', profile.organization_id);
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard', 'layout');
  return { message: 'Organisation saved.' };
}

const KINDS: OpportunityKind[] = ['internship', 'job', 'competition', 'hackathon'];

export async function saveListing(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase, profile } = await requireProfile(['employer']);
  if (!profile.organization_id) return { error: 'Create your organisation before posting.' };
  const kind = str(form, 'kind') as OpportunityKind;
  if (!KINDS.includes(kind)) return { error: 'Choose a listing type.' };
  const title = str(form, 'title');
  if (title.length < 3) return { error: 'Give the listing a title.' };

  const row = {
    kind, title, description: opt(form, 'description'), category: opt(form, 'category'),
    location: opt(form, 'location'), mode: opt(form, 'mode'), commitment: opt(form, 'commitment'),
    compensation: opt(form, 'compensation'), tags: list(form, 'tags'), eligibility: opt(form, 'eligibility'),
    deadline: opt(form, 'deadline'), status: str(form, 'intent') === 'draft' ? 'draft' : 'pending',
  };
  const id = str(form, 'id');
  const { error } = id
    ? await supabase.from('opportunities').update(row).eq('id', id)
    : await supabase.from('opportunities').insert({ ...row, organization_id: profile.organization_id });
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard', 'layout');
  redirect('/dashboard/employer/listings');
}

export async function setListingStatus(form: FormData) {
  const { supabase } = await requireProfile(['employer']);
  const status = str(form, 'status');
  if (!['draft', 'pending', 'closed'].includes(status)) return;
  await supabase.from('opportunities').update({ status }).eq('id', str(form, 'id'));
  revalidatePath('/dashboard', 'layout');
}

export async function deleteListing(form: FormData) {
  const { supabase } = await requireProfile(['employer']);
  await supabase.from('opportunities').delete().eq('id', str(form, 'id'));
  revalidatePath('/dashboard', 'layout');
  redirect('/dashboard/employer/listings');
}

export async function updateApplication(form: FormData) {
  const { supabase } = await requireProfile(['employer']);
  const status = str(form, 'status') as ApplicationStatus;
  if (!['applied', 'shortlisted', 'rejected', 'hired'].includes(status)) return;
  // Only touch the note when the form actually sent one, so quick status buttons don't wipe it.
  const patch: { status: ApplicationStatus; employer_note?: string | null } = { status };
  if (form.has('employer_note')) patch.employer_note = opt(form, 'employer_note');
  await supabase.from('applications').update(patch).eq('id', str(form, 'id'));
  revalidatePath('/dashboard', 'layout');
}

// ─────────────── Admins ───────────────
export async function reviewListing(form: FormData) {
  const { supabase } = await requireProfile(['admin']);
  const decision = str(form, 'decision');
  const status = decision === 'publish' ? 'published' : decision === 'reject' ? 'rejected' : decision === 'close' ? 'closed' : null;
  if (!status) return;
  await supabase.from('opportunities').update({ status, review_note: status === 'rejected' ? opt(form, 'note') : null }).eq('id', str(form, 'id'));
  revalidatePath('/dashboard', 'layout');
}

export async function setUserRole(form: FormData) {
  const { supabase, profile } = await requireProfile(['admin']);
  const id = str(form, 'id');
  const role = str(form, 'role') as Role;
  if (!['student', 'employer', 'admin'].includes(role) || id === profile.id) return;
  await supabase.from('profiles').update({ role }).eq('id', id);
  revalidatePath('/dashboard/admin/users');
}

export async function setOrgVerified(form: FormData) {
  const { supabase } = await requireProfile(['admin']);
  await supabase.from('organizations').update({ verified: str(form, 'verified') === '1' }).eq('id', str(form, 'id'));
  revalidatePath('/dashboard', 'layout');
}

export async function setMentorRequestStatus(form: FormData) {
  const { supabase } = await requireProfile(['admin']);
  const status = str(form, 'status');
  if (!['accepted', 'declined'].includes(status)) return;
  await supabase.from('mentor_requests').update({ status }).eq('id', str(form, 'id'));
  revalidatePath('/dashboard/admin/mentors');
}

export async function addMentor(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile(['admin']);
  const years = Number(str(form, 'experience_years'));
  const price = Number(str(form, 'price_inr'));
  const { error } = await supabase.from('mentors').insert({
    name: str(form, 'name'), title: opt(form, 'title'), company: opt(form, 'company'), bio: opt(form, 'bio'),
    skills: list(form, 'skills'),
    experience_years: Number.isFinite(years) && years > 0 ? years : null,
    price_inr: Number.isFinite(price) && price > 0 ? price : null,
  });
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard/mentors');
  revalidatePath('/dashboard/admin/mentors');
  return { message: 'Mentor added.' };
}

export async function setMentorActive(form: FormData) {
  const { supabase } = await requireProfile(['admin']);
  await supabase.from('mentors').update({ active: str(form, 'active') === '1' }).eq('id', str(form, 'id'));
  revalidatePath('/dashboard/mentors');
  revalidatePath('/dashboard/admin/mentors');
}

// ─────────────── Notifications ───────────────
export async function markNotificationsRead(form: FormData) {
  const { supabase, profile } = await requireProfile();
  const id = form.get('id');
  let q = supabase.from('notifications').update({ read_at: new Date().toISOString() }).eq('user_id', profile.id).is('read_at', null);
  if (typeof id === 'string' && id) q = q.eq('id', id);
  await q;
  revalidatePath('/dashboard', 'layout');
}

// ─────────────── Live classes ───────────────
// ponytail: datetime-local inputs are read as IST (the audience is India-based); add a TZ picker if that changes.
const istIso = (local: string) => (local ? new Date(`${local}:00+05:30`).toISOString() : '');
const httpsOrNull = (u: string | null) => (u && /^https:\/\/\S+$/.test(u) ? u : null);

const refreshClasses = () => {
  revalidatePath('/dashboard/live-classes');
  revalidatePath('/dashboard/admin/classes');
  revalidatePath('/dashboard/studio/live');
};

// Admins schedule any class; instructors only for their own courses (RLS: "live classes: course editors manage").
export async function createLiveClass(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase, profile } = await requireProfile(['admin', 'instructor']);
  const starts = istIso(str(form, 'starts_at'));
  if (!starts) return { error: 'Pick a start date and time.' };
  const course_id = opt(form, 'course_id');
  if (profile.role === 'instructor' && !course_id) return { error: 'Choose which of your courses this class is for.' };
  const cap = Number(str(form, 'capacity'));
  const { data, error } = await supabase.from('live_classes').insert({
    title: str(form, 'title'), description: opt(form, 'description'),
    instructor: opt(form, 'instructor') ?? (profile.role === 'instructor' ? profile.full_name : null),
    instructor_id: profile.role === 'instructor' ? profile.id : null,
    topic: opt(form, 'topic'), starts_at: starts,
    duration_min: Number(str(form, 'duration_min')) || 60,
    capacity: Number.isFinite(cap) && cap > 0 ? cap : null,
    course_id, pass_only: Boolean(course_id) && form.get('pass_only') === 'on',
  }).select('id').single();
  if (error) return { error: friendly(error.message) };
  const link = httpsOrNull(opt(form, 'meeting_url'));
  if (link) await supabase.from('live_class_links').upsert({ class_id: data.id, meeting_url: link });
  refreshClasses();
  return { message: 'Class scheduled.' };
}

export async function setClassRecording(form: FormData) {
  const { supabase } = await requireProfile(['admin', 'instructor']);
  const id = str(form, 'id');
  const url = str(form, 'recording_url');
  if (url && videoEmbedUrl(url)) await supabase.from('live_class_recordings').upsert({ class_id: id, recording_url: url });
  else if (!url) await supabase.from('live_class_recordings').delete().eq('class_id', id);
  refreshClasses();
}

export async function setLiveClassLink(form: FormData) {
  const { supabase } = await requireProfile(['admin', 'instructor']);
  const id = str(form, 'id');
  const link = httpsOrNull(opt(form, 'meeting_url'));
  if (link) await supabase.from('live_class_links').upsert({ class_id: id, meeting_url: link });
  else await supabase.from('live_class_links').delete().eq('class_id', id);
  refreshClasses();
}

export async function cancelLiveClass(form: FormData) {
  const { supabase } = await requireProfile(['admin', 'instructor']);
  await supabase.from('live_classes').update({ status: 'cancelled' }).eq('id', str(form, 'id'));
  refreshClasses();
}

export async function toggleClassRegistration(form: FormData) {
  const { supabase, profile } = await requireProfile();
  const id = str(form, 'id');
  if (str(form, 'registered') === '1') {
    await supabase.from('class_registrations').delete().eq('class_id', id).eq('user_id', profile.id);
  } else {
    await supabase.from('class_registrations').insert({ class_id: id });
  }
  revalidatePath('/dashboard/live-classes');
}

// ─────────────── Mentor slots ───────────────
export async function addMentorSlots(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile(['admin']);
  const mentor_id = str(form, 'mentor_id');
  const duration_min = Number(str(form, 'duration_min')) || 30;
  const first = istIso(str(form, 'starts_at'));
  const weeks = Math.min(Math.max(Number(str(form, 'repeat_weeks')) || 1, 1), 12);
  const starts = first ? Array.from({ length: weeks }, (_, i) => new Date(Date.parse(first) + i * 7 * 86_400_000).toISOString()) : [];
  if (!mentor_id || !starts.length) return { error: 'Choose a mentor and at least one start time.' };
  const course_id = opt(form, 'course_id'); // set = booked with that course's Course Pass credit
  const { error } = await supabase.from('mentor_slots').insert(starts.map((starts_at) => ({ mentor_id, starts_at, duration_min, course_id })));
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard/admin/mentors');
  revalidatePath('/dashboard/mentors');
  return { message: `${starts.length} slot${starts.length > 1 ? 's' : ''} added.` };
}

export async function setSlotLink(form: FormData) {
  const { supabase } = await requireProfile(['admin']);
  await supabase.from('mentor_slots').update({ meeting_url: httpsOrNull(opt(form, 'meeting_url')) }).eq('id', str(form, 'id'));
  revalidatePath('/dashboard/admin/mentors');
}

export async function deleteMentorSlot(form: FormData) {
  const { supabase } = await requireProfile(['admin']);
  await supabase.from('mentor_slots').delete().eq('id', str(form, 'id'));
  revalidatePath('/dashboard/admin/mentors');
  revalidatePath('/dashboard/mentors');
}

export async function bookMentorSlot(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile(['student']);
  const { error } = await supabase.rpc('book_mentor_slot', { slot: str(form, 'id'), note: opt(form, 'note') });
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard/mentors');
  return { message: 'Booked! You will get a notification when the meeting link is ready.' };
}

export async function cancelMentorBooking(form: FormData) {
  const { supabase } = await requireProfile(['student']);
  await supabase.rpc('cancel_mentor_booking', { slot: str(form, 'id') });
  revalidatePath('/dashboard/mentors');
}

// ─────────────── Community forum ───────────────
const FORUM_TAGS = ['general', 'career', 'interview', 'projects', 'hackathons', 'help'];

export async function createForumPost(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile();
  const title = str(form, 'title').slice(0, 140);
  const body = str(form, 'body').slice(0, 5000);
  const tag = FORUM_TAGS.includes(str(form, 'tag')) ? str(form, 'tag') : 'general';
  if (title.length < 4) return { error: 'Give your post a title (at least 4 characters).' };
  if (!body) return { error: 'Write something in the post body.' };
  const { data, error } = await supabase.from('forum_posts').insert({ title, body, tag }).select('id').single();
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard/community');
  redirect(`/dashboard/community/${data.id}`);
}

export async function replyToForumPost(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile();
  const postId = str(form, 'post_id');
  const body = str(form, 'body').slice(0, 3000);
  if (!body) return { error: 'Reply can’t be empty.' };
  const { error } = await supabase.from('forum_replies').insert({ post_id: postId, body });
  if (error) return { error: friendly(error.message) };
  revalidatePath(`/dashboard/community/${postId}`);
  revalidatePath('/dashboard/community');
  return { message: 'Reply posted.' };
}

export async function deleteForumPost(form: FormData) {
  const { supabase } = await requireProfile();
  await supabase.from('forum_posts').delete().eq('id', str(form, 'id'));
  revalidatePath('/dashboard/community');
  redirect('/dashboard/community');
}

export async function deleteForumReply(form: FormData) {
  const { supabase } = await requireProfile();
  await supabase.from('forum_replies').delete().eq('id', str(form, 'id'));
  revalidatePath(`/dashboard/community/${str(form, 'post_id')}`);
}

export async function toggleForumLike(form: FormData) {
  const { supabase, profile } = await requireProfile();
  const postId = str(form, 'post_id');
  if (str(form, 'liked') === '1') await supabase.from('forum_likes').delete().eq('post_id', postId).eq('user_id', profile.id);
  else await supabase.from('forum_likes').insert({ post_id: postId });
  revalidatePath('/dashboard/community');
  revalidatePath(`/dashboard/community/${postId}`);
}

// ─────────────── Interviews ───────────────
export async function scheduleInterview(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile(['employer']);
  const applicationId = str(form, 'application_id');
  const date = str(form, 'date');
  const time = str(form, 'time');
  if (!applicationId || !date || !time) return { error: 'Pick a candidate, date and time.' };
  const when = new Date(`${date}T${time}:00+05:30`); // entered in IST
  if (Number.isNaN(when.getTime())) return { error: 'That date or time doesn’t look right.' };
  if (when.getTime() < Date.now()) return { error: 'Pick a time in the future.' };
  const url = opt(form, 'meeting_url');
  if (url && !/^https?:\/\//.test(url)) return { error: 'Meeting link must start with https://' };
  const duration = Math.min(240, Math.max(10, Number(str(form, 'duration_min')) || 30));
  const { error } = await supabase.from('interviews').insert({
    application_id: applicationId, scheduled_at: when.toISOString(), duration_min: duration,
    meeting_url: url, notes: opt(form, 'notes')?.slice(0, 2000) ?? null,
  });
  if (error) return { error: friendly(error.message) };
  revalidatePath('/dashboard/employer/interviews');
  return { message: 'Interview scheduled — the candidate has been notified.' };
}

export async function setInterviewStatus(form: FormData) {
  const { supabase } = await requireProfile(['employer', 'admin']);
  const status = str(form, 'status');
  if (!['scheduled', 'completed', 'cancelled'].includes(status)) return;
  await supabase.from('interviews').update({ status }).eq('id', str(form, 'id'));
  revalidatePath('/dashboard/employer/interviews');
}

// ─────────────── Site settings (admin) ───────────────
export async function updateSiteSettings(_: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await requireProfile(['admin']);
  const { error } = await supabase.from('site_settings').update({
    signups_open: form.get('signups_open') === 'on',
    announcement: opt(form, 'announcement')?.slice(0, 280) ?? null,
    updated_at: new Date().toISOString(),
  }).eq('id', true);
  if (error) return { error: friendly(error.message) };
  revalidatePath('/', 'layout');
  return { message: 'Settings saved.' };
}
