import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../shared/auth";
import type { ProtectedRouteProps } from "./model/types";

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { token } = useAuth();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
