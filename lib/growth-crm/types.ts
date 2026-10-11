// ASCI Growth OS — Comprehensive Types Specification

export type CollegeStatus = 'prospect' | 'contacted' | 'partner' | 'active' | 'inactive';
export type AmbassadorRole = 'campus_leader' | 'student_rep';
export type AmbassadorStatus = 'application' | 'pending_review' | 'approved' | 'active' | 'inactive' | 'suspended';
export type CommissionTierKey = 'tier_1' | 'tier_2' | 'tier_3' | 'tier_4';
export type CampaignStatus = 'draft' | 'scheduled' | 'active' | 'paused' | 'completed';
export type AssetType = 'poster' | 'story' | 'reel' | 'whatsapp' | 'email' | 'brochure' | 'qr_code' | 'pdf' | 'caption';
export type MasterclassStatus = 'scheduled' | 'live' | 'completed' | 'cancelled';

export type LeadSource = 'instagram' | 'campus_drive' | 'whatsapp' | 'website' | 'referral' | 'event' | 'linkedin';

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'interested'
  | 'masterclass_registered'
  | 'masterclass_attended'
  | 'course_interested'
  | 'checkout_started'
  | 'paid'
  | 'enrolled'
  | 'not_interested'
  | 'lost';

export type PaymentGateway = 'razorpay' | 'upi' | 'stripe';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'partially_refunded';

export type RewardType = 'cash' | 'course_credit' | 'free_course' | 'certificate' | 'badge' | 'workshop' | 'merchandise';
export type RewardStatus = 'pending' | 'approved' | 'processing' | 'paid' | 'delivered' | 'rejected';

export type TaskType = 'call' | 'whatsapp' | 'email' | 'follow_up' | 'campus_visit' | 'meeting' | 'payment_followup' | 'ambassador_followup';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in_progress' | 'completed' | 'overdue' | 'cancelled';

export type CommunicationChannel = 'whatsapp' | 'email' | 'sms';
export type CommunicationCategory = 'registration' | 'reminder' | 'offer' | 'payment' | 'enrollment';

export interface GrowthCollege {
  id: string;
  name: string;
  short_name: string;
  location: string;
  state: string;
  city: string;
  website?: string;
  college_type: string;
  student_population: number;
  status: CollegeStatus;
  assigned_crm_manager?: string;
  created_at: string;
  updated_at: string;
  // Computed / Aggregated metrics
  total_leads?: number;
  total_registrations?: number;
  total_paid?: number;
  revenue_inr?: number;
  active_ambassadors_count?: number;
  conversion_rate?: number;
}

export interface GrowthAmbassador {
  id: string;
  user_id?: string;
  name: string;
  email: string;
  phone: string;
  college_id: string;
  college?: GrowthCollege;
  branch: string;
  year: number;
  role: AmbassadorRole;
  ambassador_id: string;
  referral_code: string;
  referral_url: string;
  joined_date: string;
  status: AmbassadorStatus;
  commission_tier: CommissionTierKey;
  payment_details: {
    upi_id?: string;
    bank_account?: string;
    account_holder?: string;
  };
  created_at: string;
  updated_at: string;
  // Aggregated performance
  leads_count?: number;
  registrations_count?: number;
  paid_students_count?: number;
  conversion_rate?: number;
  total_revenue_inr?: number;
  commission_earned_inr?: number;
  commission_pending_inr?: number;
  commission_paid_inr?: number;
  campus_rank?: number;
}

export interface GrowthAmbassadorApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  college_name: string;
  college_id?: string;
  branch: string;
  year: number;
  why_join: string;
  linkedin_url?: string;
  instagram_handle?: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface GrowthCampaign {
  id: string;
  name: string;
  slug: string;
  course_id?: string;
  masterclass_id?: string;
  start_date: string;
  end_date: string;
  budget: number;
  target_students: number;
  target_colleges: string[];
  status: CampaignStatus;
  impressions: number;
  clicks: number;
  created_at: string;
  updated_at: string;
  // Aggregated
  leads_count?: number;
  registrations_count?: number;
  paid_count?: number;
  revenue_inr?: number;
  cac_inr?: number;
  roi_percent?: number;
  assets?: GrowthCampaignAsset[];
}

export interface GrowthCampaignAsset {
  id: string;
  campaign_id: string;
  asset_type: AssetType;
  title: string;
  description?: string;
  file_url?: string;
  copy_text?: string;
  dimensions?: string;
  created_at: string;
}

export interface GrowthMasterclass {
  id: string;
  title: string;
  slug: string;
  instructor: string;
  scheduled_at: string;
  duration_minutes: number;
  meeting_link?: string;
  max_seats: number;
  campaign_id?: string;
  course_id?: string;
  status: MasterclassStatus;
  early_bird_price_inr: number;
  regular_price_inr: number;
  created_at: string;
  // Aggregated
  registered_count?: number;
  attended_count?: number;
  attendance_rate?: number;
  clicked_offer_count?: number;
  purchased_count?: number;
  conversion_rate?: number;
  revenue_per_attendee?: number;
}

