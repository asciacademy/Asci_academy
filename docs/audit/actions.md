# ASCI Academy — Server Actions & Authorization Audit

> Generated during **Phase 0 (Read & Record Only)** across all **30 `'use server'` files** (**251 exported functions**).

## 1. Critical Authorization & Security Findings in Server Actions

1. **`lib/growth-crm/actions.ts` (7 functions — CRITICAL):**
   - `updateLeadStatus`, `addLeadNote`, `createGrowthTask`, `updateGrowthTaskStatus`, `submitAmbassadorApplication`, `approveCommissionPayout`, `createGrowthCoupon` perform **no authentication or admin role check whatsoever**. Combined with missing RLS on all 20 `growth_*` tables, any anonymous user can invoke these server actions to approve payouts or forge coupons.
2. **`app/actions/gamification.ts` (6 functions — CRITICAL):**
   - `awardUserXpServer` trusts arbitrary client-passed `amount` without validation or cap; `claimDailyTaskServer` trusts `xpAmount` without daily deduplication; `getUserGamificationStats` accepts an arbitrary `providedUserId`. Additionally, unauthenticated callers receive synthetic `success: true` XP responses.
3. **`app/actions/discovery.ts` (4 of 6 functions unguarded — HIGH):**
   - `triggerManualDiscoveryAction` properly calls `verifyAdminAccess()`, while `getDiscoveryQueueTelemetryAction`, `getFailedQueueJobsAction`, `getRecentSyncRunsAction`, and **mutation `retryFailedQueueItemAction`** lack `verifyAdminAccess()` (`queryOpportunitiesAction` is intentionally public search).
4. **`app/actions/change-detection.ts` (all 4 functions unguarded — HIGH):**
   - `detectAndApplyOpportunityUpdateAction`, `previewOpportunityDiffAction`, `sweepOpportunityExpirationsAction`, and `getOpportunityVersionHistoryAction` perform no `auth.getUser()` or `verifyAdminAccess()` check; `detectAndApplyOpportunityUpdateAction` also trusts caller-supplied `options.changedBy`.
5. **`app/actions/career.ts` (2 of 4 functions unguarded — HIGH):**
   - `verifyJobAvailabilityAction` and `sweepCareerAvailabilityAction` execute outbound verification fetches and DB status updates with **no auth or admin check**.
6. **`app/actions/live-classes.ts` (`registerForLiveClass` — MEDIUM/HIGH):**
   - Calls `supabase.auth.getUser()` and ignores `null`, allowing unauthenticated callers to increment `live_classes.attendees_count` without authentication or a per-user registration row. Admin CRUD actions properly call `requireAdmin()`.
7. **`app/actions/testimonials.ts` (`createTestimonial` — MEDIUM):**
   - Any signed-in user creates a testimonial with hardcoded `is_approved: true`, bypassing moderation. Admin moderation functions verify `admin`/`super_admin`.
8. **Duplicate & Conflicting Course/Auth Action Modules:**
   - **Auth duplication:** `app/actions/auth.ts` vs `app/auth/actions.ts` (duplicate login/signup/signout flows; `app/auth/actions.ts:11` references non-existent `app/.env.local`).
   - **Course/curriculum schema split:** `app/actions/courses.ts` and `app/actions/curriculum.ts` query legacy `modules` (`sequence_order`, `is_deleted`, `is_published`), while `lib/course-actions.ts` queries `course_modules` (`position`, `status`). Notice `app/actions/courses.ts` `enrollInCourse` attempts to `INSERT` missing bundled courses using the student's session client.
   - **Studio ownership reliance on RLS:** In `lib/course-actions.ts`, `studio()` checks `requireProfile(['instructor', 'admin'])` but mutations update/delete by `id` without explicit `.eq('instructor_id', profile.id)` in application code (relying on PostgreSQL RLS).

## 2. Module Overview (30 Files)

