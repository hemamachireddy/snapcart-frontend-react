import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../store/auth";

export default function LoginPage() {
  const { login, loading } = useAuth();
  const location = useLocation();
  const nav = useNavigate();

  const from = location.state?.from?.pathname || "/home";
  const prefill = location.state?.email || "";

  const [email, setEmail] = React.useState(prefill);
  const [pw, setPw] = React.useState("");
  const [error, setError] = React.useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      await login(email, pw);
      nav(from, { replace: true });
    } catch (err) {
      const status = err?.response?.status;
      if (status === 401) {
        setError("Password is incorrect.");
      } else if (status === 404) {
        // No account → send to signup with email
        nav("/signup", { replace: true, state: { allow: "signup", email } });
      } else {
        setError("Login failed. Please try again.");
      }
    }
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white/70 backdrop-blur rounded-2xl shadow p-6">
      <div className="text-center mb-4">
        <div className="font-black text-4xl tracking-tight text-slate-900">snapcart</div>
        <p className="text-slate-500">Sign in to continue</p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            autoComplete="current-password"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-indigo-600 text-white py-2 font-semibold hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Login"}
        </button>

        {error && <p className="text-center text-sm text-red-600">{error}</p>}
      </form>

      <div className="text-center text-sm mt-6">
        Don&apos;t have an account?{" "}
        <Link to="/signup" state={{ allow: "signup", email }} className="text-indigo-600 hover:underline">
          Sign up
        </Link>
      </div>
    </div>
  );
}
