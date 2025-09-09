// src/shared/hooks/useGetUsersStats.jsx
import { useState } from "react";
import { getUsersStats as getUsersStatsRequest } from "../../services/api";
import toast from "react-hot-toast";

export const useGetUsersStats = () => {
  const [isLoading, setIsLoading] = useState(false);

  const getUsersStats = async () => {
    setIsLoading(true);
    try {
      const response = await getUsersStatsRequest();
      if (response?.error) {
        const err = response.e;
        toast.error(err?.response?.data?.message || err?.message || "Error stats usuarios");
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

  return { getUsersStats, isLoading };
};
