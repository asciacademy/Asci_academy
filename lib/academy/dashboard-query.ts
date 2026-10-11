export const DASHBOARD_PAGE_SIZE = 500

interface DashboardPageResult<T> {
  data: T[] | null
  error: { message?: string } | null
  count?: number | null
}

/** Stable ID cursor pages prevent the recent-activity limit becoming a completion limit. */
export async function fetchDashboardRows<T extends { id: string }>(
  fetchPage: (afterId: string | null) => PromiseLike<DashboardPageResult<T>>,
  source: string,
): Promise<T[]> {
  const rows: T[] = []
  let cursor: string | null = null
  let expectedCount: number | null = null
  for (;;) {
    const result = await fetchPage(cursor)
    if (result.error) throw new Error(`Dashboard ${source} unavailable`, { cause: result.error })
    if (expectedCount === null && typeof result.count === "number") expectedCount = result.count
    const page = result.data ?? []
    rows.push(...page)
    if (expectedCount !== null ? rows.length >= expectedCount : page.length < DASHBOARD_PAGE_SIZE) return rows
    const nextCursor = page.at(-1)?.id
    if (!nextCursor || nextCursor === cursor) throw new Error(`Dashboard ${source} incomplete`)
    cursor = nextCursor
  }
}
