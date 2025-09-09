// src/shared/hooks/useCreateUser.jsx
import { useState } from "react";
import { createUser as createUserRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useCreateUser = () => {
  const [isLoading, setIsLoading] = useState(false);

  const createUser = async (payload) => {
    setIsLoading(true);
    try {
      const response = await createUserRequest(payload);
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error al crear usuario");
        return { success: false };
      }
      toast.success(response?.data?.message || "Usuario creado");
      return { success: true, data: response.data };
    } catch (err) {
      toast.error(err.message); 
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { createUser, isLoading };
};
