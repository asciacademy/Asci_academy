import { afterEach, describe, expect, it, vi } from 'vitest'
import nextConfig from '@/next.config.mjs'
import { sanitizeAlertContext, reportPaymentAlert } from '@/lib/monitoring'
import { GET as healthGet } from '@/app/api/health/route'

describe('Phase 9 security headers', () => {
  it('declares baseline security headers on /:path* without dropping image cache headers', async () => {
    const headerRules = await nextConfig.headers?.()
    expect(headerRules).toBeDefined()

    const globalRule = headerRules?.find((rule) => rule.source === '/:path*')
    expect(globalRule).toBeDefined()

    const headerMap = new Map(globalRule!.headers.map((h) => [h.key, h.value]))
    expect(headerMap.get('X-Content-Type-Options')).toBe('nosniff')
    expect(headerMap.get('X-Frame-Options')).toBe('DENY')
    expect(headerMap.get('Referrer-Policy')).toBe('strict-origin-when-cross-origin')
    expect(headerMap.get('Permissions-Policy')).toContain('camera=()')
    expect(headerMap.get('Strict-Transport-Security')).toContain('max-age=31536000')
    expect(headerMap.get('Content-Security-Policy-Report-Only')).toContain("frame-ancestors 'none'")
    expect(headerMap.get('Content-Security-Policy-Report-Only')).toContain('https://checkout.razorpay.com')
    expect(headerMap.get('Content-Security-Policy-Report-Only')).toContain('https://cdn.jsdelivr.net')

    expect(headerRules?.some((rule) => rule.source === '/images/:path*')).toBe(true)
  })
})

describe('Phase 9 monitoring and alert redaction', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it('redacts sensitive keys and truncates oversized strings', () => {
    const clean = sanitizeAlertContext({
      orderId: 'order_123',
      razorpay_signature: 'sig_abc',
      utr_number: '123456789012',
      apiKey: 'secret_val',
      userEmail: 'test@example.com',
      longText: 'x'.repeat(700),
    })

    expect(clean.orderId).toBe('order_123')
    expect(clean.razorpay_signature).toBe('[REDACTED]')
    expect(clean.utr_number).toBe('[REDACTED]')
    expect(clean.apiKey).toBe('[REDACTED]')
    expect(clean.userEmail).toBe('[REDACTED]')
    expect((clean.longText as string).length).toBeLessThanOrEqual(501)
  })

  it('never throws when ALERT_WEBHOOK_URL is unset or fails', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.stubEnv('ALERT_WEBHOOK_URL', '')
    await expect(
      reportPaymentAlert('TEST_ALERT', 'unit test alert', { orderId: 'order_1' })
    ).resolves.toBeUndefined()
    expect(errSpy).toHaveBeenCalledOnce()

    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.stubEnv('ALERT_WEBHOOK_URL', 'https://alerts.example.test/hook')
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('network down'))

    await expect(
      reportPaymentAlert('TEST_ALERT_FAIL', 'webhook fails gracefully', { orderId: 'order_2' })
    ).resolves.toBeUndefined()
    expect(warnSpy).toHaveBeenCalledOnce()
  })
})

describe('Phase 9 /api/health endpoint', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('returns readiness status booleans without leaking secret values', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://placeholder.supabase.co')
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'placeholder-anon-key')
    vi.stubEnv('RAZORPAY_KEY_SECRET', 'super-secret-value-never-leak')
    vi.stubEnv('CRON_SECRET', 'cron-secret-never-leak')

    const res = await healthGet()
    expect(res.status).toBe(200)
    const raw = await res.text()
    expect(raw).not.toContain('super-secret-value-never-leak')
    expect(raw).not.toContain('cron-secret-never-leak')

    const body = JSON.parse(raw)
    expect(body.status).toBe('ok')
    expect(body.checks.database.status).toBe('unconfigured')
    expect(body.checks.config.supabaseConfigured).toBe(false)
    expect(body.checks.config.cronSecretConfigured).toBe(true)
  })
})
