-- ==============================================================================
-- ASCI ACADEMY: OPPORTUNITY DEDUPLICATION & MERGE REVIEW SCHEMA
-- Migration: create_merge_review_tables.sql
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.opportunity_merge_reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  primary_opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  candidate_opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE SET NULL,
  candidate_source_url TEXT NOT NULL,
  candidate_title TEXT NOT NULL,
  candidate_payload JSONB NOT NULL,
  match_level TEXT NOT NULL CHECK (match_level IN ('exact', 'strong', 'possible', 'different')),
  similarity_score NUMERIC(4, 3) NOT NULL,
  signal_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'merged', 'kept_separate', 'review_later')),
  reviewed_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.opportunity_merge_reviews ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Admins manage merge reviews" 
    ON public.opportunity_merge_reviews 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

CREATE INDEX IF NOT EXISTS idx_merge_reviews_status_score 
  ON public.opportunity_merge_reviews(status, similarity_score DESC) 
  WHERE status = 'pending';

CREATE INDEX IF NOT EXISTS idx_merge_reviews_primary 
  ON public.opportunity_merge_reviews(primary_opportunity_id);
