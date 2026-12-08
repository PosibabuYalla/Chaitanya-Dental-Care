"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { LuPhone, LuSearch, LuCalendarDays, LuMapPin, LuUser, LuClock, LuX, LuStethoscope, LuCheck, LuTrash2, LuDownload } from "react-icons/lu";

interface Appointment {
  _id: string;
  name: string;
  village: string;
  phone: string;
  purpose: string;
  status: string;
  createdAt: string;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

export default function AppointmentsPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const fetchAppointments = useCallback(async () => {
    const token = sessionStorage.getItem("admin_token");
    if (!token) { router.replace("/bookings"); return; }
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set("search", debouncedSearch);
      else if (dateFilter) params.set("date", dateFilter);
      else params.set("all", "true");

      const res = await fetch(`/api/appointments?${params}`, {
        headers: { "x-admin-token": token },
      });
      if (res.status === 401) { sessionStorage.removeItem("admin_token"); router.replace("/bookings"); return; }
      const data = await res.json();
      setAppointments(data.appointments ?? []);
    } catch {
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  }, [router, debouncedSearch, dateFilter]);

  useEffect(() => { fetchAppointments(); }, [fetchAppointments]);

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

  function exportCSV() {
    const rows = [
      ["Name", "Village", "Phone", "Purpose", "Status", "Date", "Time"],
      ...appointments.map((a) => [
        a.name, a.village, a.phone, a.purpose || "", a.status || "pending",
        formatDate(a.createdAt), formatTime(a.createdAt),
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `appointments-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function clearFilters() {
    setSearch("");
    setDateFilter("");
  }

  const hasFilters = !!search || !!dateFilter;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
    {deleteId && (
      <ConfirmDialog
        message="This appointment will be permanently removed."
        onConfirm={() => deleteAppt(deleteId)}
        onCancel={() => setDeleteId(null)}
      />
    )}
      {/* Title */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-ink">All Appointments</h1>
          <p className="mt-1 text-sm text-ink-soft">Search or filter bookings by date</p>
        </div>
        <button
          onClick={exportCSV}
          disabled={appointments.length === 0}
          className="flex items-center gap-2 rounded-xl border border-sky-soft/40 bg-white/80 px-4 py-2.5 text-sm font-semibold text-ink-soft transition hover:border-sky hover:text-sky-deep disabled:opacity-40"
        >
          <LuDownload className="h-4 w-4" /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <LuSearch className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setDateFilter(""); }}
            placeholder="Search by name, phone or village…"
            className="w-full rounded-xl border border-sky-soft/40 bg-white/80 py-3 pl-10 pr-4 text-sm text-ink placeholder-ink-faint outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/20"
          />
        </div>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => { setDateFilter(e.target.value); setSearch(""); }}
          className="rounded-xl border border-sky-soft/40 bg-white/80 px-4 py-3 text-sm text-ink outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/20"
        />
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 rounded-xl border border-sky-soft/40 bg-white/80 px-4 py-3 text-sm font-semibold text-ink-soft transition hover:border-sky hover:text-ink"
          >
            <LuX className="h-4 w-4" /> Clear
          </button>
        )}
      </div>

      {!loading && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-faint">
          {appointments.length} result{appointments.length !== 1 ? "s" : ""}
          {hasFilters ? " (filtered)" : " total"}
        </p>
      )}

      {error && (
        <div className="mb-4 rounded-2xl bg-red-50 px-5 py-3 text-sm font-medium text-red-600">{error}</div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-soft border-t-sky" />
        </div>
      ) : appointments.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-white/60 py-20 ring-1 ring-white/80">
          <LuCalendarDays className="h-10 w-10 text-sky-soft" />
          <p className="font-display text-lg font-bold text-ink">No appointments found</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {appointments.map((appt) => (
            <div
              key={appt._id}
              className={`flex flex-col gap-4 rounded-2xl px-6 py-5 ring-1 transition sm:flex-row sm:items-center sm:justify-between ${appt.status === "called" ? "bg-green-50/80 ring-green-200/60" : "bg-white/80 ring-white/80 shadow-[0_4px_16px_rgba(26,143,196,0.1)] hover:shadow-[0_8px_32px_rgba(26,143,196,0.18)]"}`}
            >
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <div className="flex items-center gap-2">
                  <LuUser className="h-3.5 w-3.5 text-ink-faint" />
                  <span className="font-display text-sm font-bold text-ink">{appt.name}</span>
                  {appt.status === "called" && (
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">Called</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <LuMapPin className="h-3.5 w-3.5 text-ink-faint" />
                  <span className="text-sm text-ink-soft">{appt.village}</span>
                </div>
                <div className="flex items-center gap-2">
                  <LuPhone className="h-3.5 w-3.5 text-ink-faint" />
                  <span className="text-sm text-ink-soft">{appt.phone}</span>
                </div>
                {appt.purpose && (
                  <div className="flex items-center gap-2">
                    <LuStethoscope className="h-3.5 w-3.5 text-ink-faint" />
                    <span className="text-sm text-ink-soft">{appt.purpose}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <LuClock className="h-3.5 w-3.5 text-ink-faint" />
                  <span className="text-xs text-ink-faint">
                    {formatDate(appt.createdAt)} · {formatTime(appt.createdAt)}
                  </span>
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
  );
}
