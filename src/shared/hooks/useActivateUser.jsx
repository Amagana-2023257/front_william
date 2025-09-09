// src/shared/hooks/useActivateUser.jsx
import { useState } from "react";
import { activateUser as activateUserRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useActivateUser = () => {
  const [isLoading, setIsLoading] = useState(false);

  const activateUser = async (userId) => {
    setIsLoading(true);
    try {
      const response = await activateUserRequest(userId);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "No se pudo activar");
        return { success: false };
      }
      toast.success(response?.data?.message || "Usuario activado");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { activateUser, isLoading };
};
