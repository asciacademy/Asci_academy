# Supabase Migrations — Ordered Empty-DB Replay Plan

> **Important:** Do **not** rename existing migrations that may already be recorded in a production `supabase_migrations.schema_migrations` table. Use this documented sequence when bootstrapping an **empty** local/staging database from zero, or consolidate into timestamped baseline files only for a fresh database.

## Current State
- `supabase/migrations/` contains **37 SQL files**:
  - **33 un-timestamped** legacy files (`add_*.sql`, `admin_migration.sql`, `create_*.sql`, `fix_*.sql`, `production_*.sql`, `remove_*.sql`, `supabase_schema*.sql`, `upgrade_*.sql`).
  - **4 timestamped** files (`20261216000000`–`20261218000000`).

## Recommended Empty-Database Replay Order

1. **Core Schema & Auth**
   - `supabase_schema.sql`
   - `supabase_schema_v2.sql`
   - `fix_auth_trigger.sql`
   - `fix_profile_columns.sql`
   - `add_is_banned_to_profiles.sql`
   - `fix_rls_recursion.sql`
   - `admin_migration.sql`
2. **Courses, Learning & Gamification**
   - `add_course_columns.sql`
   - `add_certificates_table.sql`
   - `add_gamification_and_daily_tasks.sql`
   - `create_live_classes_table.sql`
   - `create_announcements_table.sql`
   - `upgrade_popups_and_announcements.sql`
   - `create_testimonials_table.sql`
   - `remove_specific_courses.sql`
3. **Payments**
   - `add_stripe_columns.sql` *(legacy)*
   - `add_razorpay_columns.sql`
   - `create_payment_orders.sql`
4. **Opportunities, Career & Growth CRM**
   - `create_unstop_ecosystem_tables.sql`
   - `extend_opportunities_for_jobs_and_internships.sql`
   - `create_opportunity_intelligence_tables.sql`
   - `create_discovery_queue_tables.sql`
   - `create_change_detection_and_versions.sql`
   - `create_merge_review_tables.sql`
   - `create_opportunity_posts_and_notifications.sql`
   - `create_verification_logs_tables.sql`
   - `create_career_profiles_table.sql`
   - `create_resume_analyses_table.sql`
   - `create_recommendations_and_applications.sql`
   - `create_student_intelligence_system.sql`
   - `create_growth_crm_os.sql`
5. **Security & Hardening**
   - `production_hardening_security_and_rls.sql`
   - `production_security_hardening_phase6.sql`
6. **Timestamped Migrations (Apply in Exact Order)**
   - `20261216000000_extend_user_role_enum.sql`
   - `20261216000001_merge_asci_craft_unified.sql`
   - `20261216000002_merge_asci_craft_triggers.sql`
   - `20261218000000_phase1_security_and_payments.sql`

## Regenerating Database Types
After applying all migrations to a local or staging Supabase instance, run:
```bash
npx supabase gen types typescript --project-id <PROJECT_ID> > lib/supabase/database.types.ts
```
