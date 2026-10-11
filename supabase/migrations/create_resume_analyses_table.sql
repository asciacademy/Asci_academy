-- ===================================================================
-- ASCI RESUME ANALYZER - RESUME ANALYSES TABLE
-- Stores private structured resume extractions and quality reports
-- Never exposed publicly - Users can delete their data at any time
-- ===================================================================

CREATE TABLE IF NOT EXISTS public.resume_analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  filename TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size_bytes INTEGER,
  extracted_profile JSONB NOT NULL DEFAULT '{}'::jsonb,
  quality_analysis JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_applied_to_career_profile BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.resume_analyses ENABLE ROW LEVEL SECURITY;

-- Strict Privacy Policies: Never exposed publicly
DO $$ BEGIN
  CREATE POLICY "Users can only view their own resume analyses"
    ON public.resume_analyses
    FOR SELECT
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users can insert their own resume analyses"
    ON public.resume_analyses
    FOR INSERT
    WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users can update their own resume analyses"
    ON public.resume_analyses
    FOR UPDATE
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users can delete their own resume analyses"
    ON public.resume_analyses
    FOR DELETE
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

CREATE INDEX IF NOT EXISTS idx_resume_analyses_user ON public.resume_analyses(user_id);
