-- ===================================================================
-- ASCI ACADEMY — PHASE 1: STUDENT INTELLIGENCE & PERSONALIZATION FOUNDATION
-- Schema Migration: Extends career_profiles with student growth attributes
-- Creates unified student_profiles view without duplicating data
-- ===================================================================

-- 1. Extend career_profiles with Phase 1 personalization attributes
ALTER TABLE public.career_profiles
  ADD COLUMN IF NOT EXISTS weekly_learning_hours INTEGER DEFAULT 8,
  ADD COLUMN IF NOT EXISTS preferred_learning_style TEXT DEFAULT 'project-based',
  ADD COLUMN IF NOT EXISTS remote_preference TEXT DEFAULT 'flexible',
  ADD COLUMN IF NOT EXISTS skill_evidence JSONB DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS current_roadmap TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS current_milestone JSONB DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS active_courses JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS completed_courses JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS practice_history JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS project_history JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS resume_status TEXT DEFAULT 'none',
  ADD COLUMN IF NOT EXISTS github_status TEXT DEFAULT 'disconnected',
  ADD COLUMN IF NOT EXISTS portfolio_status TEXT DEFAULT 'empty',
  ADD COLUMN IF NOT EXISTS applications JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS saved_opportunities TEXT[] DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS last_active_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  ADD COLUMN IF NOT EXISTS current_streak INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS weekly_goal JSONB DEFAULT '{"targetMinutes": 480, "completedMinutes": 0, "targetTasks": 5, "completedTasks": 0}'::jsonb,
  ADD COLUMN IF NOT EXISTS weekly_progress INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS roadmap_status TEXT DEFAULT 'active' CHECK (roadmap_status IN ('active', 'paused', 'completed')),
  ADD COLUMN IF NOT EXISTS dismissed_recommendations TEXT[] DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS saved_recommendations TEXT[] DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS irrelevant_recommendations TEXT[] DEFAULT '{}'::text[];

-- 2. Indexes for fast state and recommendation queries
CREATE INDEX IF NOT EXISTS idx_career_profiles_last_active ON public.career_profiles(last_active_at DESC);
CREATE INDEX IF NOT EXISTS idx_career_profiles_roadmap_status ON public.career_profiles(roadmap_status);

-- 3. Unified student_profiles view combining auth profile and growth attributes
CREATE OR REPLACE VIEW public.student_profiles AS
SELECT
  cp.id,
  cp.user_id,
  COALESCE(cp.career_goals[1], '') AS career_goal,
  cp.target_roles,
  cp.experience_level,
  cp.learning_goals,
  cp.weekly_learning_hours,
  cp.preferred_learning_style,
  cp.preferred_locations AS target_locations,
  cp.remote_preference,
  cp.skills,
  cp.skill_evidence,
  cp.career_interests AS interests,
  cp.current_roadmap,
  cp.current_milestone,
  cp.active_courses,
  cp.completed_courses,
  cp.practice_history,
  cp.project_history,
  cp.resume_status,
  cp.github_status,
  cp.portfolio_status,
  cp.applications,
  cp.saved_opportunities,
  cp.last_active_at,
  cp.current_streak,
  cp.weekly_goal,
  cp.weekly_progress,
  cp.roadmap_status,
  cp.dismissed_recommendations,
  cp.saved_recommendations,
  cp.irrelevant_recommendations,
  cp.created_at,
  cp.updated_at
FROM public.career_profiles cp;
