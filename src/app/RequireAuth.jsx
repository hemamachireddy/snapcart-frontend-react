import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../store/auth";

export default function RequireAuth({ children }) {
  const { token, hydrated } = useAuth();
  const location = useLocation();

  if (!hydrated) {
    // initial restore
    return <div className="min-h-screen grid place-items-center text-gray-500">Loading…</div>;
  }
  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}
