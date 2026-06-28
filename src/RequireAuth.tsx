import { Navigate } from "react-router-dom";
import { isLoggedIn } from "./auth";
import type { ReactElement } from "react";

export default function RequireAuth({ children }: { children: ReactElement }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
