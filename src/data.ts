export interface Course {
  id: number;
  title: string;
  description: string;
  level: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Angielski dla klas 1–3",
    description: "Podstawowe słownictwo: kolory, zwierzęta, liczby i proste zwroty.",
    level: "Poziom: Początkujący",
  },
  {
    id: 2,
    title: "Angielski dla klas 4–6",
    description: "Czasy gramatyczne, codzienne sytuacje i rozumienie tekstu.",
    level: "Poziom: Średniozaawansowany",
  },
  {
    id: 3,
    title: "Angielski dla klas 7–8",
    description: "Przygotowanie do egzaminu ósmoklasisty i bogatsze słownictwo.",
    level: "Poziom: Zaawansowany",
  },
];

export interface Question {
  question: string;
  answers: string[];
  correctIndex: number;
}

export const lessons: Record<string, Question> = {
  "1": {
    question: 'Jak powiedzieć "kot" po angielsku?',
    answers: ["Dog", "Cat", "Bird", "Fish"],
    correctIndex: 1,
  },
  "2": {
    question: 'Uzupełnij: "She ___ to school every day."',
    answers: ["go", "goes", "going", "gone"],
    correctIndex: 1,
  },
  "3": {
    question: 'Wybierz poprawną formę: "I have never ___ to London."',
    answers: ["go", "went", "been", "going"],
    correctIndex: 2,
  },
};