| File | Exports | Guard Helper | Auth / Role Pattern |
|---|---:|---|---|
| `app/actions/admin-opportunities.ts` | 17 | `verifyAdminAccess` | verifyAdminAccess(), supabase.auth.getUser(), role-check |
| `app/actions/admin.ts` | 37 | `requireAdmin` | requireAdmin(), role-check |
| `app/actions/auth.ts` | 4 | Inline per-function | Public auth entrypoints (`supabase.auth.*`) |
| `app/actions/career-goal-engine.ts` | 5 | Inline per-function | supabase.auth.getUser(), role-check |
| `app/actions/career-profile.ts` | 5 | Inline per-function | supabase.auth.getUser() |
| `app/actions/career.ts` | 4 | Inline per-function | None detected |
| `app/actions/certificates.ts` | 3 | Inline per-function | supabase.auth.getUser() |
| `app/actions/change-detection.ts` | 4 | Inline per-function | **NONE (unguarded)** |
| `app/actions/courses.ts` | 5 | Inline per-function | supabase.auth.getUser() |
| `app/actions/curriculum.ts` | 10 | `requireCurriculumAdmin` | requireCurriculumAdmin(), supabase.auth.getUser(), role-check |
| `app/actions/deduplication.ts` | 3 | Inline per-function | verifyAdminAccess() |
| `app/actions/discovery.ts` | 6 | Inline per-function | verifyAdminAccess() |
| `app/actions/gamification.ts` | 6 | Inline per-function | supabase.auth.getUser() |
| `app/actions/live-classes.ts` | 7 | `requireAdmin` | requireAdmin(), supabase.auth.getUser() |
| `app/actions/privacy-deletion.ts` | 1 | Inline per-function | supabase.auth.getUser() |
| `app/actions/recommendations.ts` | 2 | Inline per-function | supabase.auth.getUser() |
| `app/actions/resume-analyzer.ts` | 4 | Inline per-function | supabase.auth.getUser() |
| `app/actions/stats.ts` | 1 | Inline per-function | None detected |
| `app/actions/testimonials.ts` | 5 | Inline per-function | supabase.auth.getUser(), role-check |
| `app/actions/unstop.ts` | 10 | Inline per-function | supabase.auth.getUser(), role-check |
| `app/actions/user-courses.ts` | 3 | Inline per-function | supabase.auth.getUser() |
| `app/actions/user.ts` | 8 | Inline per-function | supabase.auth.getUser(), role-check |
| `app/actions/verification.ts` | 3 | Inline per-function | verifyAdminAccess() |
| `app/auth/actions.ts` | 9 | Inline per-function | Public auth entrypoints (`supabase.auth.*`) |
| `app/dashboard/actions.ts` | 38 | Inline per-function | getSession(), requireProfile(), requireProfile(['student']), requireProfile(['employer']), requireProfile(['admin']), requireProfile(['admin', 'instructor']), role-check, requireProfile(['employer', 'admin']) |
| `app/onboarding/actions.ts` | 4 | Inline per-function | getSession() |
| `lib/course-actions.ts` | 29 | `studio` | getSession(), role-check, requireProfile(['admin']), studio() -> requireProfile(['instructor','admin']), requireProfile() |
| `lib/growth-crm/actions.ts` | 7 | Inline per-function | **NONE (unguarded)** |
| `lib/pass-actions.ts` | 2 | Inline per-function | requireProfile(), service-role |
| `lib/path-actions.ts` | 9 | `admin` | admin() -> requireProfile(['admin']), getSession(), requireProfile() |

## 3. Complete Per-Function Audit (251 Exported Functions)

