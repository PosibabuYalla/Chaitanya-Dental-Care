"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LuChevronLeft, LuChevronRight, LuCalendarDays, LuTrendingUp, LuAward } from "react-icons/lu";

const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

interface MonthData { month: number; count: number; }
interface ReportData {
  months: MonthData[];
  total: number;
  thisMonthCount: number;
  busiest: MonthData;
  years: number[];
}

/* ── Bar Chart ───────────────────────────────────────────────── */
function BarChart({ data, year }: { data: MonthData[]; year: number }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const maxCount = Math.max(...data.map((d) => d.count), 1);
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  // SVG dimensions
  const PL = 36, PR = 12, PT = 20, PB = 36;
  const chartH = 200;
  const barW = 28, gap = 10;
  const totalW = PL + (barW + gap) * 12 - gap + PR;
  const totalH = PT + chartH + PB;

  const gridFracs = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="relative w-full overflow-x-auto" ref={containerRef}>
      <svg
        viewBox={`0 0 ${totalW} ${totalH}`}
        className="w-full min-w-[480px]"
        onMouseLeave={() => setHovered(null)}
        aria-label={`Monthly appointments for ${year}`}
        role="img"
      >
        {/* Grid lines + Y labels */}
        {gridFracs.map((f) => {
          const y = PT + chartH - f * chartH;
          const val = Math.round(f * maxCount);
          return (
            <g key={f}>
              <line x1={PL} y1={y} x2={totalW - PR} y2={y}
                stroke={f === 0 ? "#a8d8f0" : "#d6eef9"} strokeWidth={f === 0 ? 1.5 : 1}
                strokeDasharray={f === 0 ? undefined : "3 3"} />
              <text x={PL - 6} y={y + 4} textAnchor="end" fontSize={9} fill="#6aaec8">{val}</text>
            </g>
          );
        })}

        {/* Bars */}
        {data.map((d, i) => {
          const barH = (d.count / maxCount) * chartH;
          const x = PL + i * (barW + gap);
          const y = PT + chartH - barH;
          const isCurrent = year === currentYear && d.month === currentMonth;
          const isHovered = hovered === d.month;
          const fill = isCurrent ? "#1a8fc4" : "#38b6e8";

          return (
            <g key={d.month}>
              {/* Invisible hit target */}
              <rect x={x} y={PT} width={barW} height={chartH} fill="transparent"
                onMouseEnter={() => setHovered(d.month)}
                style={{ cursor: "default" }}
              />

              {/* Hover highlight column */}
              {isHovered && (
                <rect x={x} y={PT} width={barW} height={chartH}
                  fill="#38b6e8" fillOpacity={0.08} rx={4} />
              )}

              {/* Bar */}
              {d.count > 0 && (
                <rect x={x} y={y} width={barW} height={barH}
                  fill={fill} fillOpacity={isHovered ? 1 : 0.88}
                  rx={4} ry={4} />
              )}

              {/* Count label on bar */}
              {d.count > 0 && barH >= 18 && (
                <text x={x + barW / 2} y={y + 13} textAnchor="middle"
                  fontSize={9} fontWeight="700" fill="white">{d.count}</text>
              )}

              {/* Month label */}
              <text x={x + barW / 2} y={PT + chartH + 20} textAnchor="middle"
                fontSize={9.5}
                fill={isCurrent ? "#1a8fc4" : "#6aaec8"}
                fontWeight={isCurrent ? "700" : "400"}>
                {MONTH_SHORT[d.month - 1]}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Tooltip */}
      {hovered !== null && (() => {
        const d = data[hovered - 1];
        const i = hovered - 1;
        const pct = (PL + i * (barW + gap) + barW / 2) / totalW * 100;
        return (
          <div
            className="pointer-events-none absolute top-2 -translate-x-1/2 rounded-xl bg-ink px-3 py-2 text-xs text-white shadow-lg"
            style={{ left: `${pct}%` }}
          >
            <p className="font-semibold">{MONTH_FULL[hovered - 1]} {year}</p>
            <p className="text-white/70">{d.count} appointment{d.count !== 1 ? "s" : ""}</p>
          </div>
        );
      })()}
    </div>
  );
}

/* ── Page ───────────────────────────────────────────────────── */
export default function ReportsPage() {
  const router = useRouter();
  const [year, setYear] = useState(new Date().getFullYear());
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReport = useCallback(async (y: number) => {
    const token = sessionStorage.getItem("admin_token");
    if (!token) { router.replace("/bookings"); return; }
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/reports?year=${y}`, {
        headers: { "x-admin-token": token },
      });
      if (res.status === 401) { sessionStorage.removeItem("admin_token"); router.replace("/bookings"); return; }
      const json = await res.json();
      setData(json);
    } catch {
      setError("Failed to load report.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => { fetchReport(year); }, [fetchReport, year]);

  const minYear = data?.years?.[0] ?? year;
  const maxYear = new Date().getFullYear();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-ink">Reports</h1>
          <p className="mt-1 text-sm text-ink-soft">Appointment trends over time</p>
        </div>

        {/* Year switcher */}
        <div className="flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-2.5 shadow-[0_4px_16px_rgba(26,143,196,0.1)] ring-1 ring-white/80">
          <button
            onClick={() => setYear((y) => Math.max(minYear, y - 1))}
            disabled={year <= minYear}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-soft transition hover:bg-sky/10 hover:text-sky-deep disabled:opacity-30"
            aria-label="Previous year"
          >
            <LuChevronLeft className="h-4 w-4" />
          </button>
          <span className="w-12 text-center font-display text-base font-bold text-ink">{year}</span>
          <button
            onClick={() => setYear((y) => Math.min(maxYear, y + 1))}
            disabled={year >= maxYear}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-soft transition hover:bg-sky/10 hover:text-sky-deep disabled:opacity-30"
            aria-label="Next year"
          >
            <LuChevronRight className="h-4 w-4" />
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
      ) : data ? (
        <>
          {/* Stat tiles */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                label: `Total in ${year}`,
                value: data.total,
                sub: "appointments",
                icon: LuCalendarDays,
                color: "text-sky-deep",
                bg: "bg-sky/10",
              },
              {
                label: "This Month",
                value: data.thisMonthCount,
                sub: MONTH_FULL[new Date().getMonth()],
                icon: LuTrendingUp,
                color: "text-coral-deep",
                bg: "bg-coral-soft/30",
              },
              {
                label: "Busiest Month",
                value: data.busiest.count,
                sub: data.busiest.count > 0 ? MONTH_FULL[data.busiest.month - 1] : "—",
                icon: LuAward,
                color: "text-sky-deep",
                bg: "bg-lavender/40",
              },
            ].map(({ label, value, sub, icon: Icon, color, bg }) => (
              <div
                key={label}
                className="rounded-2xl bg-white/80 px-6 py-5 shadow-[0_8px_32px_rgba(26,143,196,0.14)] ring-1 ring-white/80"
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${bg}`}>
                    <Icon className={`h-5 w-5 ${color}`} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">{label}</p>
                    <p className="font-display text-2xl font-extrabold text-ink">{value}</p>
                    <p className="text-xs text-ink-soft">{sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chart card */}
          <div className="rounded-3xl bg-white/80 p-6 shadow-[0_8px_32px_rgba(26,143,196,0.14)] ring-1 ring-white/80">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="font-display text-base font-bold text-ink">Monthly Appointments — {year}</p>
                <p className="text-xs text-ink-faint">Hover over a bar to see the count</p>
              </div>
              {year === new Date().getFullYear() && (
                <span className="rounded-full bg-sky/10 px-3 py-1 text-xs font-semibold text-sky-deep">
                  Current year
                </span>
              )}
            </div>
            <BarChart data={data.months} year={year} />
          </div>

          {/* Monthly breakdown table */}
          <div className="mt-6 rounded-3xl bg-white/80 p-6 shadow-[0_8px_32px_rgba(26,143,196,0.14)] ring-1 ring-white/80">
            <p className="mb-4 font-display text-base font-bold text-ink">Month-by-Month Breakdown</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {data.months.map((m) => {
                const isCurrent =
                  year === new Date().getFullYear() && m.month === new Date().getMonth() + 1;
                return (
                  <div
                    key={m.month}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 ${
                      isCurrent ? "bg-sky/10 ring-1 ring-sky/30" : "bg-ivory-deep/50"
                    }`}
                  >
                    <span className={`text-sm font-semibold ${isCurrent ? "text-sky-deep" : "text-ink-soft"}`}>
                      {MONTH_SHORT[m.month - 1]}
                    </span>
                    <span className={`font-display text-base font-bold ${isCurrent ? "text-sky-deep" : "text-ink"}`}>
                      {m.count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
