-- ===================================================================
-- ASCI CAREER INTELLIGENCE SYSTEM - CAREER PROFILES TABLE
-- Normalized Career Profile linked 1-to-1 with public.profiles
-- ===================================================================

CREATE TABLE IF NOT EXISTS public.career_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
  headline TEXT,
  education JSONB DEFAULT '{}'::jsonb,
  degree TEXT,
  field_of_study TEXT,
  graduation_year INTEGER,
  experience_level TEXT DEFAULT 'fresher',
  target_roles TEXT[] DEFAULT '{}'::text[],
  target_industries TEXT[] DEFAULT '{}'::text[],
  target_companies TEXT[] DEFAULT '{}'::text[],
  preferred_locations TEXT[] DEFAULT '{}'::text[],
  preferred_work_modes TEXT[] DEFAULT '{}'::text[],
  skills TEXT[] DEFAULT '{}'::text[],
  tools TEXT[] DEFAULT '{}'::text[],
  technologies TEXT[] DEFAULT '{}'::text[],
  career_interests TEXT[] DEFAULT '{}'::text[],
  job_preferences TEXT[] DEFAULT '{}'::text[],
  career_goals TEXT[] DEFAULT '{}'::text[],
  learning_goals TEXT[] DEFAULT '{}'::text[],
  salary_preferences JSONB DEFAULT '{"currency": "INR", "min_lpa": 0, "expected_lpa": 0, "stipend_min": 0}'::jsonb,
  resume_id TEXT,
  resume_url TEXT,
  resume_filename TEXT,
  projects JSONB DEFAULT '[]'::jsonb,
  certifications JSONB DEFAULT '[]'::jsonb,
  profile_completion INTEGER DEFAULT 20,
  onboarding_completed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.career_profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DO $$ BEGIN
  CREATE POLICY "Users can view own career profile"
    ON public.career_profiles
    FOR SELECT
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users can insert own career profile"
    ON public.career_profiles
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users can update own career profile"
    ON public.career_profiles
    FOR UPDATE
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Public or Authenticated can view public profiles"
    ON public.career_profiles
    FOR SELECT
    USING (true);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Admins have full access to career profiles"
    ON public.career_profiles
    FOR ALL
    USING (
      EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND (role IN ('admin', 'super_admin') OR is_admin = true)
      )
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_career_profiles_user_id ON public.career_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_career_profiles_target_roles ON public.career_profiles USING GIN (target_roles);
CREATE INDEX IF NOT EXISTS idx_career_profiles_skills ON public.career_profiles USING GIN (skills);
CREATE INDEX IF NOT EXISTS idx_career_profiles_preferred_locations ON public.career_profiles USING GIN (preferred_locations);
