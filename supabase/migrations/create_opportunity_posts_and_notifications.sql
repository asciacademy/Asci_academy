-- ===================================================================
-- ASCI OPPORTUNITY INTELLIGENCE ENGINE - POSTS & NOTIFICATIONS
-- Migration: Add audit fields to opportunity_posts and create notification preferences
-- ===================================================================

-- 1. Update opportunity_posts for automated system posts and auditability
ALTER TABLE public.opportunity_posts
  ALTER COLUMN author_id DROP NOT NULL;

ALTER TABLE public.opportunity_posts
  ADD COLUMN IF NOT EXISTS published_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  ADD COLUMN IF NOT EXISTS generated_by TEXT DEFAULT 'system_post_generator',
  ADD COLUMN IF NOT EXISTS source_opportunity JSONB DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS generation_time TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()),
  ADD COLUMN IF NOT EXISTS facts_used JSONB DEFAULT '{}'::jsonb;

-- Index for speedy feed generation
CREATE INDEX IF NOT EXISTS idx_opportunity_posts_pub_at 
  ON public.opportunity_posts(published_at DESC);

CREATE INDEX IF NOT EXISTS idx_opportunity_posts_opp_id 
  ON public.opportunity_posts(opportunity_id);

-- Ensure public can view posts for published opportunities
DO $$ BEGIN
  CREATE POLICY "Public read published opportunity posts" 
    ON public.opportunity_posts 
    FOR SELECT 
    USING (true);
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- Admins and system services can insert automated posts
DO $$ BEGIN
  CREATE POLICY "Admins and service insert opportunity posts" 
    ON public.opportunity_posts 
    FOR INSERT 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 2. Create opportunity_notification_preferences table
CREATE TABLE IF NOT EXISTS public.opportunity_notification_preferences (
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
  notify_skill_matches BOOLEAN DEFAULT true NOT NULL,
  notify_bookmark_deadline_approaching BOOLEAN DEFAULT true NOT NULL,
  notify_bookmark_deadline_changed BOOLEAN DEFAULT true NOT NULL,
  notify_new_internships BOOLEAN DEFAULT true NOT NULL,
  notify_new_hackathons BOOLEAN DEFAULT true NOT NULL,
  notify_new_competitions BOOLEAN DEFAULT true NOT NULL,
  notify_new_jobs BOOLEAN DEFAULT true NOT NULL,
  max_notifications_per_day INTEGER DEFAULT 3 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.opportunity_notification_preferences ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Users view own notification preferences" 
    ON public.opportunity_notification_preferences 
    FOR SELECT 
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users insert/update own notification preferences" 
    ON public.opportunity_notification_preferences 
    FOR ALL 
    USING (auth.uid() = user_id) 
    WITH CHECK (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Admins manage all notification preferences" 
    ON public.opportunity_notification_preferences 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- 3. Enhance opportunity_notifications for opportunity post linking and explainability
ALTER TABLE public.opportunity_notifications
  ADD COLUMN IF NOT EXISTS post_id UUID REFERENCES public.opportunity_posts(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS reason TEXT;

CREATE INDEX IF NOT EXISTS idx_opportunity_notifications_user_created 
  ON public.opportunity_notifications(user_id, created_at DESC);
