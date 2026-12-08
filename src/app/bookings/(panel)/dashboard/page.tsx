"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { LuPhone, LuRefreshCw, LuCalendarDays, LuMapPin, LuUser, LuClock, LuStethoscope, LuCheck, LuTrash2 } from "react-icons/lu";
import PushNotificationSetup from "@/components/admin/PushNotificationSetup";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

interface Appointment {
  _id: string;
  name: string;
  village: string;
  phone: string;
  purpose: string;
  status: string;
  createdAt: string;
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

export default function DashboardPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchAppointments = useCallback(async (isRefresh = false) => {
    const token = sessionStorage.getItem("admin_token");
    if (!token) { router.replace("/bookings"); return; }
    if (isRefresh) setRefreshing(true); else setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/appointments", { headers: { "x-admin-token": token } });
      if (res.status === 401) { sessionStorage.removeItem("admin_token"); router.replace("/bookings"); return; }
      const data = await res.json();
      setAppointments(data.appointments ?? []);
    } catch {
      setError("Failed to load. Check your connection.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    fetchAppointments();
    // Poll every 30 seconds for new bookings
    const interval = setInterval(() => fetchAppointments(true), 30_000);
    // Also refetch when the tab becomes active again
    const onVisible = () => { if (document.visibilityState === "visible") fetchAppointments(true); };
    document.addEventListener("visibilitychange", onVisible);
    return () => { clearInterval(interval); document.removeEventListener("visibilitychange", onVisible); };
  }, [fetchAppointments]);

  async function markCalled(id: string) {
    const token = sessionStorage.getItem("admin_token");
    if (!token) return;
    await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({ status: "called" }),
    });
    setAppointments((prev) => prev.map((a) => a._id === id ? { ...a, status: "called" } : a));
  }

  async function deleteAppt(id: string) {
    const token = sessionStorage.getItem("admin_token");
    if (!token) return;
    await fetch(`/api/appointments/${id}`, {
      method: "DELETE",
      headers: { "x-admin-token": token },
    });
    setAppointments((prev) => prev.filter((a) => a._id !== id));
    setDeleteId(null);
  }

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div>
    {deleteId && (
      <ConfirmDialog
        message="This appointment will be permanently removed."
        onConfirm={() => deleteAppt(deleteId)}
        onCancel={() => setDeleteId(null)}
      />
    )}
    <PushNotificationSetup />
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Header row */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint">Today</p>
          <h1 className="font-display text-2xl font-extrabold text-ink">{today}</h1>
        </div>
        <div className="flex items-center gap-3">
          {/* Stat card */}
          <div className="rounded-2xl bg-white/80 px-6 py-4 shadow-[0_8px_32px_rgba(26,143,196,0.14)] ring-1 ring-white/80">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky/10">
                <LuCalendarDays className="h-5 w-5 text-sky-deep" />
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-ink">
                  {loading ? "—" : appointments.length}
                </p>
                <p className="text-xs text-ink-soft">Today&apos;s Bookings</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => fetchAppointments(true)}
            disabled={refreshing}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-soft/50 text-ink-soft transition hover:border-sky hover:text-sky-deep disabled:opacity-50"
            aria-label="Refresh"
          >
            <LuRefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl bg-red-50 px-5 py-3 text-sm font-medium text-red-600">{error}</div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-soft border-t-sky" />
        </div>
      ) : appointments.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl bg-white/60 py-20 ring-1 ring-white/80">
          <LuCalendarDays className="h-10 w-10 text-sky-soft" />
          <p className="font-display text-lg font-bold text-ink">No bookings today</p>
          <p className="text-sm text-ink-soft">New appointments will appear here as they come in.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {appointments.map((appt, i) => (
            <div
              key={appt._id}
              className={`flex flex-col gap-4 rounded-2xl px-6 py-5 ring-1 transition sm:flex-row sm:items-center sm:justify-between ${appt.status === "called" ? "bg-green-50/80 ring-green-200/60" : "bg-white/80 ring-white/80 shadow-[0_4px_16px_rgba(26,143,196,0.1)] hover:shadow-[0_8px_32px_rgba(26,143,196,0.18)]"}`}
            >
              <div className="flex items-start gap-4 sm:items-center">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky/10 font-display text-sm font-bold text-sky-deep">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <LuUser className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                    <span className="font-display text-base font-bold text-ink">{appt.name}</span>
                    {appt.status === "called" && (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">Called</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <LuMapPin className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                    <span className="text-sm text-ink-soft">{appt.village}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <LuPhone className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                    <span className="text-sm text-ink-soft">{appt.phone}</span>
                  </div>
                  {appt.purpose && (
                    <div className="flex items-center gap-2">
                      <LuStethoscope className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                      <span className="text-sm text-ink-soft">{appt.purpose}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <LuClock className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                    <span className="text-xs text-ink-faint">Booked at {formatTime(appt.createdAt)}</span>
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 sm:self-center">
                <a
                  href={`tel:${appt.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-sky to-sky-deep px-5 py-2.5 font-display text-sm font-semibold text-white shadow-md shadow-sky/30 transition hover:brightness-110 active:scale-95"
                >
                  <LuPhone className="h-4 w-4" />
                  Call
                </a>
                {appt.status !== "called" && (
                  <button
                    onClick={() => markCalled(appt._id)}
                    title="Mark as Called"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-green-200 bg-green-50 text-green-600 transition hover:bg-green-100"
                  >
                    <LuCheck className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={() => setDeleteId(appt._id)}
                  title="Delete"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-500 transition hover:bg-red-100"
                >
                  <LuTrash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </div>
  );
}
