// src/shared/hooks/useChangePassword.jsx
import { useState } from "react";
import { changePassword as changePasswordRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useChangePassword = () => {
  const [isLoading, setIsLoading] = useState(false);

  const changePassword = async (userId, payload) => {
    setIsLoading(true);
    try {
      const response = await changePasswordRequest(userId, payload);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error al cambiar contraseña");
        return { success: false };
      }
      toast.success(response?.data?.message || "Contraseña actualizada");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message); 
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { changePassword, isLoading };
};
