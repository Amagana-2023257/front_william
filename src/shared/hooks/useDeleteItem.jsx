// src/shared/hooks/useDeleteItem.jsx
import { useState } from "react";
import { deleteItem as deleteItemRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useDeleteItem = () => {
  const [isLoading, setIsLoading] = useState(false);

  const deleteItem = async (itemId) => {
    setIsLoading(true);
    try {
      const response = await deleteItemRequest(itemId);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "No se pudo eliminar el bien");
        return { success: false };
      }
      toast.success(response?.data?.message || "Bien eliminado");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { deleteItem, isLoading };
};
