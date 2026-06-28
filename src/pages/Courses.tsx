import { Link } from "react-router-dom";
import { courses } from "../data";
import "./Courses.css";

export default function Courses() {
  return (
    <div className="page">
      <a href="/index.html" className="back-link">
        ← Wróć na stronę główną
      </a>
      <h1 className="page-title">Kursy angielskiego</h1>
      <p className="page-subtitle">Wybierz kurs dopasowany do Twojej klasy.</p>
      <div className="course-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <span className="course-level">{course.level}</span>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
            <Link to={`/lekcja/${course.id}`} className="btn-primary">
              Przejdź do lekcji
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
