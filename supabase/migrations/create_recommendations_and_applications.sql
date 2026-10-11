-- ===================================================================
-- ASCI OPPORTUNITY INTELLIGENCE ENGINE - RECOMMENDATIONS & APPLICATIONS
-- Migration: Add user recommendation profile attributes and application tracking
-- ===================================================================

-- 1. Add student recommendation preference columns to profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS skills TEXT[] DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS interests TEXT[] DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS career_goals TEXT[] DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS location_city TEXT,
  ADD COLUMN IF NOT EXISTS location_country TEXT DEFAULT 'India',
  ADD COLUMN IF NOT EXISTS preferred_types TEXT[] DEFAULT '{}'::text[];

-- 2. Create opportunity_applications table for tracking student submissions
CREATE TABLE IF NOT EXISTS public.opportunity_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  status TEXT DEFAULT 'applied' CHECK (status IN ('applied', 'reviewing', 'shortlisted', 'accepted', 'rejected', 'withdrawn')),
  applied_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  source TEXT DEFAULT 'direct',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id, opportunity_id)
);

-- Index for speedy user application lookups
CREATE INDEX IF NOT EXISTS idx_opportunity_applications_user 
  ON public.opportunity_applications(user_id, applied_at DESC);

CREATE INDEX IF NOT EXISTS idx_opportunity_applications_opp 
  ON public.opportunity_applications(opportunity_id);

-- Enable Row Level Security
ALTER TABLE public.opportunity_applications ENABLE ROW LEVEL SECURITY;

-- Students view their own applications
DO $$ BEGIN
  CREATE POLICY "Users view own opportunity applications" 
    ON public.opportunity_applications 
    FOR SELECT 
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- Students submit applications
DO $$ BEGIN
  CREATE POLICY "Users insert own opportunity applications" 
    ON public.opportunity_applications 
    FOR INSERT 
    WITH CHECK (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- Students update their own application notes or withdrawal
DO $$ BEGIN
  CREATE POLICY "Users update own opportunity applications" 
    ON public.opportunity_applications 
    FOR UPDATE 
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- Admins and Service Workers have full control
DO $$ BEGIN
  CREATE POLICY "Admins manage opportunity applications" 
    ON public.opportunity_applications 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;
