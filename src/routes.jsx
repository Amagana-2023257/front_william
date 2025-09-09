// src/routes.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { DashboardPage } from "./pages/dashboard";
import { AuthPage } from "./pages/auth";
import { ProtectedRoute } from "./components/routes/ProtectedRoute";

const ADMIN_ONLY = ["ADMIN", "INVENTARIO", "DIRECTOR", "MATERIALES"];

export const routes = [
  // Privadas
  {
    path: "/dashboard/*",
    element: (
      <ProtectedRoute allowedRoles={ADMIN_ONLY}>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },

  // Públicas
  { path: "/", element: <AuthPage /> }, 
  { path: "*", element: <Navigate to="/" replace /> },
];
