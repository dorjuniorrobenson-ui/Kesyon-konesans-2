"use client"

import { cn } from "@/lib/utils"

interface FeedbackDisplayProps {
  isCorrect: boolean | null
  correctAnswer: string
}

const correctMessages = [
  "Bravo! Ou konnen sa!",
  "Ekselan! Bon repons!",
  "Korekteman! Kontinye konsa!",
  "Pafetman! Ou fo anpil!",
]

const incorrectMessages = [
  "Move repons!",
  "Pa korrect. Eseye anko!",
  "Se pa sa. Men ou kapab!",
]

function getRandomMessage(messages: string[]) {
  return messages[Math.floor(Math.random() * messages.length)]
}

export function FeedbackDisplay({
  isCorrect,
  correctAnswer,
}: FeedbackDisplayProps) {
  if (isCorrect === null) return null

  return (
    <div
      className={cn(
        "flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold animate-scale-in",
        isCorrect
          ? "bg-bio/10 text-bio border border-bio/20"
          : "bg-[hsl(var(--error))]/10 text-[hsl(var(--error))] border border-[hsl(var(--error))]/20"
      )}
    >
      <span>
        {isCorrect
          ? getRandomMessage(correctMessages)
          : `${getRandomMessage(incorrectMessages)} Repons la se: ${correctAnswer}`}
      </span>
    </div>
  )
}
