import { reportServerError } from '@/lib/monitoring'

export async function register(): Promise<void> {
  // Instrumentation hook reserved for future OpenTelemetry or Sentry SDK initialization.
}

export async function onRequestError(
  error: unknown,
  request: { path: string; method: string; headers?: Record<string, string | string[] | undefined> },
  context: { routerKind?: string; routePath?: string; routeType?: string }
): Promise<void> {
  await reportServerError(error, {
    path: request.path,
    method: request.method,
    routerKind: context.routerKind,
    routePath: context.routePath,
    routeType: context.routeType,
  })
}
