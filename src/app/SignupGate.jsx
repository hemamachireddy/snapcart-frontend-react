import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../store/auth";

export default function SignupGate({ children }) {
  const { token } = useAuth();
  const loc = useLocation();

  // If already logged in, go home
  if (token) return <Navigate to="/" replace />;

  // Block direct URL hits; only allow if routed from Login with a flag
  const allow = loc.state?.allow === "signup";
  if (!allow) return <Navigate to="/login" replace />;

  return children;
}
