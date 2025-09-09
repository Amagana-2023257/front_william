// src/shared/hooks/useGetUser.jsx
import { useState } from "react";
import toast from "react-hot-toast";
import { getUser as getUserRequest } from "../../services/api";

export const useGetUser = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);

  const getUser = async (userId) => {
    if (!userId) return { success: false };
    setIsLoading(true);
    try {
      const res = await getUserRequest(userId);
      if (res?.error) {
        const err = res.e;
        toast.error(err?.response?.data?.message || err?.message || "Error al obtener usuario");
        setData(null);
        return { success: false };
      }
      setData(res.data);            // <-- GUARDA LA RESPUESTA
      return { success: true, data: res.data };
    } catch (err) {
      toast.error(err.message);
      setData(null);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { getUser, isLoading, data };
};

export default useGetUser;
