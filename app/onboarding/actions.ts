'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';

export type OnboardingState = { error?: string; message?: string } | null;

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const opt = (f: FormData, k: string) => str(f, k) || null;
const list = (f: FormData, k: string): string[] => {
  const raw = f.getAll(k);
  if (raw.length === 1 && typeof raw[0] === 'string' && raw[0].includes(',')) {
    return raw[0].split(',').map((s) => s.trim()).filter(Boolean);
  }
  return raw.map((v) => String(v).trim()).filter(Boolean);
};

function friendly(msg: string) {
  if (msg.includes('duplicate key') || msg.includes('unique')) return 'That record already exists.';
  if (msg.includes('violates foreign key')) return 'Referenced record was not found.';
  if (msg.includes('Cannot change role')) return 'Your role cannot be modified once onboarded.';
  return msg;
}

/**
 * Step 1: Role Selection
 */
export async function saveRoleSelection(_: OnboardingState, form: FormData): Promise<OnboardingState> {
  const { supabase, userId, profile } = await getSession();
  if (!userId || !profile) redirect('/auth/login');
  if (profile.onboarded) redirect('/dashboard');

  const role = str(form, 'role') === 'employer' ? 'employer' : 'student';
  const { error } = await supabase.from('profiles').update({ role }).eq('id', userId);
  if (error) return { error: friendly(error.message) };

  revalidatePath('/onboarding', 'layout');
  redirect(role === 'employer' ? '/onboarding/employer' : '/onboarding/student');
}

/**
 * Step 2: Student Onboarding
 * Collects name, college, degree, graduation year, skills, interests, career goals, links
 */
export async function saveStudentOnboarding(_: OnboardingState, form: FormData): Promise<OnboardingState> {
  const { supabase, userId, profile } = await getSession();
  if (!userId || !profile) redirect('/auth/login');
  if (profile.onboarded) redirect('/dashboard');

  const fullName = str(form, 'full_name');
  if (!fullName || fullName.length < 2) return { error: 'Please enter your full name (minimum 2 characters).' };

  const college = str(form, 'college');
  if (!college) return { error: 'Please enter your college or institution name.' };

  const degree = str(form, 'degree');
  const gradYearStr = str(form, 'graduation_year');
  const graduationYear = Number(gradYearStr);
  if (!gradYearStr || isNaN(graduationYear) || graduationYear < 1980 || graduationYear > 2035) {
    return { error: 'Please enter a valid graduation year (e.g. 2026).' };
  }

  const skills = list(form, 'skills');
  const interests = list(form, 'interests');
  const combinedSkills = Array.from(new Set([...skills, ...interests]));

  const careerGoals = str(form, 'career_goals');
  const headline = str(form, 'headline') || (degree ? `${degree} @ ${college}` : `Student @ ${college}`);
  const location = opt(form, 'location');
  const githubUrl = opt(form, 'github_url');
  const linkedinUrl = opt(form, 'linkedin_url');
  const portfolioUrl = opt(form, 'portfolio_url');

  const { error } = await supabase.from('profiles').update({
    full_name: fullName,
    role: 'student',
    college,
    graduation_year: graduationYear,
    headline,
    bio: careerGoals || null,
    location,
    skills: combinedSkills,
    github_url: githubUrl,
    linkedin_url: linkedinUrl,
    portfolio_url: portfolioUrl,
  }).eq('id', userId);

  if (error) return { error: friendly(error.message) };

  revalidatePath('/onboarding', 'layout');
  redirect('/onboarding/complete');
}

/**
 * Step 2: Employer Onboarding
 * Collects recruiter name, organisation name, website, industry, location, description, verification notes
 */
export async function saveEmployerOnboarding(_: OnboardingState, form: FormData): Promise<OnboardingState> {
  const { supabase, userId, profile } = await getSession();
  if (!userId || !profile) redirect('/auth/login');
  if (profile.onboarded) redirect('/dashboard');

  const fullName = str(form, 'full_name');
  if (!fullName || fullName.length < 2) return { error: 'Please enter your full name.' };

  const orgName = str(form, 'org_name');
  if (!orgName || orgName.length < 2) return { error: 'Please enter your company or organisation name (minimum 2 characters).' };

  const orgWebsite = opt(form, 'org_website');
  const orgLocation = opt(form, 'org_location');
  const industry = str(form, 'industry');
  const companySize = str(form, 'company_size');
  const rawDescription = str(form, 'org_description');
  const verificationNotes = str(form, 'verification_notes');
  const linkedinUrl = opt(form, 'linkedin_url');

  const composedDescription = [
    industry ? `Industry: ${industry}` : '',
    companySize ? `Size: ${companySize}` : '',
    rawDescription,
    verificationNotes ? `Verification: ${verificationNotes}` : '',
  ].filter(Boolean).join('\n\n');

  // Ensure role is employer first
  const { error: roleError } = await supabase.from('profiles').update({
    full_name: fullName,
    role: 'employer',
    headline: str(form, 'headline') || (industry ? `Talent Partner · ${industry}` : 'Talent Partner'),
    location: orgLocation,
    linkedin_url: linkedinUrl,
  }).eq('id', userId);

  if (roleError) return { error: friendly(roleError.message) };

  // Create organization if not already linked
  if (!profile.organization_id) {
    const { error: orgError } = await supabase.rpc('create_my_organization', {
      org_name: orgName,
      org_description: composedDescription || null,
      org_website: orgWebsite,
      org_location: orgLocation,
    });
    if (orgError) return { error: friendly(orgError.message) };
  }

  revalidatePath('/onboarding', 'layout');
  redirect('/onboarding/complete');
}

/**
 * Step 3: Finish Onboarding & Launch Dashboard
 */
export async function finishOnboarding(): Promise<OnboardingState> {
  const { supabase, userId, profile } = await getSession();
  if (!userId || !profile) redirect('/auth/login');

  const { error } = await supabase.from('profiles').update({ onboarded: true }).eq('id', userId);
  if (error) return { error: friendly(error.message) };

  revalidatePath('/dashboard', 'layout');
  redirect('/dashboard');
}
