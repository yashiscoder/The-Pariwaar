import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

// Pages nested under this route are only visible when signed in.
export function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading…</p>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
