// src/shared/hooks/useBulkSetActive.jsx
import { useState } from "react";
import { bulkSetActive as bulkSetActiveRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useBulkSetActive = () => {
  const [isLoading, setIsLoading] = useState(false);

  const bulkSetActive = async ({ ids = [], isActive }) => {
    setIsLoading(true);
    try {
      const response = await bulkSetActiveRequest({ ids, isActive });
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error en actualización masiva");
        return { success: false };
      }
      toast.success(response?.data?.message || "Usuarios actualizados");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message); 
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { bulkSetActive, isLoading };
};
