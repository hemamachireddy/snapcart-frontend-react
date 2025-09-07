import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import RequireAuth from "./RequireAuth";
import SignupGate from "./SignupGate";

import ItemsPage from "../pages/ItemsPage";
import CartPage from "../pages/CartPage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";

export default function App() {
  return (
    <Routes>
      {/* Default → /login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Auth-only layout (centered card) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/signup"
          element={
            <SignupGate>
              <SignupPage />
            </SignupGate>
          }
        />
      </Route>

      {/* Protected app routes */}
      <Route
        element={
          <RequireAuth>
            <MainLayout />
          </RequireAuth>
        }
      >
        <Route path="/home" element={<ItemsPage />} />
        <Route path="/cart" element={<CartPage />} />
        {/* Back-compat: let "/" mean home once authenticated */}
        <Route path="/" element={<Navigate to="/home" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
