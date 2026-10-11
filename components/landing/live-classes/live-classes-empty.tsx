import React from "react"
import { CalendarX, RefreshCw } from "lucide-react"
import { Button } from "@/components/foundation/button"

export interface LiveClassesEmptyProps {
  isError?: boolean
  onReset?: () => void
}

/**
 * Empty or error fallback state for Live Classes
 */
export function LiveClassesEmpty({ isError = false, onReset }: LiveClassesEmptyProps) {
  return (
    <div className="p-8 sm:p-12 rounded-[16px] bg-[#F7F7F5] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] text-center space-y-4 max-w-md mx-auto my-6">
      <div className="w-12 h-12 rounded-full bg-white dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626] flex items-center justify-center mx-auto text-[#8A8A8A]">
        <CalendarX className="w-6 h-6 stroke-[1.5]" />
      </div>

      <div className="space-y-1">
        <h4 className="font-sans font-semibold text-[16px] text-[#151515] dark:text-[#EDEDED]">
          {isError ? "Unable to Load Live Schedule" : "No Sessions Found"}
        </h4>
        <p className="text-[13.5px] text-[#666666] dark:text-[#94A3B8] font-sans">
          {isError
            ? "A temporary network issue prevented fetching upcoming cohort sessions."
            : "No live studio classes currently match the selected topic or time filter."}
        </p>
      </div>

      {onReset && (
        <Button variant="secondary" size="sm" onClick={onReset} className="mx-auto" leftIcon={<RefreshCw className="w-3.5 h-3.5" />}>
          {isError ? "Retry Connection" : "Reset Filter"}
        </Button>
      )}
    </div>
  )
}
