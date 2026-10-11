-- ASCI Academy: ASCI Growth OS Schema Migration
-- Complete CRM Foundation, Campus Network, Campaigns, Masterclasses, Payments, Commissions, Rewards & Ledgers

CREATE TABLE IF NOT EXISTS public.growth_colleges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    short_name TEXT NOT NULL,
    location TEXT,
    state TEXT DEFAULT 'Andhra Pradesh',
    city TEXT,
    website TEXT,
    college_type TEXT DEFAULT 'Engineering',
    student_population INTEGER DEFAULT 4500,
    status TEXT DEFAULT 'active' CHECK (status IN ('prospect', 'contacted', 'partner', 'active', 'inactive')),
    assigned_crm_manager TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_ambassadors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    college_id UUID REFERENCES public.growth_colleges(id) ON DELETE CASCADE,
    branch TEXT,
    year INTEGER DEFAULT 3,
    role TEXT NOT NULL DEFAULT 'campus_leader' CHECK (role IN ('campus_leader', 'student_rep')),
    ambassador_id TEXT UNIQUE NOT NULL,
    referral_code TEXT UNIQUE NOT NULL,
    referral_url TEXT,
    joined_date DATE DEFAULT CURRENT_DATE,
    status TEXT DEFAULT 'active' CHECK (status IN ('application', 'pending_review', 'approved', 'active', 'inactive', 'suspended')),
    commission_tier TEXT DEFAULT 'tier_1' CHECK (commission_tier IN ('tier_1', 'tier_2', 'tier_3', 'tier_4')),
    payment_details JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_ambassador_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    college_name TEXT NOT NULL,
    college_id UUID REFERENCES public.growth_colleges(id) ON DELETE SET NULL,
    branch TEXT,
    year INTEGER DEFAULT 2,
    why_join TEXT,
    linkedin_url TEXT,
    instagram_handle TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    course_id UUID,
    masterclass_id UUID,
    start_date DATE,
    end_date DATE,
    budget INTEGER DEFAULT 0,
    target_students INTEGER DEFAULT 500,
    target_colleges JSONB DEFAULT '[]'::jsonb,
    status TEXT DEFAULT 'active' CHECK (status IN ('draft', 'scheduled', 'active', 'paused', 'completed')),
    impressions INTEGER DEFAULT 0,
    clicks INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_campaign_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID REFERENCES public.growth_campaigns(id) ON DELETE CASCADE,
    asset_type TEXT NOT NULL CHECK (asset_type IN ('poster', 'story', 'reel', 'whatsapp', 'email', 'brochure', 'qr_code', 'pdf', 'caption')),
    title TEXT NOT NULL,
    description TEXT,
    file_url TEXT,
    copy_text TEXT,
    dimensions TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_masterclasses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    instructor TEXT NOT NULL,
    scheduled_at TIMESTAMPTZ NOT NULL,
    duration_minutes INTEGER DEFAULT 90,
    meeting_link TEXT,
    max_seats INTEGER DEFAULT 500,
    campaign_id UUID REFERENCES public.growth_campaigns(id) ON DELETE SET NULL,
    course_id UUID,
    status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'live', 'completed', 'cancelled')),
    early_bird_price_inr INTEGER DEFAULT 499,
    regular_price_inr INTEGER DEFAULT 999,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    college_id UUID REFERENCES public.growth_colleges(id) ON DELETE SET NULL,
    branch TEXT,
    year INTEGER DEFAULT 3,
    source TEXT DEFAULT 'campus_drive' CHECK (source IN ('instagram', 'campus_drive', 'whatsapp', 'website', 'referral', 'event', 'linkedin')),
    campaign_id UUID REFERENCES public.growth_campaigns(id) ON DELETE SET NULL,
    ambassador_id UUID REFERENCES public.growth_ambassadors(id) ON DELETE SET NULL,
    referral_code TEXT,
    course_interest TEXT,
    lead_status TEXT DEFAULT 'new' CHECK (lead_status IN ('new', 'contacted', 'interested', 'masterclass_registered', 'masterclass_attended', 'course_interested', 'checkout_started', 'paid', 'enrolled', 'not_interested', 'lost')),
    lead_score INTEGER DEFAULT 50,
    tags TEXT[] DEFAULT '{}'::text[],
    last_activity_at TIMESTAMPTZ DEFAULT now(),
    next_follow_up_at TIMESTAMPTZ,
    assigned_owner TEXT DEFAULT 'CRM Team',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_lead_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID REFERENCES public.growth_leads(id) ON DELETE CASCADE,
    activity_type TEXT NOT NULL,
    title TEXT NOT NULL,
    details JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_lead_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID REFERENCES public.growth_leads(id) ON DELETE CASCADE,
    author_name TEXT NOT NULL,
    author_id UUID,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_masterclass_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    masterclass_id UUID REFERENCES public.growth_masterclasses(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES public.growth_leads(id) ON DELETE SET NULL,
    student_name TEXT NOT NULL,
    student_email TEXT NOT NULL,
    student_phone TEXT NOT NULL,
    college_id UUID REFERENCES public.growth_colleges(id) ON DELETE SET NULL,
    ambassador_id UUID REFERENCES public.growth_ambassadors(id) ON DELETE SET NULL,
    attended BOOLEAN DEFAULT false,
    attended_duration_minutes INTEGER DEFAULT 0,
    clicked_offer BOOLEAN DEFAULT false,
    purchased BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_coupons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    discount_type TEXT DEFAULT 'flat' CHECK (discount_type IN ('flat', 'percentage')),
    discount_value INTEGER NOT NULL,
    max_uses INTEGER DEFAULT 100,
    uses_count INTEGER DEFAULT 0,
    per_user_limit INTEGER DEFAULT 1,
    campaign_id UUID REFERENCES public.growth_campaigns(id) ON DELETE SET NULL,
    ambassador_id UUID REFERENCES public.growth_ambassadors(id) ON DELETE SET NULL,
    start_date DATE DEFAULT CURRENT_DATE,
    expiry_date DATE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id TEXT UNIQUE NOT NULL,
    student_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    lead_id UUID REFERENCES public.growth_leads(id) ON DELETE SET NULL,
    student_name TEXT NOT NULL,
    student_email TEXT NOT NULL,
    student_phone TEXT NOT NULL,
    course_title TEXT NOT NULL,
    amount_inr INTEGER NOT NULL,
    original_price_inr INTEGER NOT NULL,
    discount_inr INTEGER DEFAULT 0,
    coupon_code TEXT,
    ambassador_id UUID REFERENCES public.growth_ambassadors(id) ON DELETE SET NULL,
    college_id UUID REFERENCES public.growth_colleges(id) ON DELETE SET NULL,
    campaign_id UUID REFERENCES public.growth_campaigns(id) ON DELETE SET NULL,
    is_early_bird BOOLEAN DEFAULT true,
    payment_gateway TEXT DEFAULT 'razorpay' CHECK (payment_gateway IN ('razorpay', 'upi', 'stripe')),
    payment_status TEXT DEFAULT 'paid' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded', 'partially_refunded')),
    refund_amount_inr INTEGER DEFAULT 0,
    utr_number TEXT,
    paid_at TIMESTAMPTZ DEFAULT now(),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_commission_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tier_key TEXT NOT NULL UNIQUE,
    tier_name TEXT NOT NULL,
    min_sales INTEGER NOT NULL,
    max_sales INTEGER,
    commission_per_sale_inr INTEGER NOT NULL,
    bonus_percentage NUMERIC DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_commission_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ambassador_id UUID REFERENCES public.growth_ambassadors(id) ON DELETE CASCADE,
    order_id UUID REFERENCES public.growth_orders(id) ON DELETE SET NULL,
    amount_inr INTEGER NOT NULL,
    tier_applied TEXT NOT NULL,
    status TEXT DEFAULT 'approved' CHECK (status IN ('pending', 'approved', 'processing', 'paid', 'rejected')),
    flagged_fraud BOOLEAN DEFAULT false,
    fraud_reason TEXT,
    paid_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_rewards_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ambassador_id UUID REFERENCES public.growth_ambassadors(id) ON DELETE CASCADE,
    reward_type TEXT NOT NULL CHECK (reward_type IN ('cash', 'course_credit', 'free_course', 'certificate', 'badge', 'workshop', 'merchandise')),
    title TEXT NOT NULL,
    value_inr INTEGER DEFAULT 0,
    points INTEGER DEFAULT 0,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'processing', 'paid', 'delivered', 'rejected')),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    lead_id UUID REFERENCES public.growth_leads(id) ON DELETE CASCADE,
    college_id UUID REFERENCES public.growth_colleges(id) ON DELETE SET NULL,
    ambassador_id UUID REFERENCES public.growth_ambassadors(id) ON DELETE SET NULL,
    task_type TEXT NOT NULL CHECK (task_type IN ('call', 'whatsapp', 'email', 'follow_up', 'campus_visit', 'meeting', 'payment_followup', 'ambassador_followup')),
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    status TEXT DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'completed', 'overdue', 'cancelled')),
    due_date DATE NOT NULL,
    assigned_to TEXT DEFAULT 'CRM Team',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    completed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.growth_communication_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    channel TEXT NOT NULL CHECK (channel IN ('whatsapp', 'email', 'sms')),
    category TEXT NOT NULL CHECK (category IN ('registration', 'reminder', 'offer', 'payment', 'enrollment')),
    name TEXT NOT NULL,
    subject TEXT,
    body TEXT NOT NULL,
    variables TEXT[] DEFAULT '{}'::text[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_name TEXT NOT NULL,
    actor_role TEXT DEFAULT 'admin',
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT,
    details JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.growth_referral_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    referral_code TEXT NOT NULL,
    ambassador_id UUID REFERENCES public.growth_ambassadors(id) ON DELETE SET NULL,
    lead_id UUID REFERENCES public.growth_leads(id) ON DELETE SET NULL,
    event_type TEXT NOT NULL CHECK (event_type IN ('click', 'lead_signup', 'registration', 'checkout_started', 'payment_completed')),
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes for lightning fast lookups
CREATE INDEX IF NOT EXISTS idx_leads_college ON public.growth_leads(college_id);
CREATE INDEX IF NOT EXISTS idx_leads_ambassador ON public.growth_leads(ambassador_id);
CREATE INDEX IF NOT EXISTS idx_leads_campaign ON public.growth_leads(campaign_id);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.growth_leads(lead_status);
CREATE INDEX IF NOT EXISTS idx_ambassadors_college ON public.growth_ambassadors(college_id);
CREATE INDEX IF NOT EXISTS idx_ambassadors_refcode ON public.growth_ambassadors(referral_code);
CREATE INDEX IF NOT EXISTS idx_orders_ambassador ON public.growth_orders(ambassador_id);
CREATE INDEX IF NOT EXISTS idx_orders_college ON public.growth_orders(college_id);
CREATE INDEX IF NOT EXISTS idx_tasks_due ON public.growth_tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON public.growth_tasks(status);
