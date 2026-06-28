import { Outlet, useNavigate } from "react-router-dom";
import { isLoggedIn, logout } from "./auth";

export default function Layout() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div>
      {isLoggedIn() && (
        <div style={{ textAlign: "right", padding: "12px 24px" }}>
          <button
            onClick={handleLogout}
            style={{
              background: "transparent",
              border: "1px solid var(--color-primary)",
              color: "var(--color-primary)",
              borderRadius: "6px",
              padding: "8px 16px",
              fontWeight: 600,
              fontFamily: "var(--font-main)",
            }}
          >
            Wyloguj
          </button>
        </div>
      )}
      <Outlet />
    </div>
  );
}
