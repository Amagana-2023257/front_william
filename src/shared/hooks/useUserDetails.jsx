// src/shared/hooks/useUserDetails.js
import { useState, useEffect } from "react";
import { logout as logoutHandler } from "./useLogout";

const STORAGE_KEY = "user";

const readUser = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    const parsed = JSON.parse(stored);

    // id como string
    const rawId = parsed?.id ?? parsed?._id ?? null;
    const id = rawId != null ? String(rawId) : null;

    // roles: array upper únicos
    const rolesRaw = parsed?.roles;
    const rolesArr = Array.isArray(rolesRaw)
      ? rolesRaw
      : (typeof rolesRaw === "string" ? rolesRaw.split(",") : []);
    const roles = Array.from(
      new Set(
        rolesArr
          .filter((r) => typeof r === "string" && r.trim())
          .map((r) => r.toUpperCase().trim())
      )
    );

    // email en minúsculas (por consistencia)
    const email = parsed?.email ?? null;
    const emailNorm = typeof email === "string" ? email.toLowerCase().trim() : email;

    return {
      token: parsed?.token ?? "",
      id,
      email: emailNorm,
      nombre: parsed?.nombre ?? null,
      cargo: parsed?.cargo ?? "",
      departamento: parsed?.departamento ?? "",
      roles,
      isActive: Boolean(parsed?.isActive),
      lastLoginAt: parsed?.lastLoginAt ?? null,
      createdAt: parsed?.createdAt ?? null,
      updatedAt: parsed?.updatedAt ?? null,
    };
  } catch {
    return null;
  }
};

export const useUserDetails = () => {
  const [userDetails, setUserDetails] = useState(readUser());

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setUserDetails(readUser());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const logout = () => {
    logoutHandler();
    localStorage.removeItem(STORAGE_KEY);
    setUserDetails(null);
  };

  const roles = userDetails?.roles || [];
  const hasRole = (role) => !!role && roles.includes(String(role).toUpperCase());
  const hasAnyRole = (arr = []) => !arr?.length || arr.some((r) => hasRole(r));
  const hasAllRoles = (arr = []) => (arr?.length ? arr.every((r) => hasRole(r)) : true);

  return {
    isLogged: Boolean(userDetails?.token),
    id: userDetails?.id ?? null,
    email: userDetails?.email ?? null,
    nombre: userDetails?.nombre ?? null,
    cargo: userDetails?.cargo ?? "",
    departamento: userDetails?.departamento ?? "",
    roles,
    isActive: Boolean(userDetails?.isActive),
    lastLoginAt: userDetails?.lastLoginAt ?? null,
    createdAt: userDetails?.createdAt ?? null,
    updatedAt: userDetails?.updatedAt ?? null,
    token: userDetails?.token ?? null,
    hasRole,
    hasAnyRole,
    hasAllRoles,
    raw: userDetails,
    refresh: () => setUserDetails(readUser()),
    logout,
  };
};