### `app/actions/admin-opportunities.ts` (17 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `verifyAdminAccess` | 141 | `verifyAdminAccess()`, `supabase.auth.getUser()`, `role-check` | `profiles`, `opportunities` |
| `getAdminIntelligenceOverviewAction` | 204 | `verifyAdminAccess()` | `opportunity_sources`, `opportunities` |
| `getSourceHealthListAction` | 286 | `verifyAdminAccess()` | `opportunity_sources` |
| `updateSourceManagementAction` | 389 | `verifyAdminAccess()` | `opportunity_sources` |
| `triggerSourceManualSyncAction` | 434 | `verifyAdminAccess()` | — |
| `getSourceErrorsDiagnosticsAction` | 491 | `verifyAdminAccess()` | `opportunity_sources` |
| `getAdminReviewQueueAction` | 547 | `verifyAdminAccess()` | `opportunities` |
| `getAdminAllOpportunitiesAction` | 739 | `verifyAdminAccess()` | `opportunities` |
| `adminApproveOpportunityAction` | 808 | `verifyAdminAccess()` | `opportunities`, `opportunity_verification_logs` |
| `adminRejectOpportunityAction` | 886 | `verifyAdminAccess()` | `opportunities` |
| `adminExpireOpportunityAction` | 925 | `verifyAdminAccess()` | `opportunities` |
| `adminEditOpportunityAction` | 958 | `verifyAdminAccess()` | `opportunities` |
| `getOpportunityInspectorDetailsAction` | 1007 | `verifyAdminAccess()` | `opportunities`, `opportunity_sources_map`, `opportunity_merge_reviews` |
| `getAdminProductionMetricsAction` | 1184 | `verifyAdminAccess()` | — |
| `getAdminDeadLetterQueueAction` | 1201 | `verifyAdminAccess()` | — |
| `adminReplayDeadLetterAction` | 1212 | `verifyAdminAccess()` | — |
| `adminReapStuckJobsAction` | 1224 | `verifyAdminAccess()` | — |

### `app/actions/admin.ts` (37 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getAllUsers` | 32 | `requireAdmin()` | `profiles` |
| `updateUserRole` | 55 | `requireAdmin()` | `profiles` |
| `updateUserXP` | 67 | `requireAdmin()` | `profiles` |
| `deleteUser` | 79 | `requireAdmin()` | `profiles` |
| `banUser` | 91 | `requireAdmin()` | `profiles` |
| `getAdminCourses` | 104 | `requireAdmin()` | `courses`, `enrollments` |
| `toggleCoursePublish` | 144 | `requireAdmin()` | `courses` |
| `toggleCoursePremium` | 164 | `requireAdmin()` | `courses` |
| `updateCourseDetails` | 177 | `requireAdmin()` | `courses` |
| `createCourse` | 204 | `requireAdmin()` | `courses` |
| `deleteCourse` | 273 | `requireAdmin()` | `courses` |
| `duplicateCourse` | 290 | `requireAdmin()` | `courses`, `modules`, `lessons` |
| `batchUpdateCoursesPublish` | 362 | `requireAdmin()` | `courses` |
| `batchUpdateCoursesPremium` | 375 | `requireAdmin()` | `courses` |
| `batchDeleteCourses` | 388 | `requireAdmin()` | `courses` |
| `getAllTestimonialsAdmin` | 402 | `requireAdmin()` | `testimonials` |
| `approveTestimonial` | 412 | `requireAdmin()` | `testimonials` |
| `deleteTestimonial` | 425 | `requireAdmin()` | `testimonials` |
| `getAdminStats` | 439 | `requireAdmin()` | `profiles`, `courses`, `testimonials`, `enrollments`, `jobs`, `job_applications` |
| `getRecentActivity` | 472 | `requireAdmin()` | `profiles` |
| `getAnnouncements` | 485 | `requireAdmin()` | `announcements` |
| `createAnnouncement` | 503 | `requireAdmin()` | `announcements` |
| `updateAnnouncement` | 563 | `requireAdmin()` | `announcements` |
| `deleteAnnouncement` | 613 | `requireAdmin()` | `announcements` |
| `toggleAnnouncement` | 627 | `requireAdmin()` | `announcements` |
| `getActiveSitePopup` | 644 | **NONE** | `announcements` |
| `getAdminOpportunities` | 690 | `requireAdmin()` | `jobs`, `job_applications` |
| `createAdminOpportunity` | 735 | `requireAdmin()` | `jobs`, `opportunities` |
| `updateAdminOpportunity` | 820 | `requireAdmin()` | `jobs` |
| `deleteAdminOpportunity` | 868 | `requireAdmin()` | `jobs`, `opportunities` |
| `toggleOpportunityFeatured` | 890 | `requireAdmin()` | `jobs` |
| `createAdminHackathon` | 908 | `requireAdmin()` | `hackathons`, `opportunities` |
| `updateAdminHackathon` | 991 | `requireAdmin()` | `hackathons` |
| `deleteAdminHackathon` | 1031 | `requireAdmin()` | `hackathons`, `opportunities` |
| `createAdminMentor` | 1055 | `requireAdmin()`, `role-check` | `mentors` |
| `updateAdminMentor` | 1098 | `requireAdmin()`, `role-check` | `mentors` |
| `deleteAdminMentor` | 1135 | `requireAdmin()` | `mentors` |

