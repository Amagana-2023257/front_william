// src/shared/hooks/useUpdateItem.jsx
import { useState } from "react";
import { updateItem as updateItemRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useUpdateItem = () => {
  const [isLoading, setIsLoading] = useState(false);

  const updateItem = async (itemId, payload) => {
    setIsLoading(true);
    try {
      const response = await updateItemRequest(itemId, payload);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error al actualizar bien");
        return { success: false };
      }
      toast.success(response?.data?.message || "Bien actualizado");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { updateItem, isLoading };
};
