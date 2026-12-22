"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LuLayoutDashboard,
  LuCalendarDays,
  LuChartBar,
  LuLogOut,
  LuMenu,
  LuUser,
  LuMapPin,
} from "react-icons/lu";
import { cn } from "@/lib/utils";
import { BRANCH_LABELS, type Branch } from "@/lib/adminAuth";

const NAV = [
  { href: "/bookings/dashboard",    label: "Dashboard",    icon: LuLayoutDashboard },
  { href: "/bookings/appointments", label: "Appointments", icon: LuCalendarDays },
  { href: "/bookings/reports",      label: "Reports",      icon: LuChartBar },
  { href: "/bookings/profile",      label: "Profile",      icon: LuUser },
];

function LogoutDialog({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-ink/30 backdrop-blur-sm">
      <div className="mx-4 w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50">
          <LuLogOut className="h-6 w-6 text-red-500" />
        </div>
        <h2 className="font-display text-lg font-bold text-ink">Sign out?</h2>
        <p className="mt-1 text-sm text-ink-soft">You&apos;ll need to enter your credentials again to access the admin panel.</p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-sky-soft/50 py-2.5 text-sm font-semibold text-ink-soft transition hover:bg-sky/5 hover:text-ink"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            Yes, Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [branch, setBranch] = useState<Branch | null>(null);

  useEffect(() => {
    if (!sessionStorage.getItem("admin_token")) {
      router.replace("/bookings");
      return;
    }
    const b = sessionStorage.getItem("admin_branch") as Branch | null;
    if (b === "tadigadapa" || b === "gurunakcolony") setBranch(b);
  }, [router]);

  function logout() {
    const b = sessionStorage.getItem("admin_branch");
    sessionStorage.removeItem("admin_token");
    sessionStorage.removeItem("admin_branch");
    if (b === "tadigadapa") router.replace("/bookings/tadigadapa");
    else if (b === "gurunakcolony") router.replace("/bookings/gurunakcolony");
    else router.replace("/bookings");
  }

  const branchInfo = branch ? BRANCH_LABELS[branch] : null;

  return (
    <div className="fixed inset-0 z-[200] flex bg-ivory-deep">
      {/* ── Sidebar ── */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-20 flex w-60 flex-col border-r border-sky-soft/20 bg-white/95 backdrop-blur-md transition-transform duration-300 lg:relative lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Logo */}
        <div className="flex flex-col border-b border-sky-soft/20 px-5 py-4 gap-2">
          <Image
            src="/logo.png"
            alt="Chaitanya Dental"
            width={1983}
            height={793}
            sizes="180px"
            className="h-16 w-auto max-w-[230px] object-contain object-left"
            priority
          />
          {branchInfo && (
            <div className="flex items-center gap-1.5 rounded-lg bg-sky/8 px-2.5 py-1.5">
              <LuMapPin className="h-3 w-3 shrink-0 text-sky-deep" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wide text-sky-deep leading-none">{branchInfo.label}</p>
                <p className="truncate text-[11px] font-semibold text-ink leading-snug mt-0.5">{branchInfo.short}</p>
              </div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="flex flex-col gap-0.5">
            {NAV.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all",
                    active ? "bg-sky/10 text-sky-deep" : "text-ink-soft hover:bg-sky/5 hover:text-ink",
                  )}
                >
                  <Icon className={cn("h-4 w-4 shrink-0", active ? "text-sky-deep" : "text-ink-faint group-hover:text-ink-soft")} />
                  {label}
                  {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-sky-deep" />}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Logout */}
        <div className="border-t border-sky-soft/20 p-3">
          <button
            onClick={() => setShowLogout(true)}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-soft transition hover:bg-red-50 hover:text-red-500"
          >
            <LuLogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {open && (
        <div className="fixed inset-0 z-10 bg-ink/20 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />
      )}

      {/* ── Main area ── */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile top bar */}
        <header className="flex items-center justify-between border-b border-sky-soft/20 bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden">
          <button onClick={() => setOpen(true)} className="rounded-lg p-1.5 text-ink-soft hover:bg-sky/10" aria-label="Open sidebar">
            <LuMenu className="h-5 w-5" />
          </button>
          <Image src="/logo.png" alt="Chaitanya Dental" width={1983} height={793} sizes="120px" className="h-8 w-auto max-w-[140px] object-contain" />
          <button onClick={() => setShowLogout(true)} className="rounded-lg p-1.5 text-ink-soft hover:bg-red-50 hover:text-red-500" aria-label="Logout">
            <LuLogOut className="h-5 w-5" />
          </button>
        </header>

        {/* Desktop top bar */}
        <header className="hidden items-center justify-between border-b border-sky-soft/20 bg-white/80 px-6 py-3 backdrop-blur-md lg:flex">
          <div className="flex items-center gap-3">
            <p className="font-display text-sm font-bold text-ink">
              {NAV.find((n) => n.href === pathname)?.label ?? "Admin"}
            </p>
            {branchInfo && (
              <span className="rounded-full bg-sky/10 px-2.5 py-0.5 text-xs font-semibold text-sky-deep">
                {branchInfo.name}
              </span>
            )}
          </div>
          <button
            onClick={() => setShowLogout(true)}
            className="flex items-center gap-2 rounded-full border border-sky-soft/40 px-4 py-2 text-xs font-semibold text-ink-soft transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
          >
            <LuLogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Logout confirmation */}
      {showLogout && (
        <LogoutDialog onConfirm={logout} onCancel={() => setShowLogout(false)} />
      )}
    </div>
  );
}
