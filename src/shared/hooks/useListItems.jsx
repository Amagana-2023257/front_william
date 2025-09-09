// src/shared/hooks/useListItems.jsx
import { useState } from "react";
import { listItems as listItemsRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useListItems = () => {
  const [isLoading, setIsLoading] = useState(false);

  const listItems = async (params) => {
    setIsLoading(true);
    try {
      const response = await listItemsRequest(params);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error al listar bienes");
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

  return { listItems, isLoading };
};