### `app/actions/auth.ts` (4 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `login` | 10 | **NONE** | — |
| `signup` | 56 | **NONE** | — |
| `signout` | 131 | **NONE** | — |
| `signInWithGoogle` | 139 | **NONE** | — |

### `app/actions/career-goal-engine.ts` (5 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getTargetRolesAction` | 25 | **NONE** | — |
| `getTargetRoleAction` | 38 | **NONE** | — |
| `getTaxonomyAction` | 52 | **NONE** | — |
| `getGoalGapAnalysisAction` | 65 | `supabase.auth.getUser()`, `role-check` | `career_profiles`, `resume_analyses` |
| `setTargetRoleAction` | 199 | `supabase.auth.getUser()`, `role-check` | `career_profiles` |

### `app/actions/career-profile.ts` (5 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getCareerProfileAction` | 19 | `supabase.auth.getUser()` | `career_profiles`, `profiles` |
| `upsertCareerProfileAction` | 129 | `supabase.auth.getUser()` | `career_profiles`, `profiles` |
| `updateProgressiveStepAction` | 197 | `supabase.auth.getUser()` | — |
| `saveCareerOnboardingAction` | 290 | `supabase.auth.getUser()` | — |
| `getPersonalizedCareerRecommendationsAction` | 338 | `supabase.auth.getUser()` | `career_profiles`, `opportunities` |

### `app/actions/career.ts` (4 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `queryJobsAction` | 11 | **NONE** | — |
| `queryInternshipsAction` | 24 | **NONE** | — |
| `verifyJobAvailabilityAction` | 38 | **NONE** | `opportunities` |
| `sweepCareerAvailabilityAction` | 58 | **NONE** | — |

### `app/actions/certificates.ts` (3 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `generateCertificateAction` | 20 | `supabase.auth.getUser()` | `profiles`, `certificates`, `courses`, `lesson_progress`, `enrollments` |
| `getCertificateByUniqueIdAction` | 264 | **NONE** | `certificates` |
| `getUserCertificatesAction` | 296 | `supabase.auth.getUser()` | `certificates` |

### `app/actions/change-detection.ts` (4 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `detectAndApplyOpportunityUpdateAction` | 23 | **NONE** | `opportunities` |
| `previewOpportunityDiffAction` | 76 | **NONE** | `opportunities` |
| `sweepOpportunityExpirationsAction` | 104 | **NONE** | `opportunities` |
| `getOpportunityVersionHistoryAction` | 141 | **NONE** | — |

### `app/actions/courses.ts` (5 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getAllCourses` | 10 | **NONE** | `courses` |
| `getCourseContent` | 50 | **NONE** | `courses` |
| `checkEnrollment` | 108 | `supabase.auth.getUser()` | `courses`, `enrollments` |
| `enrollInCourse` | 136 | `supabase.auth.getUser()` | `courses`, `enrollments` |
| `getLessonContent` | 205 | **NONE** | `lessons` |

### `app/actions/curriculum.ts` (10 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `requireCurriculumAdmin` | 9 | `requireCurriculumAdmin()`, `supabase.auth.getUser()`, `role-check` | `profiles` |
| `validateCurriculumBeforePublish` | 34 | **NONE** | `courses`, `modules`, `lessons` |
| `createModule` | 97 | `requireCurriculumAdmin()` | `modules` |
| `updateModule` | 135 | `requireCurriculumAdmin()` | `modules` |
| `deleteModule` | 167 | `requireCurriculumAdmin()` | `modules` |
| `reorderModule` | 190 | `requireCurriculumAdmin()` | `modules` |
| `createLesson` | 230 | `requireCurriculumAdmin()` | `lessons` |
| `updateLesson` | 276 | `requireCurriculumAdmin()` | `lessons` |
| `deleteLesson` | 337 | `requireCurriculumAdmin()` | `lessons` |
| `reorderLesson` | 359 | `requireCurriculumAdmin()` | `lessons` |

