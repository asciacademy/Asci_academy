// ASCI Growth OS — Referral Attribution Engine

export const DEFAULT_ATTRIBUTION_WINDOW_DAYS = 30;

export interface AttributionRecord {
  referralCode: string;
  ambassadorId: string;
  timestamp: number;
}

export const REFERRAL_STORAGE_KEY = 'asci_growth_ref';

/**
 * Saves referral code to localStorage and cookie with timestamp
 */
export function persistReferralAttribution(referralCode: string, ambassadorId?: string) {
  if (typeof window === 'undefined') return;
  try {
    const payload: AttributionRecord = {
      referralCode,
      ambassadorId: ambassadorId || '',
      timestamp: Date.now(),
    };
    localStorage.setItem(REFERRAL_STORAGE_KEY, JSON.stringify(payload));
    
    // Also set document cookie for 30 days
    const maxAge = DEFAULT_ATTRIBUTION_WINDOW_DAYS * 24 * 60 * 60;
    document.cookie = `asci_ref=${encodeURIComponent(referralCode)}; path=/; max-age=${maxAge}; SameSite=Lax`;
  } catch (err) {
    console.warn('Failed to store attribution:', err);
  }
}

/**
 * Retrieves valid attributed referral if within the configured window
 */
export function getActiveReferralAttribution(windowDays = DEFAULT_ATTRIBUTION_WINDOW_DAYS): AttributionRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(REFERRAL_STORAGE_KEY);
    if (!raw) return null;

    const data: AttributionRecord = JSON.parse(raw);
    const ageMs = Date.now() - data.timestamp;
    const maxAgeMs = windowDays * 24 * 60 * 60 * 1000;

    if (ageMs > maxAgeMs) {
      // Attribution expired
      localStorage.removeItem(REFERRAL_STORAGE_KEY);
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

/**
  * Clears any active attribution record from localStorage and cookies
  */
export function clearAttribution() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(REFERRAL_STORAGE_KEY);
    document.cookie = 'asci_ref=; path=/; max-age=0';
  } catch (err) {
    console.warn('Failed to clear attribution:', err);
  }
}
