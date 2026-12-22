"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LuEye, LuEyeOff, LuLogIn, LuStethoscope, LuArrowLeft } from "react-icons/lu";

export default function GurunakColonyLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, branch: "gurunakcolony" }),
      });

      const data = await res.json();

      if (res.ok && data.token) {
        sessionStorage.setItem("admin_token", data.token);
        sessionStorage.setItem("admin_branch", "gurunakcolony");
        router.push("/bookings/dashboard");
      } else {
        setError(data.error || "Login failed");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-auto bg-ivory-deep">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-soft/40 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-pink-soft/50 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm px-4">
        <Link
          href="/bookings"
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-ink-soft transition hover:text-ink"
        >
          <LuArrowLeft className="h-4 w-4" />
          Change branch
        </Link>

        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky to-sky-deep shadow-lg shadow-sky/30">
            <LuStethoscope className="h-8 w-8 text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-deep">Branch 02</p>
            <h1 className="font-display text-2xl font-extrabold text-ink">Guru Nanak Colony</h1>
            <p className="text-sm text-ink-soft">Admin Panel</p>
          </div>
        </div>

        <div className="rounded-[1.75rem] bg-white/80 p-8 shadow-[0_20px_60px_rgba(26,143,196,0.18)] ring-1 ring-white/80 backdrop-blur-md">
          <h2 className="mb-6 font-display text-lg font-bold text-ink">Sign in to continue</h2>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="username" className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
                Username
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="rounded-xl border border-sky-soft/50 bg-white/70 px-4 py-3 text-sm text-ink placeholder-ink-faint outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-sky-soft/50 bg-white/70 px-4 py-3 pr-11 text-sm text-ink placeholder-ink-faint outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink-soft"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <LuEyeOff className="h-4 w-4" /> : <LuEye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky to-sky-deep px-6 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-sky/40 transition hover:brightness-110 disabled:opacity-60"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : (
                <LuLogIn className="h-4 w-4" />
              )}
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-ink-faint">
          Chaitanya Dental Care &mdash; Staff Only
        </p>
      </div>
    </div>
  );
}
