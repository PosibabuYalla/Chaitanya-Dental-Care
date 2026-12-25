"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  LuCalendarDays, LuArrowRight, LuUsers,
  LuStar, LuShield, LuMapPin, LuClock, LuNavigation,
} from "react-icons/lu";

/**
 * MP4 video pinned as a full-bleed background.
 * object-cover ensures it always fills the section at any viewport size.
 * HeroBg.png is the poster — shown instantly before the first video frame decodes.
 */
function VideoBackground() {
  return (
    <video
      src="/hero-video.mp4"
      poster="/HeroBg.png"
      autoPlay
      muted
      loop
      playsInline
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      style={{ zIndex: 1 }}
    />
  );
}

type HeroBranch = { name: string; address: string; phone: string; secondaryPhone?: string; hours: string; mapsUrl: string };

const branches: HeroBranch[] = [
  {
    name: "Tadigadapa – Poranki",
    address: "Panchumarthi Complex, Tadigadapa, Poranki",
    phone: "+91 86397 99150",
    secondaryPhone: "+91 94026 33333",
    hours: "9 AM – 8 PM",
    mapsUrl: "https://maps.google.com/?q=Chaitanya+Dental+Care+Tadigadapa+Poranki+Vijayawada",
  },
  {
    name: "Guru Nanak Colony",
    address: "Road No. 2, Guru Nanak Colony, Vijayawada",
    phone: "+91 94026 33333",
    secondaryPhone: "+91 86397 99150",
    hours: "9 AM – 8 PM",
    mapsUrl: "https://maps.app.goo.gl/onk3pcQqHYJUG1Mn9?g_st=aw",
  },
];

