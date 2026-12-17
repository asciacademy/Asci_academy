import 'server-only';
import { NextResponse } from 'next/server';

export interface RateLimitConfig {
  /** Logical endpoint bucket name, e.g. 'axel-chat' */
  bucket: string;
  /** Maximum requests allowed within the window */
  maxRequests: number;
  /** Window duration in milliseconds */
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
}

interface BucketEntry {
  timestamps: number[];
}

const stores = new Map<string, Map<string, BucketEntry>>();

function getStore(bucket: string): Map<string, BucketEntry> {
  let store = stores.get(bucket);
  if (!store) {
    store = new Map<string, BucketEntry>();
    stores.set(bucket, store);
  }
  return store;
}

/** Extracts best-effort client IP from standard proxy headers. */
export function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  const cfIp = req.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;
  return 'unknown';
}

/** Builds a deterministic rate-limit key preferring user ID, falling back to client IP. */
export function buildRateLimitKey(req: Request, userId?: string | null): string {
  const ip = getClientIp(req);
  return userId ? `user:${userId}` : `ip:${ip}`;
}

/**
 * Sliding-window in-memory rate limiter for Next.js Route Handlers and Server Actions.
 * Periodically prunes stale entries so memory stays bounded.
 */
export function checkRateLimit(config: RateLimitConfig, key: string, now: number = Date.now()): RateLimitResult {
  const store = getStore(config.bucket);
  const cutoff = now - config.windowMs;

  // Lightweight periodic cleanup when store grows
  if (store.size > 5000) {
    for (const [k, v] of store.entries()) {
      const fresh = v.timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) store.delete(k);
      else v.timestamps = fresh;
    }
  }

  const entry = store.get(key) ?? { timestamps: [] };
  const recent = entry.timestamps.filter((t) => t > cutoff);

  if (recent.length >= config.maxRequests) {
    const oldest = recent[0] ?? now;
    const resetAt = oldest + config.windowMs;
    const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - now) / 1000));
    entry.timestamps = recent;
    store.set(key, entry);
    return {
      allowed: false,
      limit: config.maxRequests,
      remaining: 0,
      resetAt,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  entry.timestamps = recent;
  store.set(key, entry);

  const resetAt = (recent[0] ?? now) + config.windowMs;
  return {
    allowed: true,
    limit: config.maxRequests,
    remaining: Math.max(0, config.maxRequests - recent.length),
    resetAt,
    retryAfterSeconds: 0,
  };
}

/** Resets rate limit buckets (intended exclusively for unit tests). */
export function _resetRateLimitsForTests(): void {
  stores.clear();
}

/** Standard 429 response with Retry-After and rate-limit diagnostic headers. */
export function rateLimitExceededResponse(result: RateLimitResult, message = 'Too many requests. Please try again shortly.'): NextResponse {
  return NextResponse.json(
    {
      error: message,
      retryAfterSeconds: result.retryAfterSeconds,
    },
    {
      status: 429,
      headers: {
        'Retry-After': String(result.retryAfterSeconds),
        'X-RateLimit-Limit': String(result.limit),
        'X-RateLimit-Remaining': String(result.remaining),
        'X-RateLimit-Reset': String(Math.ceil(result.resetAt / 1000)),
      },
    }
  );
}
