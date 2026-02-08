"use client"

import { cn } from "@/lib/utils"
import { Check, X } from "lucide-react"

interface OptionButtonProps {
  option: string
  index: number
  disabled: boolean
  selected: string | null
  correctAnswer: string
  onClick: (option: string) => void
}

const optionLetters = ["A", "B", "C", "D"]

export function OptionButton({
  option,
  index,
  disabled,
  selected,
  correctAnswer,
  onClick,
}: OptionButtonProps) {
  const isSelected = selected === option
  const isCorrect = option === correctAnswer
  const showResult = selected !== null

  return (
    <button
      onClick={() => onClick(option)}
      disabled={disabled}
      className={cn(
        "group flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-base font-medium transition-all duration-200",
        !showResult && [
          "border-border bg-card text-foreground hover:border-muted-foreground/40 hover:bg-muted",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        ],
        showResult &&
          isCorrect && [
            "border-bio/50 bg-bio/10 text-foreground",
          ],
        showResult &&
          isSelected &&
          !isCorrect && [
            "border-error/50 bg-[hsl(var(--error))]/10 text-foreground",
          ],
        showResult && !isSelected && !isCorrect && "border-border/50 bg-card/50 text-muted-foreground",
        disabled && "cursor-default"
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors",
          !showResult && "bg-muted text-muted-foreground group-hover:bg-primary/15 group-hover:text-primary",
          showResult && isCorrect && "bg-bio/20 text-bio",
          showResult && isSelected && !isCorrect && "bg-[hsl(var(--error))]/20 text-[hsl(var(--error))]",
          showResult && !isSelected && !isCorrect && "bg-muted/50 text-muted-foreground/60"
        )}
      >
        {showResult && isCorrect ? (
          <Check className="h-4 w-4" />
        ) : showResult && isSelected && !isCorrect ? (
          <X className="h-4 w-4" />
        ) : (
          optionLetters[index]
        )}
      </span>
      <span className="flex-1">{option}</span>
    </button>
  )
}
