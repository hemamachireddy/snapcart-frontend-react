import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";
import api from "../lib/api";

/**
 * Decides where to go on cold start.
 * - If persisted token exists -> set axios header + store and go /home
 * - Else -> go /login
 */
export default function Startup() {
  const navigate = useNavigate();

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem("auth"); // zustand-persist key
      if (raw) {
        const parsed = JSON.parse(raw);
        const state = parsed?.state || parsed; // support both shapes
        const token = state?.token;
        const user = state?.user;

        if (token) {
          api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
          // push into zustand immediately (don’t wait for hydration)
          useAuth.setState({ token, user });
          navigate("/home", { replace: true });
          return;
        }
      }
    } catch {
      /* ignore and fall through to /login */
    }
    navigate("/login", { replace: true });
  }, [navigate]);

  return (
    <div className="min-h-screen grid place-items-center bg-gray-50">
      <div className="text-sm text-gray-500">Loading…</div>
    </div>
  );
}