const stats = [
  { value: "10,000+", label: "Happy Patients",      icon: <LuUsers className="h-5 w-5 shrink-0 text-sky" /> },
  { value: "5.0 ★",   label: "Google Rating",       icon: <LuStar className="h-5 w-5 shrink-0 fill-amber-400 text-amber-400" /> },
  {
    value: "20+", label: "Dental Treatments",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
        <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 2 4C.5 6 1.5 9 3 11C4 12.5 5 14 5.5 16C6 18 6 20 7 21C7.5 21.5 8 21 8.5 20C9 19 9.5 17 10 16C10.5 15 11 14.5 12 14.5C13 14.5 13.5 15 14 16C14.5 17 15 19 15.5 20C16 21 16.5 21.5 17 21C18 20 18 18 18.5 16C19 14 20 12.5 21 11C22.5 9 23.5 6 22 4C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z" fill="#38b6e8" />
      </svg>
    ),
  },
  { value: "20+", label: "Years of Experience", icon: <LuShield className="h-5 w-5 shrink-0 text-sky" /> },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16 sm:pt-20">

      {/* ── Background video ────────────────────────────────────────── */}
      <VideoBackground />

      {/* Gradient overlay — left opaque for text, right transparent for video */}
      {/* Mobile: solid white so text is readable over the video at any width */}
      <div
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{ background: "rgba(255,255,255,0.93)", zIndex: 2 }}
      />
      {/* Desktop: fade right so video shows through on the right half */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(to right, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.93) 28%, rgba(255,255,255,0.75) 48%, rgba(255,255,255,0.30) 70%, rgba(255,255,255,0.10) 100%)",
          zIndex: 2,
        }}
      />

      {/* ── Page content ───────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-0 pt-8 sm:px-8 sm:pt-12 lg:px-12 lg:pt-14">
        <div className="flex flex-1 flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">

          {/* LEFT — text + CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-5 sm:gap-6 lg:max-w-[52%]"
          >
            {/* 2-branch chip */}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky/25 bg-white/80 px-4 py-1.5 text-xs font-semibold text-sky-deep shadow-sm backdrop-blur-sm">
              <LuMapPin className="h-3.5 w-3.5" />
              Tadigadapa · Guru Nanak Colony
            </span>

            <h1 className="font-display text-[2rem] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[2.75rem] xl:text-[3.5rem]">
              Your Trusted{" "}
              <span className="text-sky">Dental Care</span>
              <br />
              in Vijayawada
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              Expert dentistry by experienced specialists — from routine checkups to advanced
              implants, orthodontics, and cosmetic treatments. Two branches in Vijayawada: Tadigadapa and Guru Nanak Colony.
            </p>

            {/* Hours */}
            <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-white/75 px-4 py-2.5 text-sm text-slate-600 shadow-sm backdrop-blur-sm">
              <LuClock className="h-4 w-4 shrink-0 text-sky" />
              <span>
                Mon–Sat{" "}
                <strong className="font-semibold text-ink">9 AM – 8 PM</strong>
                {" · "}
                Sun{" "}
                <strong className="font-semibold text-ink">10 AM – 2 PM</strong>
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/appointment"
                className="flex items-center justify-center gap-2 rounded-full bg-sky px-8 py-4 font-display text-sm font-bold text-white shadow-lg shadow-sky/35 transition-all hover:bg-sky-deep hover:shadow-xl hover:shadow-sky/40"
              >
                <LuCalendarDays className="h-4 w-4" />
                Book an Appointment
                <LuArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
                <a
                  href="tel:+918639799150"
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-sky/30 bg-white/80 px-7 py-4 font-display text-sm font-semibold text-sky-deep backdrop-blur-sm transition-all hover:border-sky/60 hover:bg-white/95"
                >
                  +91 86397 99150
                </a>
                <a
                  href="tel:+919402633333"
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-sky/30 bg-white/80 px-7 py-4 font-display text-sm font-semibold text-sky-deep backdrop-blur-sm transition-all hover:border-sky/60 hover:bg-white/95"
                >
                  +91 94026 33333
                </a>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
              {[
                { icon: <LuShield className="h-4 w-4 text-sky" />,                    label: "Expert Specialists" },
                { icon: <LuStar className="h-4 w-4 fill-amber-400 text-amber-400" />, label: "4.9★ Google Rating" },
                { icon: <LuUsers className="h-4 w-4 text-sky" />,                     label: "10,000+ Patients" },
              ].map((f) => (
                <span key={f.label} className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  {f.icon} {f.label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — two branch cards (desktop only) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:ml-auto lg:flex lg:flex-shrink-0 lg:flex-col lg:gap-4"
          >
            {branches.map((b, i) => (
              <motion.div
                key={b.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="w-72 rounded-2xl bg-white/90 p-5 shadow-xl ring-1 ring-black/5 backdrop-blur-sm"
              >
                {/* Header */}
                <div className="mb-3 flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky/10">
                    <LuMapPin className="h-4 w-4 text-sky" />
                  </span>
                  <div>
                    <p className="font-display text-[13px] font-bold text-ink">{b.name}</p>
                    <p className="mt-0.5 text-[12px] leading-snug text-slate-500">{b.address}</p>
                  </div>
                </div>

                {/* Info row */}
                <div className="mb-4 flex items-center gap-4 border-t border-slate-100 pt-3 text-[12px] text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <LuClock className="h-3.5 w-3.5 text-sky" />
                    {b.hours}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <LuStar className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    5.0 rated
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <a
                    href={b.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-sky px-3 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-sky-deep"
                  >
                    <LuNavigation className="h-3.5 w-3.5 shrink-0" />
                    Get Directions
                  </a>
                  <a
                    href={`tel:${b.phone.replace(/\s/g, "")}`}
                    className="flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-sky/25 bg-white px-3 py-2 text-[12px] font-semibold text-sky-deep transition-colors hover:border-sky/50"
                  >
                    Call Now
                  </a>
                </div>
                {"secondaryPhone" in b && b.secondaryPhone && (
                  <a
                    href={`tel:${b.secondaryPhone.replace(/\s/g, "")}`}
                    className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-500 hover:text-sky-deep"
                  >
                    Alt: {b.secondaryPhone}
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── Stats bar ──────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 pb-8 lg:mt-6"
        >
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-slate-200/60 shadow-md sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/92 px-5 py-5 backdrop-blur-sm">
                {s.icon}
                <div>
                  <div className="font-display text-xl font-extrabold text-ink">{s.value}</div>
                  <div className="text-xs font-medium text-slate-500">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
