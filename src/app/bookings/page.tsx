"use client";

import Link from "next/link";
import Image from "next/image";
import { LuMapPin, LuShieldCheck } from "react-icons/lu";

export default function BranchSelectorPage() {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-auto bg-ivory-deep">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-soft/40 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-pink-soft/50 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky/5 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm px-4">
        {/* Logo + branding */}
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <div className="rounded-2xl bg-white/80 px-6 py-4 shadow-md ring-1 ring-white/80 backdrop-blur-md">
            <Image
              src="/logo.png"
              alt="Chaitanya Dental Care"
              width={1983}
              height={793}
              className="h-14 w-auto max-w-[200px] object-contain"
              priority
            />
          </div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-sm text-ink-soft">Select your branch to sign in</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky/10 px-3 py-1 text-[11px] font-semibold text-sky-deep">
              <LuShieldCheck className="h-3 w-3" />
              Staff Portal — Authorised Access Only
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {[
            { href: "/bookings/tadigadapa",    label: "Branch 01", name: "Tadigadapa – Poranki",  addr: "Panchumarthi Complex, Tadigadapa, Poranki" },
            { href: "/bookings/gurunakcolony", label: "Branch 02", name: "Guru Nanak Colony",     addr: "Road No. 2, Guru Nanak Colony, Vijayawada" },
          ].map((b) => (
            <Link
              key={b.href}
              href={b.href}
              className="group flex items-center gap-4 rounded-[1.75rem] bg-white/80 p-5 shadow-[0_8px_32px_rgba(26,143,196,0.14)] ring-1 ring-white/80 backdrop-blur-md transition hover:shadow-[0_12px_40px_rgba(26,143,196,0.22)] hover:ring-sky/30"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky/10 transition group-hover:bg-sky/20">
                <LuMapPin className="h-5 w-5 text-sky-deep" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-widest text-sky-deep">{b.label}</p>
                <p className="font-display text-base font-bold text-ink">{b.name}</p>
                <p className="truncate text-xs text-ink-soft">{b.addr}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center gap-1.5">
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-ink-faint/40 to-transparent" />
          <p className="text-center text-xs text-ink-faint">
            © {new Date().getFullYear()} Chaitanya Dental Care &mdash; Staff Only
          </p>
        </div>
      </div>
    </div>
  );
}
