// src/shared/hooks/useLogin.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as loginRequest } from "../../services/api";
import toast from "react-hot-toast";

const STORAGE_KEY = "user";

const normalizeUser = (apiUser = {}) => {
  // id seguro como string
  const rawId = apiUser.id ?? apiUser._id ?? null;
  const id = rawId != null ? String(rawId) : null;

  // email en minúsculas
  const email = (apiUser.email ?? null);
  const emailNorm = typeof email === "string" ? email.toLowerCase().trim() : email;

  // roles upper
  const rolesRaw = Array.isArray(apiUser.roles) ? apiUser.roles : [];
  const roles = Array.from(
    new Set(
      rolesRaw
        .filter((r) => typeof r === "string" && r.trim())
        .map((r) => r.toUpperCase().trim())
    )
  );

  return {
    token: apiUser.token ?? "",
    id,
    email: emailNorm,
    nombre: apiUser.nombre ?? null,
    cargo: apiUser.cargo ?? "",
    departamento: apiUser.departamento ?? "",
    roles,
    isActive: Boolean(apiUser.isActive),
    lastLoginAt: apiUser.lastLoginAt ?? null,
    createdAt: apiUser.createdAt ?? null,
    updatedAt: apiUser.updatedAt ?? null,
  };
};

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const login = async (payloadOrEmail, pwd) => {
    setIsLoading(true);
    try {
      const payload =
        typeof payloadOrEmail === "object"
          ? payloadOrEmail
          : { email: payloadOrEmail, password: pwd };

      const response = await loginRequest(payload);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Credenciales inválidas");
        return { success: false };
      }

      const apiUser = response?.data?.user || {};
      const userForStorage = normalizeUser(apiUser);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(userForStorage));
      toast.success(response?.data?.message || "Sesión iniciada");
      navigate("/dashboard", { replace: true });

      return { success: true, data: userForStorage };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { login, isLoading };
};
