import { useState } from "react";
import toast from "react-hot-toast";
import { createItem as createItemApi } from "../../services/api";

export const useCreateItem = () => {
  const [isLoading, setIsLoading] = useState(false);

  const createItem = async (payload) => {
    setIsLoading(true);
    try {
      const res = await createItemApi(payload);
      if (res?.error) {
        const msg =
          res.e?.response?.data?.message ||
          res.e?.message ||
          "No se pudo crear el bien";
        toast.error(msg);
        return { success: false };
      }
      toast.success(res?.data?.message || "Bien creado");
      return { success: true, data: res.data?.item || res.data };
    } catch (e) {
      toast.error(e.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, createItem };
};