### `app/actions/deduplication.ts` (3 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getPendingMergeReviewsAction` | 13 | `verifyAdminAccess()` | — |
| `resolveMergeReviewAction` | 29 | `verifyAdminAccess()` | — |
| `checkOpportunityDuplicateAction` | 72 | `verifyAdminAccess()` | `opportunities` |

### `app/actions/discovery.ts` (6 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `triggerManualDiscoveryAction` | 19 | `verifyAdminAccess()` | — |
| `getDiscoveryQueueTelemetryAction` | 76 | **NONE** | — |
| `getFailedQueueJobsAction` | 94 | **NONE** | — |
| `getRecentSyncRunsAction` | 108 | **NONE** | `opportunity_sync_runs` |
| `retryFailedQueueItemAction` | 132 | **NONE** | `opportunity_discovery_queue` |
| `queryOpportunitiesAction` | 164 | **NONE** | — |

### `app/actions/gamification.ts` (6 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `recordLessonCompletion` | 43 | `supabase.auth.getUser()` | `profiles`, `lesson_progress`, `courses` |
| `claimDailyTaskServer` | 301 | `supabase.auth.getUser()` | `profiles` |
| `recordDailyCheckinServer` | 356 | `supabase.auth.getUser()` | `profiles` |
| `getUserGamificationStats` | 463 | `supabase.auth.getUser()` | `profiles`, `lesson_progress` |
| `awardUserXpServer` | 557 | `supabase.auth.getUser()` | `profiles` |
| `purchaseStreakShieldServer` | 660 | `supabase.auth.getUser()` | `profiles` |

### `app/actions/live-classes.ts` (7 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getLiveClasses` | 32 | **NONE** | `live_classes` |
| `getLiveClassById` | 53 | **NONE** | `live_classes` |
| `createAdminLiveClass` | 79 | `requireAdmin()` | `live_classes` |
| `updateAdminLiveClass` | 126 | `requireAdmin()` | `live_classes` |
| `toggleLiveClassStatus` | 173 | `requireAdmin()` | `live_classes` |
| `deleteAdminLiveClass` | 196 | `requireAdmin()` | `live_classes` |
| `registerForLiveClass` | 219 | `supabase.auth.getUser()` | `live_classes` |

### `app/actions/privacy-deletion.ts` (1 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `requestCareerDataDeletionAction` | 22 | `supabase.auth.getUser()` | `resume_analyses`, `career_profiles`, `opportunity_applications`, `opportunity_bookmarks`, `profiles` |

### `app/actions/recommendations.ts` (2 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getPersonalizedOpportunityFeedAction` | 20 | `supabase.auth.getUser()` | — |
| `recordOpportunityApplicationAction` | 62 | `supabase.auth.getUser()` | `opportunity_applications`, `opportunities` |

### `app/actions/resume-analyzer.ts` (4 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `analyzeResumeFileAction` | 12 | `supabase.auth.getUser()` | `resume_analyses` |
| `applyResumeToCareerProfileAction` | 93 | `supabase.auth.getUser()` | `resume_analyses` |
| `deleteResumeDataAction` | 175 | `supabase.auth.getUser()` | `resume_analyses`, `career_profiles` |
| `getLatestResumeAnalysisAction` | 222 | `supabase.auth.getUser()` | `resume_analyses` |

### `app/actions/stats.ts` (1 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getPlatformStats` | 12 | **NONE** | `testimonials`, `profiles`, `courses` |

### `app/actions/testimonials.ts` (5 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getTestimonials` | 6 | **NONE** | `testimonials` |
| `createTestimonial` | 61 | `supabase.auth.getUser()` | `testimonials` |
| `getAllTestimonialsAdmin` | 97 | `supabase.auth.getUser()`, `role-check` | `profiles`, `testimonials` |
| `approveTestimonial` | 119 | `supabase.auth.getUser()`, `role-check` | `profiles`, `testimonials` |
| `deleteTestimonial` | 141 | `supabase.auth.getUser()`, `role-check` | `profiles`, `testimonials` |

