// src/shared/hooks/useRegister.jsx
import { useState } from "react";
import { register as registerRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);

  const register = async (payload) => {
    setIsLoading(true);
    try {
      const response = await registerRequest(payload);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error de registro");
        return { success: false };
      }
      toast.success(response?.data?.message || "Registro exitoso");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { register, isLoading };
};
