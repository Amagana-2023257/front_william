// src/components/routes/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useUserDetails } from "../../shared/hooks/useUserDetails"; // ← sin extensión para evitar mismatch
import { Unauthorized } from "../common/Unauthorized";

export const ProtectedRoute = ({ allowedRoles = [], children }) => {
  const { isLogged, roles } = useUserDetails();

  // No autenticado -> a /auth
  if (!isLogged) {
    return <Navigate to="/auth" replace />;
  }

  // Si no pasas allowedRoles o está vacío, basta con estar logueado
  if (!Array.isArray(allowedRoles) || allowedRoles.length === 0) {
    return <>{children}</>;
  }

  // Normaliza allowedRoles a upper
  const allow = allowedRoles.map((r) => String(r).toUpperCase().trim());
  const userRoles = Array.isArray(roles) ? roles : [];

  // Permitir si hay intersección (cualquier rol válido)
  const hasPermission = userRoles.some((r) => allow.includes(r));
  if (!hasPermission) {
    return <Unauthorized />;
  }

  return <>{children}</>;
};
