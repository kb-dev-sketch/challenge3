const base = import.meta.env.VITE_API_URL || "http://localhost:3501";

export async function request(path, opts = {}) {
  const { method = "GET", body, token, formData } = opts;
  const headers = {};

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (body && !formData) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${base}${path}`, {
    method,
    headers,
    body: formData ? body : body ? JSON.stringify(body) : undefined,
  });

  let data = {};
  try {
    data = await res.json();
  } catch {
    // empty body on some errors
  }

  if (!res.ok) {
    const msg = data.message || `Error ${res.status}`;
    throw new Error(msg);
  }

  return data;
}

export const authApi = {
  register: (body) => request("/api/auth/register", { method: "POST", body }),
  login: (body) => request("/api/auth/login", { method: "POST", body }),
  logout: () => request("/api/auth/logout", { method: "POST" }),
  createAgent: (body) =>
    request("/api/auth/createAgent", { method: "POST", body }),
  getAgents: () => request("/api/auth/getAgent"),
  deleteAgent: (id) => request(`/api/auth/${id}`, { method: "DELETE" }),
};

export const taskApi = {
  list: () => request("/api/tasks"),
  assignAgents: () =>
    request("/api/tasks/assign-agents", { method: "POST" }),
};

export const uploadApi = {
  file: (formData, token) =>
    request("/api/upload", { method: "POST", body: formData, token, formData: true }),
};
