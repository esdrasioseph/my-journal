import type { ReactNode } from "react";
import { Navigate } from "react-router";

export function PrivateRoute({ children }: { children: ReactNode }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />; // "replace" evita um looping ao clicar no botão "Voltar" do navegador
  }

  return children;
}
