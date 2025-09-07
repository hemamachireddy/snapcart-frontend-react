import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { signup as signupApi } from "../services/auth";

export default function SignupPage() {
  const loc = useLocation();
  const nav = useNavigate();

  const prefill = loc.state?.email || "";
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState(prefill);
  const [pw, setPw] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signupApi({ name, email, password: pw });
      // back to login with email prefilled
      nav("/login", { replace: true, state: { email } });
    } catch (err) {
      const status = err?.response?.status;
      if (status === 409) setError("Email already exists.");
      else setError("Sign up failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white/70 backdrop-blur rounded-2xl shadow p-6">
      <div className="text-center mb-4">
        <div className="font-black text-4xl tracking-tight text-slate-900">snapcart</div>
        <p className="text-slate-500">Create your account</p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            autoComplete="new-password"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-indigo-600 text-white py-2 font-semibold hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? "Creating…" : "Create account"}
        </button>

        {error && <p className="text-center text-sm text-red-600">{error}</p>}
      </form>

      <div className="text-center text-sm mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-indigo-600 hover:underline">
          Login
        </Link>
      </div>
    </div>
  );
}
