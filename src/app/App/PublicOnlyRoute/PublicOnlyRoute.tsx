import { Navigate } from "react-router-dom";
import { useAuth } from "../../../shared/auth";
import type { PublicOnlyRouteProps } from "./model/types";

export function PublicOnlyRoute({ children }: PublicOnlyRouteProps) {
  const { token } = useAuth();

  if (token) {
    return <Navigate to="/products" replace />;
  }

  return children;
}
