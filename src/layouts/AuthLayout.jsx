import React from "react";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 grid place-items-center px-4">
      <Outlet />
    </div>
  );
}
