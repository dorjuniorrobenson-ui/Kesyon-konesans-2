"use client"

import { cn } from "@/lib/utils"

interface ProgressBarProps {
  correct: number
  total: number
}

export function ProgressBar({ correct, total }: ProgressBarProps) {
  if (total === 0) return null

  const percentage = Math.round((correct / total) * 100)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="text-muted-foreground">
          {correct} / {total} bon repons
        </span>
        <span
          className={cn(
            "font-bold font-mono",
            percentage >= 70
              ? "text-bio"
              : percentage >= 40
                ? "text-secondary"
                : "text-[hsl(var(--error))]"
          )}
        >
          {percentage}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            percentage >= 70
              ? "bg-bio"
              : percentage >= 40
                ? "bg-secondary"
                : "bg-[hsl(var(--error))]"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
