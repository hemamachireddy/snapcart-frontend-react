import axios from "axios";

const API_ROOT = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
// If VITE_API_URL is defined (e.g. http://127.0.0.1:8000) we use `${URL}/api`
// Otherwise fall back to a relative /api (proxy or same-origin)
export const apiBaseURL = API_ROOT ? `${API_ROOT}/api` : "/api";

const api = axios.create({
  baseURL: apiBaseURL,
  // withCredentials: false, // keep default; enable only if you later use cookies
});

// Helper to set/remove Authorization header
export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export default api;
