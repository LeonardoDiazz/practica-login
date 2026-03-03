import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import ProtectedRoutes from "./routes/ProtectedRoutes";

function App() {
  const [authUser, setAuthUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>

        {/* Ruta pública */}
        <Route
          path="/"
          element={
            authUser
              ? <Navigate to="/dashboard" />
              : <Login setAuthUser={setAuthUser} />
          }
        />

        {/* Rutas protegidas */}
        <Route element={<ProtectedRoutes authUser={authUser} />}>

          <Route
            path="/dashboard"
            element={
              authUser?.role === "admin"
                ? <Dashboard authUser={authUser} setAuthUser={setAuthUser} />
                : <Profile authUser={authUser} setAuthUser={setAuthUser} />
            }
          />

        </Route>

        <Route path="*" element={<div>404</div>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;