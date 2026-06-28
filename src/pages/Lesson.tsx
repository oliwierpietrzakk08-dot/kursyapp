import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { lessons } from "../data";
import "./Courses.css";

export default function Lesson() {
  const { id } = useParams<{ id: string }>();
  const [selected, setSelected] = useState<number | null>(null);

  const lesson = id ? lessons[id] : undefined;

  if (!lesson) {
    return (
      <div className="page">
        <h1 className="page-title">Lekcja nie znaleziona</h1>
        <Link to="/kursy" className="back-link">
          ← Wróć do kursów
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <Link to="/kursy" className="back-link">
        ← Wróć do kursów
      </Link>
      <h1 className="page-title">Lekcja {id}</h1>
      <div className="lesson-card">
        <p className="lesson-question">{lesson.question}</p>
        {lesson.answers.map((answer, index) => (
          <label className="answer-option" key={index}>
            <input
              type="radio"
              name="answer"
              checked={selected === index}
              onChange={() => setSelected(index)}
            />
            {answer}
          </label>
        ))}
        {selected !== null && (
          <p
            className={`answer-feedback ${
              selected === lesson.correctIndex ? "correct" : "incorrect"
            }`}
          >
            {selected === lesson.correctIndex
              ? "Poprawna odpowiedź!"
              : "Niepoprawna odpowiedź."}
          </p>
        )}
      </div>
    </div>
  );
}
