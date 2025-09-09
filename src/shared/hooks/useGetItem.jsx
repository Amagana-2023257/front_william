// src/shared/hooks/useGetItem.jsx
import { useState } from "react";
import { getItem as getItemRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useGetItem = () => {
  const [isLoading, setIsLoading] = useState(false);

  const getItem = async (itemId) => {
    setIsLoading(true);
    try {
      const response = await getItemRequest(itemId);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Bien no encontrado");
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

  return { getItem, isLoading };
};
