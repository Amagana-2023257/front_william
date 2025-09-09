// src/shared/hooks/useMe.jsx
import { useState } from "react";
import { me as meRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useMe = () => {
  const [isLoading, setIsLoading] = useState(false);

  const me = async () => {
    setIsLoading(true);
    try {
      const response = await meRequest();
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "No autenticado");
        return { success: false };
      }
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { me, isLoading };
};
