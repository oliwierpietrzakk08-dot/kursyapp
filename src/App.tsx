import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import Lesson from "./pages/Lesson";
import RequireAuth from "./RequireAuth";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/rejestracja" element={<Register />} />
          <Route
            path="/kursy"
            element={
              <RequireAuth>
                <Courses />
              </RequireAuth>
            }
          />
          <Route
            path="/lekcja/:id"
            element={
              <RequireAuth>
                <Lesson />
              </RequireAuth>
            }
          />
          <Route path="/" element={<Navigate to="/kursy" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
