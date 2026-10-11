"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

const AIAssistantWidget = dynamic(
  () => import("@/components/ai-assistant-widget").then((mod) => mod.AIAssistantWidget),
  { ssr: false }
)

export function ScrollRobotWrapper() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null
  return <AIAssistantWidget />
}

