// src/services/api.jsx
import axios from "axios";
import { logout } from "../shared/hooks/useLogout";

/* =========================
   Axios instance + interceptors
   ========================= */
export const apiClient = axios.create({
  baseURL: `http://localhost:3000/api`, 
  timeout: 10000,
});

/* =========================
   Caché en memoria para GET públicos (anti-304)
   ========================= */
const publicGetCache = new Map(); // key -> lastData

const sortObject = (obj = {}) =>
  Object.fromEntries(
    Object.entries(obj).sort(([a], [b]) => (a > b ? 1 : a < b ? -1 : 0))
  );

const buildPublicGetKey = (cfg = {}) => {
  const method = (cfg.method || "get").toLowerCase();
  const url = `${cfg.baseURL || ""}${cfg.url || ""}`;
  const params = { ...(cfg.params || {}) };
  delete params._ts; // no contar el cache-buster
  const sParams = JSON.stringify(sortObject(params));
  return `${method}|${url}|${sParams}`;
};

/* =========================
   REQUEST: token en privadas + anti-caché en públicas GET
   ========================= */
apiClient.interceptors.request.use(
  (config) => {
    const method = (config.method || "get").toLowerCase();

    // GET públicos: evita 304 y jamás envíes Authorization/x-token
    if (method === "get" && config._public) {
      config.headers = {
        ...(config.headers || {}),
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      };
      config.params = {
        ...(config.params || {}),
        _ts: Date.now(),
      };
      config.__publicGetKey = buildPublicGetKey(config);
      if (config.headers.Authorization) delete config.headers.Authorization;
      if (config.headers["x-token"]) delete config.headers["x-token"];
      return config;
    }

    // Requests marcadas como públicas (cualquier método): sin token
    if (config._public) {
      if (config.headers?.Authorization) delete config.headers.Authorization;
      if (config.headers?.["x-token"]) delete config.headers["x-token"];
      return config;
    }

    // PRIVADAS: adjunta JWT si existe en localStorage
    let token = "";
    try {
      const raw = localStorage.getItem("user");
      if (raw) {
        const parsed = JSON.parse(raw);
        token =
          (typeof parsed?.token === "string" && parsed.token.trim()) ||
          (typeof parsed?.accessToken === "string" &&
            parsed.accessToken.trim()) ||
          (typeof parsed?.idToken === "string" && parsed.idToken.trim()) ||
          "";
      }
    } catch {
      // no-op
    }

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
      // Compatibilidad con middlewares que esperan x-token
      config.headers["x-token"] = token;
    } else {
      if (config.headers?.Authorization) delete config.headers.Authorization;
      if (config.headers?.["x-token"]) delete config.headers["x-token"];
    }

    return config;
  },
  (e) => Promise.reject(e)
);

/* =========================
   RESPONSE: logout en privadas + snapshot para 304 en públicas
   ========================= */
let lastAuthErrorAt = 0;

apiClient.interceptors.response.use(
  (res) => {
    const cfg = res.config || {};
    const method = (cfg.method || "get").toLowerCase();

    if (cfg._public && method === "get") {
      const key = cfg.__publicGetKey || buildPublicGetKey(cfg);
      if (res.status === 200 && res.data !== undefined) {
        publicGetCache.set(key, res.data);
      }
      if (res.status === 304) {
        const snap = publicGetCache.get(key);
        return { ...res, status: 200, data: snap ?? [] };
      }
    }

    return res;
  },
  (err) => {
    const status = err.response?.status;
    const cfg = err.config || {};
    const method = (cfg.method || "get").toLowerCase();

    if (status === 304 && cfg._public && method === "get") {
      const key = cfg.__publicGetKey || buildPublicGetKey(cfg);
      const snap = publicGetCache.get(key);
      return Promise.resolve({
        ...(err.response || {}),
        config: cfg,
        status: 200,
        data: snap ?? [],
      });
    }

    if ((status === 401 || status === 403) && !cfg._public) {
      const now = Date.now();
      if (now - lastAuthErrorAt > 5000) {
        lastAuthErrorAt = now;
        try {
          logout();
        } catch {}
      }
    }

    return Promise.reject(err);
  }
);

export const handleError = (e) => ({ error: true, e });

/* =========================
   Helpers
   ========================= */
const toFormData = (obj = {}) => {
  const fd = new FormData();
  Object.entries(obj).forEach(([k, v]) => {
    if (v === undefined || v === null) return;
    if (typeof v === "object" && !(v instanceof File) && !(v instanceof Blob)) {
      fd.append(k, JSON.stringify(v));
    } else {
      fd.append(k, v);
    }
  });
  return fd;
};

