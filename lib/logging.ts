export type LogLevel = "info" | "warn" | "error"

interface LogMeta {
  [key: string]: unknown
}

const REDACT_KEY_PATTERN = /secret|token|password|key|authorization|cookie|utr/i

function redactMeta(meta?: LogMeta): LogMeta | undefined {
  if (!meta) return undefined
  const out: LogMeta = {}
  for (const [k, v] of Object.entries(meta)) {
    out[k] = REDACT_KEY_PATTERN.test(k) ? "[REDACTED]" : v
  }
  return out
}

function writeLog(level: LogLevel, scope: string, message: string, meta?: LogMeta): void {
  const entry = {
    ts: new Date().toISOString(),
    level,
    scope,
    message,
    ...(meta ? { meta: redactMeta(meta) } : {}),
  }

  if (level === "error") {
    console.error(JSON.stringify(entry))
  } else if (level === "warn") {
    console.warn(JSON.stringify(entry))
  } else {
    console.info(JSON.stringify(entry))
  }
}

export function createLogger(scope: string) {
  return {
    info: (message: string, meta?: LogMeta) => writeLog("info", scope, message, meta),
    warn: (message: string, meta?: LogMeta) => writeLog("warn", scope, message, meta),
    error: (message: string, meta?: LogMeta) => writeLog("error", scope, message, meta),
  }
}
