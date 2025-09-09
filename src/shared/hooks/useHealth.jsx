// src/shared/hooks/useHealth.jsx
import { useState } from "react";
import { health as healthRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useHealth = () => {
  const [isLoading, setIsLoading] = useState(false);

  const health = async () => {
    setIsLoading(true);
    try {
      const response = await healthRequest();
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error de health");
        return { success: false };
      }
      toast.success("API OK");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { health, isLoading };
};
