"use client"

import { useState, useCallback, useEffect } from "react"
import { getRandomQuestion, shuffleOptions, type Question } from "@/lib/quiz-data"
import { playSound } from "@/lib/sounds"
import { CategoryTag } from "./category-tag"
import { OptionButton } from "./option-button"
import { FeedbackDisplay } from "./feedback-display"
import { QuizHeader } from "./quiz-header"
import { ProgressBar } from "./progress-bar"
import { RotateCcw } from "lucide-react"

interface QuizState {
  category: string
  question: Question
  options: string[]
}

function generateQuizState(): QuizState {
  const { category, question } = getRandomQuestion()
  return {
    category,
    question,
    options: shuffleOptions(question.o),
  }
}

export function QuizCard() {
  const [quizState, setQuizState] = useState<QuizState | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    setQuizState(generateQuizState())
  }, [])

  const handleAnswer = useCallback(
    (option: string) => {
      if (selected || !quizState) return

      const correct = option === quizState.question.a
      setSelected(option)
      setIsCorrect(correct)
      setTotalAnswered((prev) => prev + 1)
      playSound(correct)

      if (correct) {
        const bonus = streak >= 2 ? 5 : 0
        setScore((prev) => prev + 10 + bonus)
        setStreak((prev) => prev + 1)
        setCorrectCount((prev) => prev + 1)
      } else {
        setStreak(0)
      }

      setTimeout(() => {
        setIsTransitioning(true)
        setTimeout(() => {
          setSelected(null)
          setIsCorrect(null)
          setQuizState(generateQuizState())
          setIsTransitioning(false)
        }, 300)
      }, 1500)
    },
    [selected, quizState, streak]
  )

  const handleReset = useCallback(() => {
    setScore(0)
    setStreak(0)
    setTotalAnswered(0)
    setCorrectCount(0)
    setSelected(null)
    setIsCorrect(null)
    setQuizState(generateQuizState())
  }, [])

  if (!quizState) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <QuizHeader
        score={score}
        streak={streak}
        totalAnswered={totalAnswered}
      />

      <ProgressBar correct={correctCount} total={totalAnswered} />

      <div
        className={`flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 shadow-lg shadow-background/50 transition-opacity duration-300 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex items-center justify-between">
          <CategoryTag category={quizState.category} />
          {totalAnswered > 0 && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Rekomanse kiz la"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Rekomanse
            </button>
          )}
        </div>

        <p className="text-xl font-semibold leading-relaxed text-foreground text-balance">
          {quizState.question.q}
        </p>

        <div className="flex flex-col gap-3">
          {quizState.options.map((option, index) => (
            <OptionButton
              key={`${quizState.question.q}-${option}`}
              option={option}
              index={index}
              disabled={selected !== null}
              selected={selected}
              correctAnswer={quizState.question.a}
              onClick={handleAnswer}
            />
          ))}
        </div>

        <FeedbackDisplay
          isCorrect={isCorrect}
          correctAnswer={quizState.question.a}
        />
      </div>

      {streak >= 3 && (
        <div className="text-center text-sm font-medium text-primary animate-pulse-glow rounded-lg py-2">
          {streak} repons korrekt de suite! +5 pwen bonis!
        </div>
      )}
    </div>
  )
}
