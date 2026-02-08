export interface Question {
  q: string
  a: string
  o: string[]
}

export interface QuizData {
  [category: string]: Question[]
}

export const quizData: QuizData = {
  BYOLOJI: [
    {
      q: "Ki ogan ki ponpe san nan tout ko a?",
      a: "Ke",
      o: ["Poumon", "Ke", "Fwa"],
    },
    {
      q: "Ki gaz plant yo lage nan lajounen?",
      a: "Oksiyen",
      o: ["Kabon", "Oksiyen", "Azot"],
    },
    {
      q: "Konbe zo yon moun granmoun genyen?",
      a: "206",
      o: ["206", "300", "150"],
    },
    {
      q: "Ki sibstans ki bay fey yo koule vet la?",
      a: "Klowofil",
      o: ["Klowofil", "Kabon", "Sev"],
    },
    {
      q: "Ki kote dijesyon manje komanse?",
      a: "Nan bouch",
      o: ["Nan lestomak", "Nan bouch", "Nan trip"],
    },
    {
      q: "Ki pi gwo ogan ki kouvri tout ko moun?",
      a: "Po a",
      o: ["Po a", "Mis", "Zo"],
    },
    {
      q: "Kisa globil wouj yo transporte nan san an?",
      a: "Oksiyen",
      o: ["Dlo", "Oksiyen", "Sel"],
    },
    {
      q: "Ki ogan ki responsab filtrasyon san an?",
      a: "Ren",
      o: ["Fwa", "Ren", "Ke"],
    },
    {
      q: "Ki sistym ki kontrole tout mouvman ko a?",
      a: "Sistym neve",
      o: ["Sistym neve", "Sistym dije", "Sistym san"],
    },
    {
      q: "Ki tip selil ki pwoteje ko kont maladi?",
      a: "Globil blan",
      o: ["Globil wouj", "Globil blan", "Plakyet"],
    },
  ],
  "SYANS SOSYAL": [
    {
      q: "Ki ane Ayiti te deklare endepandans li?",
      a: "1804",
      o: ["1804", "1791", "1806"],
    },
    {
      q: "Ki vil ki kapital peyi Ayiti?",
      a: "Potoprens",
      o: ["Okap", "Potoprens", "Gonaiv"],
    },
    {
      q: "Ki pi gwo mon ki genyen nan mond lan?",
      a: "Everest",
      o: ["Everest", "Kilimanjaro", "Mon Lasel"],
    },
    {
      q: "Ki oseyan ki bo kot no peyi Ayiti?",
      a: "Atlantik",
      o: ["Atlantik", "Pasifik", "Endyen"],
    },
    {
      q: "Kiyes ki te premye anpere peyi Ayiti?",
      a: "Dessalines",
      o: ["Christophe", "Dessalines", "Toussaint"],
    },
    {
      q: "Ki dokiman ki gen lwa yon peyi ladan l?",
      a: "Konstitisyon",
      o: ["Kod Sivil", "Konstitisyon", "Bibil"],
    },
    {
      q: "Konbe depatman ki genyen nan peyi Ayiti?",
      a: "10",
      o: ["9", "10", "12"],
    },
    {
      q: "Ki kontinen peyi Ayiti ye?",
      a: "Amerik",
      o: ["Afrik", "Amerik", "Ewop"],
    },
    {
      q: "Ki peyi ki pataje il la ak Ayiti?",
      a: "Repiblik Dominikenn",
      o: ["Kiba", "Repiblik Dominikenn", "Jamaik"],
    },
    {
      q: "Ki ane revolisyon ayisyen an te komanse?",
      a: "1791",
      o: ["1789", "1791", "1804"],
    },
  ],
}

export function getRandomQuestion(): { category: string; question: Question } {
  const categories = Object.keys(quizData)
  const category = categories[Math.floor(Math.random() * categories.length)]
  const questions = quizData[category]
  const question = questions[Math.floor(Math.random() * questions.length)]
  return { category, question }
}

export function shuffleOptions(options: string[]): string[] {
  return [...options].sort(() => Math.random() - 0.5)
}
