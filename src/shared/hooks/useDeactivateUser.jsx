// src/shared/hooks/useDeactivateUser.jsx
import { useState } from "react";
import { deactivateUser as deactivateUserRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useDeactivateUser = () => {
  const [isLoading, setIsLoading] = useState(false);

  const deactivateUser = async (userId) => {
    setIsLoading(true);
    try {
      const response = await deactivateUserRequest(userId);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "No se pudo desactivar");
        return { success: false };
      }
      toast.success(response?.data?.message || "Usuario desactivado");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { deactivateUser, isLoading };
};
