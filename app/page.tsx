import { QuizCard } from "@/components/quiz-card"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center px-4 py-8 md:py-12">
      <div className="w-full max-w-lg">
        <QuizCard />
      </div>

      <footer className="mt-auto pt-8 pb-4 text-center text-xs text-muted-foreground">
        <p>Kesyon Konesans &mdash; Aprann Byoloji ak Syans Sosyal an Kreyol</p>
      </footer>
    </main>
  )
}
