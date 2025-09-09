// src/shared/hooks/useSetItemActive.jsx
import { useState } from "react";
import { setItemActive as setItemActiveRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useSetItemActive = () => {
  const [isLoading, setIsLoading] = useState(false);

  const setItemActive = async (itemId, isActive) => {
    setIsLoading(true);
    try {
      const response = await setItemActiveRequest(itemId, isActive);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error al cambiar estado");
        return { success: false };
      }
      toast.success(response?.data?.message || (isActive ? "Bien activado" : "Bien desactivado"));
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { setItemActive, isLoading };
};
