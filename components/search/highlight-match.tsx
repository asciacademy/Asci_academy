import React from "react"

export interface HighlightMatchProps {
  text: string
  query: string
  className?: string
  highlightClassName?: string
}

/**
 * Highlights matched terms in a text string without broken markup.
 */
export function HighlightMatch({
  text,
  query,
  className = "",
  highlightClassName = "bg-primary/25 text-primary font-bold rounded-xs px-0.5",
}: HighlightMatchProps) {
  if (!text) return null
  const cleanQ = query.trim()
  if (!cleanQ) return <span className={className}>{text}</span>

  // Escape special regex characters
  const escaped = cleanQ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const parts = text.split(new RegExp(`(${escaped})`, "gi"))

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === cleanQ.toLowerCase()
        return isMatch ? (
          <mark key={index} className={highlightClassName}>
            {part}
          </mark>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        )
      })}
    </span>
  )
}
