import React from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";

export default function MainLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function doLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/home" className="font-black text-xl tracking-tight">
            <span className="font-[ui-sans-serif]">snap</span>
            <span className="font-[ui-sans-serif] text-indigo-600">cart</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <NavLink
              to="/home"
              className={({ isActive }) =>
                `hover:text-indigo-600 ${isActive ? "text-indigo-700 font-semibold" : ""}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `hover:text-indigo-600 ${isActive ? "text-indigo-700 font-semibold" : ""}`
              }
            >
              Cart
            </NavLink>

            <span className="text-neutral-500">|</span>

            <span className="text-neutral-700">{user?.name}</span>
            <button
              onClick={doLogout}
              className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
