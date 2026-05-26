// Lightweight fetch wrapper. The Vite dev server proxies /api to Flask,
// so all paths are relative.

const ADMIN_TOKEN_KEY = "sol_a_way_admin_token";

export const getAdminToken = () => localStorage.getItem(ADMIN_TOKEN_KEY);
export const setAdminToken = (t) => {
  if (t) localStorage.setItem(ADMIN_TOKEN_KEY, t);
  else localStorage.removeItem(ADMIN_TOKEN_KEY);
};

async function request(method, url, body, { auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getAdminToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  // 204 No Content (and other empty responses)
  if (res.status === 204) return null;

  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    const err = new Error(
      (data && data.error) || `Request failed (${res.status})`
    );
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  get: (url, opts) => request("GET", url, null, opts),
  post: (url, body, opts) => request("POST", url, body, opts),
  put: (url, body, opts) => request("PUT", url, body, opts),
  patch: (url, body, opts) => request("PATCH", url, body, opts),
  del: (url, opts) => request("DELETE", url, null, opts),
};

// Convenience endpoint helpers
export const Products = {
  list: (type) => api.get(`/api/products${type ? `?type=${type}` : ""}`),
};

export const Calculator = {
  presets: () => api.get("/api/calculator/presets"),
  preview: (payload) => api.post("/api/calculator/preview", payload),
};

export const Quotes = {
  create: (payload) => api.post("/api/quotes", payload),
  get: (number) => api.get(`/api/quotes/${number}`),
  pdfUrl: (number) => `/api/quotes/${number}/pdf`,
};

export const Settings = {
  publicSettings: () => api.get("/api/settings/public"),
};

export const Admin = {
  login: (email, password) =>
    api.post("/api/admin/auth/login", { email, password }),
  me: () => api.get("/api/admin/auth/me", { auth: true }),
  stats: () => api.get("/api/admin/stats", { auth: true }),
  products: {
    list: () => api.get("/api/admin/products", { auth: true }),
    create: (data) => api.post("/api/admin/products", data, { auth: true }),
    update: (id, data) =>
      api.put(`/api/admin/products/${id}`, data, { auth: true }),
    remove: (id) => api.del(`/api/admin/products/${id}`, { auth: true }),
  },
  quotes: {
    list: (q = {}) => {
      const params = new URLSearchParams(
        Object.entries(q).filter(([, v]) => v)
      );
      const qs = params.toString();
      return api.get(`/api/admin/quotes${qs ? `?${qs}` : ""}`, { auth: true });
    },
    get: (id) => api.get(`/api/admin/quotes/${id}`, { auth: true }),
    setStatus: (id, status) =>
      api.patch(`/api/admin/quotes/${id}`, { status }, { auth: true }),
  },
  customers: {
    list: () => api.get("/api/admin/customers", { auth: true }),
  },
  settings: {
    get: () => api.get("/api/admin/settings", { auth: true }),
    update: (data) => api.put("/api/admin/settings", data, { auth: true }),
  },
};
