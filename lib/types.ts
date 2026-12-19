export type Role = 'student' | 'employer' | 'admin' | 'instructor';
export type OpportunityKind = 'internship' | 'job' | 'competition' | 'hackathon';
export type OpportunityStatus = 'draft' | 'pending' | 'published' | 'rejected' | 'closed';
export type ApplicationStatus = 'applied' | 'shortlisted' | 'rejected' | 'hired' | 'withdrawn';
export type RequestStatus = 'requested' | 'accepted' | 'declined' | 'cancelled';

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  role: Role;
  onboarded: boolean;
  headline: string | null;
  bio: string | null;
  college: string | null;
  graduation_year: number | null;
  location: string | null;
  skills: string[];
  resume_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  portfolio_url: string | null;
  organization_id: string | null;
  created_at: string;
}

export interface Organization {
  id: string;
  name: string;
  description: string | null;
  website: string | null;
  location: string | null;
  logo_text: string | null;
  verified: boolean;
  created_by: string | null;
  created_at: string;
}

export interface Opportunity {
  id: string;
  organization_id: string;
  kind: OpportunityKind;
  title: string;
  description: string | null;
  category: string | null;
  location: string | null;
  mode: string | null;
  commitment: string | null;
  compensation: string | null;
  tags: string[];
  eligibility: string | null;
  deadline: string | null;
  status: OpportunityStatus;
  review_note: string | null;
  created_at: string;
  organization?: Pick<Organization, 'id' | 'name' | 'logo_text' | 'verified'> | null;
}

export interface Application {
  id: string;
  opportunity_id: string;
  applicant_id: string;
  status: ApplicationStatus;
  cover_note: string | null;
  resume_url: string | null;
  employer_note: string | null;
  created_at: string;
  opportunity?: Opportunity | null;
  applicant?: Profile | null;
}

export interface Mentor {
  id: string;
  name: string;
  title: string | null;
  company: string | null;
  bio: string | null;
  skills: string[];
  experience_years: number | null;
  price_inr: number | null;
  active: boolean;
}

export const KIND_META: Record<OpportunityKind, { label: string; plural: string; path: string }> = {
  internship: { label: 'Internship', plural: 'Internships', path: '/dashboard/opportunities?kind=internship' },
  job: { label: 'Job', plural: 'Jobs', path: '/dashboard/opportunities?kind=job' },
  competition: { label: 'Competition', plural: 'Competitions', path: '/dashboard/opportunities?kind=competition' },
  hackathon: { label: 'Hackathon', plural: 'Hackathons', path: '/dashboard/opportunities?kind=hackathon' },
};

export interface Notification {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  read_at: string | null;
  created_at: string;
}

export interface LiveClass {
  id: string;
  title: string;
  description: string | null;
  instructor: string | null;
  topic: string | null;
  starts_at: string;
  duration_min: number;
  capacity: number | null;
  registered_count: number;
  status: 'scheduled' | 'cancelled';
  course_id?: string | null;
  pass_only?: boolean;
  course?: { slug: string; title: string } | null;
}

export interface MentorSlot {
  id: string;
  mentor_id: string;
  starts_at: string;
  duration_min: number;
  booked_by: string | null;
  note: string | null;
  meeting_url: string | null;
  course_id?: string | null;
  course?: { title: string } | null;
  mentor?: Pick<Mentor, 'id' | 'name' | 'title' | 'company'> | null;
  booker?: Pick<Profile, 'id' | 'full_name' | 'email'> | null;
}

/* ───────────── Learning ───────────── */
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';
export type CourseStatus = 'draft' | 'pending' | 'published' | 'rejected' | 'archived';
export type LessonKind = 'video' | 'reading' | 'quiz' | 'code';

export const LEVELS: { value: CourseLevel; label: string }[] = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

export interface Topic { id: string; slug: string; name: string; position: number }

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  topic_id: string | null;
  level: CourseLevel;
  cover_url: string | null;
  outcomes: string[];
  prerequisites: string[];
  instructor_id: string | null;
  instructor_name: string | null;
  status: CourseStatus;
  review_note: string | null;
  pass_mark: number;
  price_paise: number | null;
  enrolled_count: number;
  submitted_at: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  topic?: Pick<Topic, 'id' | 'slug' | 'name'> | null;
}

export interface CourseModule { id: string; course_id: string; title: string; position: number }

export interface Lesson {
  id: string;
  course_id: string;
  module_id: string;
  title: string;
  kind: LessonKind;
  position: number;
  required: boolean;
  video_url?: string | null;
  body_md?: string | null;
  est_minutes: number | null;
}

export interface Enrollment {
  user_id: string;
  course_id: string;
  enrolled_at: string;
  completed_at: string | null;
  last_lesson_id: string | null;
  last_activity_at: string;
}

export interface InstructorApplication {
  id: string;
  user_id: string;
  expertise: string;
  sample_url: string | null;
  motivation: string | null;
  status: 'pending' | 'approved' | 'rejected';
  review_note: string | null;
  reviewed_at: string | null;
  created_at: string;
}

export interface PriceBand { level: CourseLevel; min_paise: number; max_paise: number }

export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  cover_url: string | null;
  sequential: boolean;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface Certificate {
  id: string;
  code: string;
  kind: 'course' | 'path';
  user_id: string;
  course_id: string | null;
  path_id: string | null;
  recipient_name: string;
  title: string;
  issuer_name: string | null;
  issued_at: string;
  revoked_at: string | null;
}
