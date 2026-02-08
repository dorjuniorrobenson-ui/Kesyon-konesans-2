"use client"

import { cn } from "@/lib/utils"
import { BookOpen, Trophy, Zap } from "lucide-react"

interface QuizHeaderProps {
  score: number
  streak: number
  totalAnswered: number
}

export function QuizHeader({ score, streak, totalAnswered }: QuizHeaderProps) {
  return (
    <header className="flex flex-col items-center gap-6 pb-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <BookOpen className="h-5 w-5 text-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Kesyon Konesans
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 rounded-lg bg-card px-4 py-2 border border-border">
          <Trophy className="h-4 w-4 text-secondary" />
          <span className="text-sm font-medium text-muted-foreground">Pwen</span>
          <span className="text-lg font-bold font-mono text-foreground">
            {score}
          </span>
        </div>

        <div
          className={cn(
            "flex items-center gap-2 rounded-lg px-4 py-2 border border-border transition-colors",
            streak >= 3 ? "bg-primary/10 border-primary/30" : "bg-card"
          )}
        >
          <Zap
            className={cn(
              "h-4 w-4",
              streak >= 3 ? "text-primary" : "text-muted-foreground"
            )}
          />
          <span className="text-sm font-medium text-muted-foreground">Seri</span>
          <span
            className={cn(
              "text-lg font-bold font-mono",
              streak >= 3 ? "text-primary" : "text-foreground"
            )}
          >
            {streak}
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-card px-4 py-2 border border-border">
          <span className="text-sm font-medium text-muted-foreground">
            Kesyon
          </span>
          <span className="text-lg font-bold font-mono text-foreground">
            {totalAnswered}
          </span>
        </div>
      </div>
    </header>
  )
}