### `app/actions/unstop.ts` (10 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getEcosystemData` | 33 | `supabase.auth.getUser()` | `hackathons`, `hackathon_registrations`, `jobs`, `job_applications`, `skill_assessments`, `assessment_submissions`, `mentors`, `mentor_bookings`, `teammate_posts`, `potd_problems`, `ambassador_profiles`, `ats_resumes` |
| `registerHackathonAction` | 347 | `supabase.auth.getUser()` | `hackathon_registrations` |
| `submitHackathonProjectAction` | 381 | `supabase.auth.getUser()` | `hackathon_registrations` |
| `applyJobAction` | 416 | `supabase.auth.getUser()` | `job_applications` |
| `submitAssessmentAction` | 449 | `supabase.auth.getUser()` | `assessment_submissions` |
| `bookMentorAction` | 483 | `supabase.auth.getUser()` | `mentor_bookings` |
| `createTeammatePostAction` | 528 | `supabase.auth.getUser()`, `role-check` | `teammate_posts` |
| `solvePOTDAction` | 573 | `supabase.auth.getUser()` | `potd_submissions` |
| `saveAtsResumeAction` | 601 | `supabase.auth.getUser()` | `ats_resumes` |
| `claimAmbassadorPerkAction` | 639 | `supabase.auth.getUser()` | `ambassador_profiles` |

### `app/actions/user-courses.ts` (3 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `syncWishlistServer` | 30 | `supabase.auth.getUser()` | — |
| `recordHistoryServer` | 56 | `supabase.auth.getUser()` | — |
| `getUserSavedDataServer` | 84 | `supabase.auth.getUser()` | — |

### `app/actions/user.ts` (8 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `getUserProfile` | 17 | `supabase.auth.getUser()` | `profiles` |
| `updateUserProfile` | 65 | `supabase.auth.getUser()` | `profiles`, `career_profiles`, `ats_resumes` |
| `getUserEnrollmentsWithProgress` | 133 | `supabase.auth.getUser()` | `enrollments`, `lesson_progress` |
| `getPublicProfile` | 206 | **NONE** | `profiles`, `lesson_progress` |
| `getUserWeeklyActivity` | 258 | `supabase.auth.getUser()` | `lesson_progress` |
| `getUserRecentActivityLogs` | 311 | `supabase.auth.getUser()` | `lesson_progress` |
| `getUserActivityEvents` | 357 | `supabase.auth.getUser()` | `lesson_progress` |
| `getDashboardBundle` | 412 | `supabase.auth.getUser()`, `role-check` | `profiles`, `enrollments`, `lesson_progress`, `courses` |

### `app/actions/verification.ts` (3 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `verifyOpportunityAction` | 13 | `verifyAdminAccess()` | `opportunities`, `opportunity_sources_map`, `opportunity_verification_logs` |
| `runExpiredOpportunitiesSweepAction` | 114 | `verifyAdminAccess()` | `opportunities` |
| `manualApproveOpportunityAction` | 155 | `verifyAdminAccess()` | `opportunities` |

### `app/auth/actions.ts` (9 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `signInWithPassword` | 19 | **NONE** | — |
| `signUp` | 28 | **NONE** | `site_settings` |
| `resendVerificationEmail` | 49 | **NONE** | — |
| `sendEmailCode` | 63 | **NONE** | — |
| `verifyEmailCode` | 75 | **NONE** | — |
| `signInWithProvider` | 84 | **NONE** | — |
| `sendPasswordReset` | 97 | **NONE** | — |
| `updatePassword` | 107 | **NONE** | — |
| `signOut` | 117 | **NONE** | — |

