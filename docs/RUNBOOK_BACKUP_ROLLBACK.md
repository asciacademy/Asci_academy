# ASCI Academy — Backup, Restore & Rollback Runbook

> **Scope:** Staging and production operations on **Vercel** + **Supabase Postgres**. Never run destructive commands against production without a verified backup snapshot and written approval.

---

## 1. Database Backups (Supabase)

### Managed Backups
- **Daily backups (all paid tiers):** Confirm enabled in Supabase Dashboard → *Database → Backups*. Retain ≥ 7 days minimum (30 days recommended once live revenue begins).
- **Point-in-Time Recovery (PITR):** Recommended for production once paid Course Passes/subscriptions launch so accidental writes or bad migrations can roll back to any second.

### Independent Logical Backup (`pg_dump`)
Run on a secure CI runner or operator machine before every migration (never commit `.sql` dumps to git):

```bash
export SUPABASE_DB_URL="postgresql://postgres:<password>@db.<project-ref>.supabase.co:5432/postgres"
pg_dump --format=custom --no-owner --no-acl --file="asci-backup-$(date +%Y%m%d-%H%M%S).dump" "$SUPABASE_DB_URL"
```

Store encrypted backups off-platform (e.g., S3/R2 private bucket with lifecycle retention) and verify archive readability:

```bash
pg_restore --list asci-backup-YYYYMMDD-HHMMSS.dump | head -n 30
```

### Restore Drill (Monthly on Staging / Scratch DB)
1. Provision a throwaway Supabase branch or local Postgres instance (`docker run -e POSTGRES_PASSWORD=postgres -p 5433:5432 postgres:15`).
2. Restore the latest backup:
   ```bash
   pg_restore --no-owner --no-acl --dbname="postgresql://postgres:postgres@localhost:5433/postgres" asci-backup-YYYYMMDD-HHMMSS.dump
   ```
3. Verify row counts on critical tables: `profiles`, `courses`, `enrollments`, `course_passes`, `payment_orders`, `payment_events`, `certificates`, `admin_audit_logs`.
4. Confirm RLS is still enabled (`SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public';`).
5. Record the drill timestamp and operator name in the drill log table below.

---

## 2. Migration Rollback Notes

Before applying any new file in `supabase/migrations/`:
1. Take a fresh `pg_dump` (above).
2. Test applying the migration on **staging** first (`supabase db push --linked` against the staging project only).
3. Review additive vs destructive statements:
   - `20261218000000_phase1_security_and_payments.sql` is **additive** (creates `payment_events`, `admin_audit_logs`, adds `payment_orders.verified_by_user_id`, and tightens RLS policies).
   - **Rollback steps if required:**
     1. Immediately roll back the Vercel deployment to the prior known-good build (Section 3) so application writes stop referencing new columns/tables.
     2. Do **not** drop `payment_events` or `admin_audit_logs` if real payment events were already processed — export them first (`pg_dump --table=payment_events --table=admin_audit_logs`).
     3. Only reverse RLS/schema changes using a reviewed compensating migration file committed to git, or restore from the pre-migration snapshot/PITR.

---

## 3. Vercel Deployment Rollback

1. Open **Vercel Dashboard → Project → Deployments**.
2. Locate the last verified healthy deployment (check `/api/health` returned `200` and smoke tests passed).
3. Click **`⋯` → Instant Rollback** (or run `vercel rollback <deployment-url>` if authorized locally).
4. Verify rollback immediately:
   - `GET /api/health` returns `200` with `"database": { "status": "ok" }`.
   - `GET /` returns `200`.
   - `GET /admin` redirects `307` → `/auth/login?next=%2Fadmin` when signed out.
   - `POST /api/webhooks/razorpay` with an invalid signature returns `400 bad signature`.
5. Trigger a webhook alert note / postmortem entry detailing start time, end time, impact, and root cause.

---

## 4. Monitoring & Payment Alerts

- **Health endpoint:** `GET /api/health` (checks env presence booleans and Supabase read latency; never leaks secret values).
- **Server error hook:** [instrumentation.ts](file:///p:/Asci%20academy/instrumentation.ts) invokes `reportServerError()` from [lib/monitoring.ts](file:///p:/Asci%20academy/lib/monitoring.ts).
- **Payment alerts:** Triggered on invalid signatures, non-INR currencies, amount mismatches, gateway verification failures, and unexpected exceptions in `/api/payments/verify` and `/api/webhooks/razorpay`.
- **Alert routing:** Set `ALERT_WEBHOOK_URL` in Vercel **Staging** and **Production** environment settings (Slack/Discord/PagerDuty-compatible JSON webhook). When unset, alerts still emit redacted structured JSON to server logs.
- **Recommended external monitor:** Configure an uptime probe on `https://<domain>/api/health` every 1–5 minutes alerting on non-`200` responses for 2 consecutive checks.

---

## 5. Rollback Drill Log

| Date | Environment | Operator | Action Tested | Result | Notes |
|---|---|---|---|---|---|
| *Pending* | Staging | — | `pg_dump` + restore to scratch DB | Pending manual run | Complete before public launch |
| *Pending* | Staging | — | Vercel Instant Rollback | Pending manual run | Complete after staging deploy |
