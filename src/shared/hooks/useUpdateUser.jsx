// src/shared/hooks/useUpdateUser.jsx
import { useState } from "react";
import { updateUser as updateUserRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useUpdateUser = () => {
  const [isLoading, setIsLoading] = useState(false);

  const updateUser = async (userId, payload) => {
    setIsLoading(true);
    try {
      const response = await updateUserRequest(userId, payload);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error al actualizar usuario");
        return { success: false };
      }
      toast.success(response?.data?.message || "Usuario actualizado");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message); 
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { updateUser, isLoading };
};