### `app/dashboard/actions.ts` (38 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `completeOnboarding` | 18 | `getSession()` | `profiles` |
| `updateProfile` | 45 | `requireProfile()` | `profiles` |
| `toggleSave` | 66 | `requireProfile()` | `saved_opportunities` |
| `applyToOpportunity` | 77 | `requireProfile(['student'])` | `profiles`, `applications` |
| `withdrawApplication` | 116 | `requireProfile(['student'])` | `applications` |
| `requestMentor` | 122 | `requireProfile(['student'])` | `mentor_requests` |
| `cancelMentorRequest` | 130 | `requireProfile(['student'])` | `mentor_requests` |
| `createOrganization` | 137 | `requireProfile(['employer'])` | — |
| `updateOrganization` | 148 | `requireProfile(['employer'])` | `organizations` |
| `saveListing` | 162 | `requireProfile(['employer'])` | `opportunities` |
| `setListingStatus` | 185 | `requireProfile(['employer'])` | `opportunities` |
| `deleteListing` | 193 | `requireProfile(['employer'])` | `opportunities` |
| `updateApplication` | 200 | `requireProfile(['employer'])` | `applications` |
| `reviewListing` | 212 | `requireProfile(['admin'])` | `opportunities` |
| `setUserRole` | 221 | `requireProfile(['admin'])` | `profiles` |
| `setOrgVerified` | 230 | `requireProfile(['admin'])` | `organizations` |
| `setMentorRequestStatus` | 236 | `requireProfile(['admin'])` | `mentor_requests` |
| `addMentor` | 244 | `requireProfile(['admin'])` | `mentors` |
| `setMentorActive` | 260 | `requireProfile(['admin'])` | `mentors` |
| `markNotificationsRead` | 268 | `requireProfile()` | `notifications` |
| `createLiveClass` | 289 | `requireProfile(['admin', 'instructor'])`, `role-check` | `live_classes`, `live_class_links` |
| `setClassRecording` | 312 | `requireProfile(['admin', 'instructor'])` | `live_class_recordings` |
| `setLiveClassLink` | 321 | `requireProfile(['admin', 'instructor'])` | `live_class_links` |
| `cancelLiveClass` | 330 | `requireProfile(['admin', 'instructor'])` | `live_classes` |
| `toggleClassRegistration` | 336 | `requireProfile()` | `class_registrations` |
| `addMentorSlots` | 348 | `requireProfile(['admin'])` | `mentor_slots` |
| `setSlotLink` | 364 | `requireProfile(['admin'])` | `mentor_slots` |
| `deleteMentorSlot` | 370 | `requireProfile(['admin'])` | `mentor_slots` |
| `bookMentorSlot` | 377 | `requireProfile(['student'])` | — |
| `cancelMentorBooking` | 385 | `requireProfile(['student'])` | — |
| `createForumPost` | 394 | `requireProfile()` | `forum_posts` |
| `replyToForumPost` | 407 | `requireProfile()` | `forum_replies` |
| `deleteForumPost` | 419 | `requireProfile()` | `forum_posts` |
| `deleteForumReply` | 426 | `requireProfile()` | `forum_replies` |
| `toggleForumLike` | 432 | `requireProfile()` | `forum_likes` |
| `scheduleInterview` | 442 | `requireProfile(['employer'])` | `interviews` |
| `setInterviewStatus` | 463 | `requireProfile(['employer', 'admin'])` | `interviews` |
| `updateSiteSettings` | 472 | `requireProfile(['admin'])` | `site_settings` |

### `app/onboarding/actions.ts` (4 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `saveRoleSelection` | 29 | `getSession()` | `profiles` |
| `saveStudentOnboarding` | 46 | `getSession()` | `profiles` |
| `saveEmployerOnboarding` | 99 | `getSession()` | `profiles` |
| `finishOnboarding` | 154 | `getSession()` | `profiles` |

