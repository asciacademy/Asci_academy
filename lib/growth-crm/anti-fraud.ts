// ASCI Growth OS — Anti-Fraud Detection Engine

export interface FraudCheckParams {
  studentPhone: string;
  studentEmail: string;
  ambassadorPhone?: string;
  ambassadorEmail?: string;
  existingOrdersByPhoneCount?: number;
  existingOrdersByEmailCount?: number;
  couponUsesCount?: number;
  couponMaxUses?: number;
}

export interface FraudCheckResult {
  isFlagged: boolean;
  reasons: string[];
  recommendation: 'approve' | 'flag_for_review' | 'reject';
}

export function evaluateReferralFraud(params: FraudCheckParams): FraudCheckResult {
  const reasons: string[] = [];

  // 1. Self-referral detection (Student email/phone matches Ambassador)
  if (
    params.ambassadorEmail &&
    params.studentEmail &&
    params.studentEmail.toLowerCase().trim() === params.ambassadorEmail.toLowerCase().trim()
  ) {
    reasons.push('Self-referral detected: student email matches ambassador email');
  }

  const cleanStudentPhone = params.studentPhone ? params.studentPhone.replace(/\D/g, '') : '';
  const cleanAmbassadorPhone = params.ambassadorPhone ? params.ambassadorPhone.replace(/\D/g, '') : '';

  if (cleanAmbassadorPhone && cleanStudentPhone && cleanStudentPhone === cleanAmbassadorPhone) {
    reasons.push('Self-referral detected: student phone matches ambassador phone');
  }

  // 2. Duplicate order check with same phone/email
  if ((params.existingOrdersByPhoneCount || 0) > 1) {
    reasons.push(`Duplicate phone pattern: phone number already associated with ${params.existingOrdersByPhoneCount} orders`);
  }

  if ((params.existingOrdersByEmailCount || 0) > 1) {
    reasons.push(`Duplicate email pattern: email address already used for multiple purchases`);
  }

  // 3. Coupon exhaustion check
  if (
    params.couponMaxUses &&
    (params.couponUsesCount || 0) >= params.couponMaxUses
  ) {
    reasons.push('Coupon exhaustion: promo code has reached its maximum quota');
  }

  const isFlagged = reasons.length > 0;

  return {
    isFlagged,
    reasons,
    recommendation: isFlagged ? 'flag_for_review' : 'approve',
  };
}
