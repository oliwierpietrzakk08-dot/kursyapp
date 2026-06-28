import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../auth";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login();
    navigate("/kursy");
  }

  return (
    <div className="auth-page">
      <a href="/index.html" className="auth-logo">
        KursyApp
      </a>
      <div className="auth-card">
        <h1>Zaloguj się</h1>
        <p className="auth-subtitle">
          Angielski dla klas 1–8 — wróć do swoich kursów
        </p>
        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="auth-field">
            <label htmlFor="password">Hasło</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="auth-submit">
            Zaloguj
          </button>
        </form>
        <p className="auth-switch">
          Nie masz konta? <Link to="/rejestracja">Zarejestruj się</Link>
        </p>
      </div>
    </div>
  );
}
