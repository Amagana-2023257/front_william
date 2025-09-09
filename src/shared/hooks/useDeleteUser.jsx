// src/shared/hooks/useDeleteUser.jsx
import { useState } from "react";
import { deleteUser as deleteUserRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useDeleteUser = () => {
  const [isLoading, setIsLoading] = useState(false);

  const deleteUser = async (userId) => {
    setIsLoading(true);
    try {
      const response = await deleteUserRequest(userId);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "No se pudo eliminar");
        return { success: false };
      }
      toast.success(response?.data?.message || "Usuario eliminado");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { deleteUser, isLoading };
};
