"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LuUser, LuLock, LuEye, LuEyeOff, LuCircleCheck } from "react-icons/lu";

export default function ProfilePage() {
  const router = useRouter();
  const [currentUsername, setCurrentUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = sessionStorage.getItem("admin_token");
    if (!token) { router.replace("/bookings"); return; }
    // Load current username
    fetch("/api/admin/profile", { headers: { "x-admin-token": token } })
      .then((r) => r.json())
      .then((d) => { if (d.username) setCurrentUsername(d.username); })
      .catch(() => {});
  }, [router]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (newPassword && newPassword !== confirmPassword) {
      setError("New passwords don't match.");
      return;
    }
    if (!currentPassword) {
      setError("Current password is required.");
      return;
    }

    setLoading(true);
    try {
      const token = sessionStorage.getItem("admin_token")!;
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify({
          currentPassword,
          newUsername: newUsername || currentUsername,
          newPassword: newPassword || undefined,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        if (newUsername) setCurrentUsername(newUsername);
        setNewUsername("");
      } else {
        setError(data.error || "Update failed.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function PasswordField({
    id, label, value, onChange, show, onToggle, placeholder,
  }: {
    id: string; label: string; value: string; onChange: (v: string) => void;
    show: boolean; onToggle: () => void; placeholder?: string;
  }) {
    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-ink-faint">{label}</label>
        <div className="relative">
          <input
            id={id}
            type={show ? "text" : "password"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder ?? "••••••••"}
            className="w-full rounded-xl border border-sky-soft/40 bg-white/70 px-4 py-3 pr-11 text-sm text-ink placeholder-ink-faint outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/20"
          />
          <button type="button" onClick={onToggle} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink-soft">
            {show ? <LuEyeOff className="h-4 w-4" /> : <LuEye className="h-4 w-4" />}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-extrabold text-ink">Profile</h1>
        <p className="mt-1 text-sm text-ink-soft">Update your admin username and password</p>
      </div>

      {/* Current info card */}
      <div className="mb-6 flex items-center gap-4 rounded-2xl bg-white/80 px-6 py-5 shadow-[0_4px_16px_rgba(26,143,196,0.1)] ring-1 ring-white/80">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky/10">
          <LuUser className="h-6 w-6 text-sky-deep" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Logged in as</p>
          <p className="font-display text-lg font-bold text-ink">{currentUsername || "—"}</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSave} className="rounded-3xl bg-white/80 p-6 shadow-[0_8px_32px_rgba(26,143,196,0.14)] ring-1 ring-white/80">
        <div className="mb-5 flex items-center gap-2">
          <LuLock className="h-4 w-4 text-ink-faint" />
          <p className="font-display text-sm font-bold text-ink">Change Credentials</p>
        </div>

        <div className="flex flex-col gap-4">
          {/* New username */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-username" className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
              New Username <span className="normal-case text-ink-faint">(leave blank to keep current)</span>
            </label>
            <input
              id="new-username"
              type="text"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              placeholder={currentUsername}
              className="rounded-xl border border-sky-soft/40 bg-white/70 px-4 py-3 text-sm text-ink placeholder-ink-faint outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/20"
            />
          </div>

          <PasswordField
            id="new-password" label="New Password (leave blank to keep current)"
            value={newPassword} onChange={setNewPassword}
            show={showNew} onToggle={() => setShowNew((v) => !v)}
            placeholder="New password"
          />

          {newPassword && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirm-password" className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Confirm New Password</label>
              <input
                id="confirm-password"
                type={showNew ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat new password"
                className="rounded-xl border border-sky-soft/40 bg-white/70 px-4 py-3 text-sm text-ink placeholder-ink-faint outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/20"
              />
            </div>
          )}

          <div className="border-t border-sky-soft/20 pt-4">
            <PasswordField
              id="current-password" label="Current Password (required to save)"
              value={currentPassword} onChange={setCurrentPassword}
              show={showCurrent} onToggle={() => setShowCurrent((v) => !v)}
            />
          </div>
        </div>

        {error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600">{error}</p>
        )}
        {success && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-medium text-green-700">
            <LuCircleCheck className="h-4 w-4" />
            Credentials updated successfully.
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky to-sky-deep py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-sky/30 transition hover:brightness-110 disabled:opacity-60"
        >
          {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}
          {loading ? "Saving…" : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
