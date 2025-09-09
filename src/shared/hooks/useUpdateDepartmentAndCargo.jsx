// src/shared/hooks/useUpdateDepartmentAndCargo.jsx
import { useState } from "react";
import { updateDepartmentAndCargo as updateDepartmentAndCargoRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useUpdateDepartmentAndCargo = () => {
  const [isLoading, setIsLoading] = useState(false);

  const updateDepartmentAndCargo = async (userId, payload) => {
    setIsLoading(true);
    try {
      const response = await updateDepartmentAndCargoRequest(userId, payload);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error en movimiento interno");
        return { success: false };
      }
      toast.success(response?.data?.message || "Movimiento aplicado");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message); 
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { updateDepartmentAndCargo, isLoading };
};