/* =========================
   Health (público)
   ========================= */
export const health = async () => {
  try {
    // fuera de /digecur/v1 según tu routes de ejemplo:
    // app.get('/health' ...)
    return await axios.get(`${BASE_URL}/health`, { _public: true });
  } catch (e) {
    return handleError(e);
  }
};

/* ============================================================
   AUTH  (/digecur/v1/auth)
   ============================================================ */
export const register = async (data) => {
  try {
    return await apiClient.post("/auth/register", data, { _public: true });
  } catch (e) {
    return handleError(e);
  }
};

export const login = async (data) => {
  try {
    return await apiClient.post("/auth/login", data, { _public: true });
  } catch (e) {
    return handleError(e);
  }
};

export const me = async () => {
  try {
    return await apiClient.get("/auth/me");
  } catch (e) {
    return handleError(e);
  }
};

/* ============================================================
   USERS  (/digecur/v1/users)
   ============================================================ */
// Admin ops
export const createUser = async (payload) => {
  try {
    return await apiClient.post("/users", payload);
  } catch (e) {
    return handleError(e);
  }
};

export const getAllUsers = async (params) => {
  try {
    return await apiClient.get("/users", { params });
  } catch (e) {
    return handleError(e);
  }
};

export const getUsersStats = async () => {
  try {
    return await apiClient.get("/users/stats");
  } catch (e) {
    return handleError(e);
  }
};

export const exportUsersCsv = async (params) => {
  try {
    // CSV download
    return await apiClient.get("/users/export", {
      params,
      responseType: "blob",
    });
  } catch (e) {
    return handleError(e);
  }
};

export const bulkSetActive = async ({ ids = [], isActive }) => {
  try {
    return await apiClient.post("/users/bulk/active", { ids, isActive });
  } catch (e) {
    return handleError(e);
  }
};

// Movimientos internos
export const updateDepartmentAndCargo = async (userId, { departamento, cargo }) => {
  try {
    return await apiClient.patch(`/users/${userId}/move`, { departamento, cargo });
  } catch (e) {
    return handleError(e);
  }
};

// Individual
export const getUser = async (userId) => {
  try {
    return await apiClient.get(`/users/${userId}`);
  } catch (e) {
    return handleError(e);
  }
};

export const updateUser = async (userId, data) => {
  try {
    return await apiClient.put(`/users/${userId}`, data);
  } catch (e) {
    return handleError(e);
  }
};

export const changePassword = async (userId, { currentPassword, newPassword }) => {
  try {
    return await apiClient.patch(`/users/${userId}/password`, { currentPassword, newPassword });
  } catch (e) {
    return handleError(e);
  }
};

export const updateUserRoles = async (userId, roles) => {
  try {
    return await apiClient.patch(`/users/${userId}/roles`, { roles });
  } catch (e) {
    return handleError(e);
  }
};

export const deactivateUser = async (userId) => {
  try {
    return await apiClient.patch(`/users/${userId}/deactivate`);
  } catch (e) {
    return handleError(e);
  }
};

export const activateUser = async (userId) => {
  try {
    return await apiClient.patch(`/users/${userId}/activate`);
  } catch (e) {
    return handleError(e);
  }
};

export const deleteUser = async (userId) => {
  try {
    return await apiClient.delete(`/users/${userId}`);
  } catch (e) {
    return handleError(e);
  }
};

/* ============================================================
   INVENTORY  (/digecur/v1/inventory)
   ============================================================ */
// Bienes
export const createItem = async (payload) => {
  try {
    return await apiClient.post("/inventory", payload);
  } catch (e) {
    return handleError(e);
  }
};

export const listItems = async (params) => {
  try {
    return await apiClient.get("/inventory", { params });
  } catch (e) {
    return handleError(e);
  }
};

export const getItem = async (itemId) => {
  try {
    return await apiClient.get(`/inventory/${itemId}`);
  } catch (e) {
    return handleError(e);
  }
};

export const updateItem = async (itemId, data) => {
  try {
    return await apiClient.put(`/inventory/${itemId}`, data);
  } catch (e) {
    return handleError(e);
  }
};

export const setItemActive = async (itemId, isActive) => {
  try {
    return await apiClient.patch(`/inventory/${itemId}/active`, { isActive });
  } catch (e) {
    return handleError(e);
  }
};

export const deleteItem = async (itemId) => {
  try {
    return await apiClient.delete(`/inventory/${itemId}`);
  } catch (e) {
    return handleError(e);
  }
};

