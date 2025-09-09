// src/shared/hooks/useUpdateUserRoles.jsx
import { useState } from "react";
import { updateUserRoles as updateUserRolesRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useUpdateUserRoles = () => {
  const [isLoading, setIsLoading] = useState(false);

  const updateUserRoles = async (userId, roles) => {
    setIsLoading(true);
    try {
      const response = await updateUserRolesRequest(userId, roles);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error al actualizar roles");
        return { success: false };
      }
      toast.success(response?.data?.message || "Roles actualizados");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message); 
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { updateUserRoles, isLoading };
};