### `lib/course-actions.ts` (29 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `applyToTeach` | 44 | `getSession()`, `role-check` | `instructor_applications` |
| `reviewInstructorApplication` | 65 | `requireProfile(['admin'])` | `instructor_applications` |
| `reviewCourse` | 77 | `requireProfile(['admin'])` | `courses` |
| `savePriceBands` | 89 | `requireProfile(['admin'])` | `price_bands` |
| `createCourse` | 112 | `studio() -> requireProfile(['instructor','admin'])` | `courses` |
| `updateCourseDetails` | 134 | `studio() -> requireProfile(['instructor','admin'])` | `courses` |
| `setCourseStatus` | 166 | `studio() -> requireProfile(['instructor','admin'])` | `courses` |
| `deleteCourse` | 176 | `studio() -> requireProfile(['instructor','admin'])` | `courses` |
| `addModule` | 190 | `studio() -> requireProfile(['instructor','admin'])` | `course_modules` |
| `renameModule` | 198 | `studio() -> requireProfile(['instructor','admin'])` | `course_modules` |
| `deleteModule` | 206 | `studio() -> requireProfile(['instructor','admin'])` | `course_modules` |
| `moveModule` | 233 | `move() -> studio() -> requireProfile(['instructor','admin'])` | `course_modules` |
| `moveLesson` | 237 | `move() -> studio() -> requireProfile(['instructor','admin'])` | `lessons` |
| `addLesson` | 241 | `studio() -> requireProfile(['instructor','admin'])` | `lessons`, `quizzes`, `code_problems` |
| `updateLesson` | 258 | `studio() -> requireProfile(['instructor','admin'])` | `lessons`, `quizzes`, `code_problems` |
| `deleteLesson` | 293 | `studio() -> requireProfile(['instructor','admin'])` | `lessons` |
| `enrollInCourse` | 302 | `getSession()` | `enrollments` |
| `setLessonComplete` | 319 | `requireProfile()` | `lesson_progress`, `enrollments` |
| `rememberLesson` | 337 | `getSession()` | `enrollments` |
| `saveQuizSettings` | 351 | `studio() -> requireProfile(['instructor','admin'])` | `quizzes` |
| `saveQuestion` | 367 | `studio() -> requireProfile(['instructor','admin'])` | `quiz_questions`, `quiz_answer_keys` |
| `deleteQuestion` | 421 | `studio() -> requireProfile(['instructor','admin'])` | `quiz_questions` |
| `moveQuestion` | 427 | `move() -> studio() -> requireProfile(['instructor','admin'])` | `quiz_questions` |
| `submitQuiz` | 443 | `requireProfile()` | — |
| `saveCodeProblem` | 452 | `studio() -> requireProfile(['instructor','admin'])` | `code_problems` |
| `addLessonFile` | 481 | `studio() -> requireProfile(['instructor','admin'])` | `lesson_files` |
| `deleteLessonFile` | 490 | `studio() -> requireProfile(['instructor','admin'])` | `lesson_files` |
| `lessonFileUrl` | 498 | `requireProfile()` | `lesson_files` |
| `completeCodeLesson` | 508 | `requireProfile()` | — |

### `lib/growth-crm/actions.ts` (7 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `updateLeadStatus` | 11 | **NONE** | `growth_leads`, `growth_lead_activities`, `growth_lead_notes` |
| `addLeadNote` | 54 | **NONE** | `growth_lead_notes`, `growth_lead_activities` |
| `createGrowthTask` | 82 | **NONE** | `growth_tasks` |
| `updateGrowthTaskStatus` | 121 | **NONE** | `growth_tasks` |
| `submitAmbassadorApplication` | 146 | **NONE** | `growth_ambassador_applications` |
| `approveCommissionPayout` | 183 | **NONE** | `growth_commission_ledger` |
| `createGrowthCoupon` | 206 | **NONE** | `growth_coupons` |

### `lib/pass-actions.ts` (2 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `startCoursePass` | 17 | `requireProfile()`, `service-role` | `courses`, `course_passes` |
| `confirmCoursePass` | 56 | `requireProfile()` | — |

### `lib/path-actions.ts` (9 exports)

| Function | Line | Auth & Role Enforcement | Touched Tables |
|---|---:|---|---|
| `createPath` | 25 | `admin() -> requireProfile(['admin'])` | `paths` |
| `updatePath` | 42 | `admin() -> requireProfile(['admin'])` | `paths` |
| `setPathStatus` | 67 | `admin() -> requireProfile(['admin'])` | `path_courses`, `paths` |
| `deletePath` | 80 | `admin() -> requireProfile(['admin'])` | `paths` |
| `addPathCourse` | 87 | `admin() -> requireProfile(['admin'])` | `path_courses` |
| `removePathCourse` | 97 | `admin() -> requireProfile(['admin'])` | `path_courses` |
| `movePathCourse` | 104 | `admin() -> requireProfile(['admin'])` | `path_courses` |
| `joinPath` | 121 | `getSession()` | `path_enrollments` |
| `leavePath` | 134 | `requireProfile()` | `path_enrollments` |
