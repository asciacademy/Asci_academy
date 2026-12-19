import { createLogger } from '@/lib/logging'

const log = createLogger('monitoring')
const REDACT_KEY = /secret|token|password|key|authorization|cookie|utr|signature|email/i
const ALERT_TIMEOUT_MS = 5000

export type AlertSeverity = 'info' | 'warning' | 'critical'

export interface MonitoringEvent {
  category: 'server_error' | 'payment_alert' | 'health_check'
  severity: AlertSeverity
  code: string
  message: string
  context?: Record<string, unknown>
}

export function sanitizeAlertContext(context?: Record<string, unknown>): Record<string, unknown> {
  if (!context) return {}
  const clean: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(context)) {
    if (REDACT_KEY.test(key)) {
      clean[key] = '[REDACTED]'
      continue
    }
    if (value instanceof Error) {
      clean[key] = value.message
      continue
    }
    if (typeof value === 'string' && value.length > 500) {
      clean[key] = `${value.slice(0, 500)}…`
      continue
    }
    clean[key] = value
  }
  return clean
}

function getAlertWebhookUrl(): string | null {
  const raw = process.env.ALERT_WEBHOOK_URL?.trim()
  if (!raw) return null
  try {
    const parsed = new URL(raw)
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null
    return parsed.toString()
  } catch {
    return null
  }
}

async function dispatchWebhookAlert(event: MonitoringEvent, safeContext: Record<string, unknown>): Promise<void> {
  const webhookUrl = getAlertWebhookUrl()
  if (!webhookUrl) return

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ALERT_TIMEOUT_MS)

  try {
    const payload = {
      service: 'asci-academy',
      environment: process.env.VERCEL_ENV || process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
      category: event.category,
      severity: event.severity,
      code: event.code,
      message: event.message,
      text: `[${event.severity.toUpperCase()}] [${event.category}] ${event.code}: ${event.message}`,
      context: safeContext,
    }

    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
  } catch (err) {
    log.warn('Alert webhook delivery failed', {
      code: event.code,
      error: err instanceof Error ? err.message : 'unknown_error',
    })
  } finally {
    clearTimeout(timer)
  }
}

export async function reportMonitoringEvent(event: MonitoringEvent): Promise<void> {
  const safeContext = sanitizeAlertContext(event.context)
  const level = event.severity === 'critical' ? 'error' : event.severity === 'warning' ? 'warn' : 'info'

  log[level](`${event.code}: ${event.message}`, {
    category: event.category,
    severity: event.severity,
    ...safeContext,
  })

  await dispatchWebhookAlert(event, safeContext)
}

export async function reportServerError(
  error: unknown,
  context?: Record<string, unknown>
): Promise<void> {
  const message = error instanceof Error ? error.message : String(error)
  await reportMonitoringEvent({
    category: 'server_error',
    severity: 'critical',
    code: 'UNHANDLED_SERVER_ERROR',
    message,
    context: {
      ...context,
      errorName: error instanceof Error ? error.name : typeof error,
    },
  })
}

export async function reportPaymentAlert(
  code: string,
  message: string,
  context?: Record<string, unknown>,
  severity: AlertSeverity = 'critical'
): Promise<void> {
  await reportMonitoringEvent({
    category: 'payment_alert',
    severity,
    code,
    message,
    context,
  })
}
