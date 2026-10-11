/**
 * Client-safe pure date formatting utility (zero server-only dependencies).
 */
export function formatConciseDate(dateString?: string | null): string {
  if (!dateString) return "Rolling deadline"
  try {
    const d = new Date(dateString)
    if (isNaN(d.getTime())) return dateString
    const month = d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" })
    const day = d.getUTCDate()
    const year = d.getUTCFullYear()
    const currentYear = new Date().getUTCFullYear()

    if (year === currentYear) {
      return `${month} ${day}`
    }
    return `${month} ${day}, ${year}`
  } catch {
    return dateString
  }
}
