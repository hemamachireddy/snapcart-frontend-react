import React, { createContext, useContext } from "react";
import api, { setAuthToken } from "../lib/api";

const STORAGE_KEY = "sc_auth";

function readAuth() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function syncHeader(token) {
  setAuthToken(token || null);
}

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = React.useState(null);
  const [token, setToken] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const saved = readAuth();
    if (saved?.token) {
      setUser(saved.user || null);
      setToken(saved.token);
      syncHeader(saved.token);
    } else {
      setUser(null);
      setToken(null);
      syncHeader(null);
    }
    setHydrated(true);
  }, []);

  async function login(email, password) {
    setLoading(true);
    try {
      const body = {
        email: String(email || "").trim().toLowerCase(),
        password,
      };
      const { data } = await api.post("/auth/login", body);
      // Accept either { token } OR { access_token }
      const t = data?.token || data?.access_token;
      if (!t) throw new Error("No token in response");
      const u = data?.user || null;

      setUser(u);
      setToken(t);
      syncHeader(t);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ token: t, user: u }));
      return { token: t, user: u };
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    setUser(null);
    setToken(null);
    syncHeader(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }

  const value = React.useMemo(
    () => ({ user, token, loading, hydrated, login, logout }),
    [user, token, loading, hydrated]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
