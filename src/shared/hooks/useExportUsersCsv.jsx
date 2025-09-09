// src/shared/hooks/useExportUsersCsv.jsx
import { useState } from "react";
import { exportUsersCsv as exportUsersCsvRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useExportUsersCsv = () => {
  const [isLoading, setIsLoading] = useState(false);

  const exportUsersCsv = async (params) => {
    setIsLoading(true);
    try {
      const response = await exportUsersCsvRequest(params);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error exportando CSV");
        return { success: false };
      }
      toast.success("CSV generado");
      return { success: true, data: response.data }; // Blob
    } catch (err) {
      toast.error(err.message); 
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { exportUsersCsv, isLoading };
};
