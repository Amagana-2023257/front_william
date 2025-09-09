// src/shared/hooks/useGetAllUsers.js
import { useState, useRef, useCallback } from "react";
import { getAllUsers as getAllUsersRequest } from "../../services/api";
import toast from "react-hot-toast";

// ===== Módulo: caché en memoria y promesas en vuelo (compartido por toda la app) =====
const USERS_CACHE = new Map(); // key -> { ts, data }
const USERS_INFLIGHT = new Map(); // key -> Promise

const buildKey = (params) => {
  // serializa params de forma estable: orden alfabético
  const entries = Object.entries(params || {}).sort(([a],[b]) => a.localeCompare(b));
  return JSON.stringify(entries);
};

export const useGetAllUsers = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);

  // abort para cancelar si el componente se desmonta mientras hay una petición (evita work inútil)
  const abortRef = useRef(null);

  const getAllUsers = useCallback(
    async (params = {}, opts = {}) => {
      const { force = false, ttlMs = 10 * 60 * 1000 } = opts;
      const key = buildKey(params);

      // 1) Cache válida
      const cached = USERS_CACHE.get(key);
      const now = Date.now();
      if (!force && cached && now - cached.ts < ttlMs) {
        setData(cached.data);
        return { success: true, data: cached.data, cached: true };
      }

      // 2) Petición en vuelo (de-dup)
      if (!force && USERS_INFLIGHT.has(key)) {
        try {
          const inflight = USERS_INFLIGHT.get(key);
          const resp = await inflight;
          setData(resp);
          return { success: true, data: resp, deduped: true };
        } catch (e) {
          // si la promesa en vuelo falla, deja continuar abajo
        }
      }

      // 3) Hacer la petición (con AbortController)
      abortRef.current?.abort?.();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      const p = (async () => {
        try {
          const response = await getAllUsersRequest(params, { signal: controller.signal });
          if (response?.error) {
            const err = response.e;
            const msg = err?.response?.data?.message || err?.message || "Error al listar usuarios";
            throw new Error(msg);
          }
          const payload = response.data;
          USERS_CACHE.set(key, { ts: Date.now(), data: payload });
          return payload;
        } finally {
          USERS_INFLIGHT.delete(key);
        }
      })();

      USERS_INFLIGHT.set(key, p);

      try {
        const payload = await p;
        setData(payload);
        return { success: true, data: payload };
      } catch (err) {
        if (err.name !== "AbortError") {
          toast.error(err.message || "Error al listar usuarios");
        }
        return { success: false, error: err };
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // cancelación al desmontar el componente
  const cancel = useCallback(() => {
    abortRef.current?.abort?.();
  }, []);

  return { getAllUsers, isLoading, data, cancel };
};

export default useGetAllUsers;
