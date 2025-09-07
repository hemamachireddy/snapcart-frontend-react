import React from "react";
import { Navigate, useLocation } from "react-router-dom";

export default function SignupGuard({ children }) {
  const loc = useLocation();
  const raw = sessionStorage.getItem("signupGate");
  const ts = raw ? Number(raw) : 0;
  const ok = ts && (Date.now() - ts) < 2 * 60 * 1000; // 2 minutes

  if (!ok) return <Navigate to="/login" replace state={{ from: loc }} />;
  return children;
}
