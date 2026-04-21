import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const AuthGuard = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const auth = useAuth();

  if (!auth?.user) {
    return <Navigate to="/login" state={{ path: location.pathname }} />;
  }
  return children;
};
