import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const { user, loadingAuth } = useAuth();
  const location = useLocation();
  if (loadingAuth) return <section className="container section"><p role="status">Verificando sesión…</p></section>;
  return user ? children : <Navigate to="/login" replace state={{ from: location }} />;
}