export interface GrowthLeadActivity {
  id: string;
  lead_id: string;
  activity_type: string;
  title: string;
  details: Record<string, any>;
  created_at: string;
}

export interface GrowthLeadNote {
  id: string;
  lead_id: string;
  author_name: string;
  author_id?: string;
  content: string;
  created_at: string;
}

export interface GrowthLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  college_id?: string;
  college?: GrowthCollege;
  branch: string;
  year: number;
  source: LeadSource;
  campaign_id?: string;
  campaign?: GrowthCampaign;
  ambassador_id?: string;
  ambassador?: GrowthAmbassador;
  referral_code?: string;
  course_interest?: string;
  lead_status: LeadStatus;
  lead_score: number;
  tags: string[];
  last_activity_at: string;
  next_follow_up_at?: string;
  assigned_owner: string;
  created_at: string;
  updated_at: string;
  activities?: GrowthLeadActivity[];
  notes?: GrowthLeadNote[];
}

export interface GrowthCoupon {
  id: string;
  code: string;
  discount_type: 'flat' | 'percentage';
  discount_value: number;
  max_uses: number;
  uses_count: number;
  per_user_limit: number;
  campaign_id?: string;
  ambassador_id?: string;
  start_date: string;
  expiry_date?: string;
  is_active: boolean;
  created_at: string;
}

export interface GrowthOrder {
  id: string;
  order_id: string;
  student_id?: string;
  lead_id?: string;
  student_name: string;
  student_email: string;
  student_phone: string;
  course_title: string;
  amount_inr: number;
  original_price_inr: number;
  discount_inr: number;
  coupon_code?: string;
  ambassador_id?: string;
  ambassador?: GrowthAmbassador;
  college_id?: string;
  college?: GrowthCollege;
  campaign_id?: string;
  is_early_bird: boolean;
  payment_gateway: PaymentGateway;
  payment_status: PaymentStatus;
  refund_amount_inr: number;
  utr_number?: string;
  paid_at: string;
  created_at: string;
  updated_at: string;
}

export interface GrowthCommissionRule {
  id: string;
  tier_key: CommissionTierKey;
  tier_name: string;
  min_sales: number;
  max_sales: number | null;
  commission_per_sale_inr: number;
  bonus_percentage: number;
  is_active: boolean;
  created_at: string;
}

export interface GrowthCommissionLedger {
  id: string;
  ambassador_id: string;
  ambassador?: GrowthAmbassador;
  order_id?: string;
  order?: GrowthOrder;
  amount_inr: number;
  tier_applied: string;
  status: 'pending' | 'approved' | 'processing' | 'paid' | 'rejected';
  flagged_fraud: boolean;
  fraud_reason?: string;
  paid_at?: string;
  created_at: string;
}

export interface GrowthRewardLedger {
  id: string;
  ambassador_id: string;
  ambassador?: GrowthAmbassador;
  reward_type: RewardType;
  title: string;
  value_inr: number;
  points: number;
  status: RewardStatus;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface GrowthTask {
  id: string;
  title: string;
  lead_id?: string;
  lead?: GrowthLead;
  college_id?: string;
  college?: GrowthCollege;
  ambassador_id?: string;
  ambassador?: GrowthAmbassador;
  task_type: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  due_date: string;
  assigned_to: string;
  notes?: string;
  created_at: string;
  completed_at?: string;
}

export interface GrowthCommunicationTemplate {
  id: string;
  channel: CommunicationChannel;
  category: CommunicationCategory;
  name: string;
  subject?: string;
  body: string;
  variables: string[];
  is_active: boolean;
  created_at: string;
}

export interface GrowthFunnelStage {
  stage: string;
  count: number;
  conversion_from_previous: number;
  drop_off: number;
  previous_period_count: number;
}

export interface GrowthOverviewMetrics {
  totalLeads: number;
  newLeads: number;
  registeredStudents: number;
  paidStudents: number;
  grossRevenue: number;
  netRevenue: number;
  refundsAmount: number;
  ambassadorCommissions: number;
  marketingCosts: number;
  cacINR: number;
  estimatedProfit: number;
  conversionRate: number;
  activeAmbassadors: number;
  activeColleges: number;
  earlyBirdSold: number;
  earlyBirdTotal: number;
  funnel: GrowthFunnelStage[];
}

export interface CommissionTier {
  tier: CommissionTierKey;
  label: string;
  minSales: number;
  maxSales: number;
  ratePerSale: number;
}

export const COMMISSION_TIERS: CommissionTier[] = [
  { tier: 'tier_1', label: 'Tier 1 (1–10 Sales)', minSales: 1, maxSales: 10, ratePerSale: 100 },
  { tier: 'tier_2', label: 'Tier 2 (11–25 Sales)', minSales: 11, maxSales: 25, ratePerSale: 125 },
  { tier: 'tier_3', label: 'Tier 3 (26–50 Sales)', minSales: 26, maxSales: 50, ratePerSale: 150 },
  { tier: 'tier_4', label: 'Tier 4 (50+ Sales)', minSales: 51, maxSales: 999999, ratePerSale: 175 },
];
