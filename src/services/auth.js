// Simple API helpers (NOT a store)
import api from "../lib/api";

export async function signup({ name, email, password }) {
  const body = {
    name: String(name || "").trim(),
    email: String(email || "").trim().toLowerCase(),
    password,
  };
  const { data } = await api.post("/auth/signup", body);
  return data; // 200 OK on success
}

// Optional helper if you want to call login without store (tests, etc.)
export async function login({ email, password }) {
  const { data } = await api.post("/auth/login", {
    email: String(email || "").trim().toLowerCase(),
    password,
  });
  return data;
}
