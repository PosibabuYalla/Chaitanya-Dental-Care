"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { LuArrowRight, LuShield, LuGem, LuUsers, LuHeart, LuStar } from "react-icons/lu";
import treatingPhoto from "@/components/gallery/Doctor-treating-new.jpg";

/* ─── tooth SVG helper ─────────────────────────────────────────────── */
function ToothIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 2 4C0.5 6 1.5 9 3 11C4 12.5 5 14 5.5 16C6 18 6 20 7 21C7.5 21.5 8 21 8.5 20C9 19 9.5 17 10 16C10.5 15 11 14.5 12 14.5C13 14.5 13.5 15 14 16C14.5 17 15 19 15.5 20C16 21 16.5 21.5 17 21C18 20 18 18 18.5 16C19 14 20 12.5 21 11C22.5 9 23.5 6 22 4C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ─── service data ──────────────────────────────────────────────────── */
const services = [
  {
    slug: "preventive-dentistry",
    category: "General",
    name: "General & Preventive Care",
    desc: "Checkups, cleaning, fillings and cavity treatment.",
    icon: <ToothIcon />,
    color: "bg-sky/15 text-sky-deep",
  },
  {
    slug: "cosmetic-dentistry",
    category: "Aesthetic",
    name: "Cosmetic Dentistry",
    desc: "Smile makeover, whitening and aesthetic restorations.",
    icon: <LuStar className="h-5 w-5" />,
    color: "bg-amber-50 text-amber-600",
  },
  {
    slug: "dental-implants",
    category: "Restorative",
    name: "Dental Implants",
    desc: "Permanent tooth replacement with a natural look.",
    icon: <LuShield className="h-5 w-5" />,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    slug: "root-canal-treatment",
    category: "Restorative",
    name: "Root Canal Treatment",
    desc: "Painless therapy to save your natural teeth.",
    icon: <ToothIcon />,
    color: "bg-rose-50 text-rose-500",
  },
  {
    slug: "orthodontics",
    category: "Orthodontics",
    name: "Orthodontics & Aligners",
    desc: "Braces and clear aligners for a perfect smile.",
    icon: <LuGem className="h-5 w-5" />,
    color: "bg-violet-50 text-violet-500",
  },
  {
    slug: "pediatric-dentistry",
    category: "Paediatric",
    name: "Children's Dental Care",
    desc: "Gentle, friendly care for your child's healthy smile.",
    icon: <LuHeart className="h-5 w-5" />,
    color: "bg-pink-50 text-pink-500",
  },
];

/* ─── trust strip ───────────────────────────────────────────────────── */
const trustItems = [
  { icon: <LuShield className="h-4 w-4 text-sky" />, label: "Safe & Painless" },
  { icon: <LuGem className="h-4 w-4 text-sky" />, label: "Advanced Technology" },
  { icon: <LuUsers className="h-4 w-4 text-sky" />, label: "Expert Dental Team" },
  { icon: <ToothIcon className="h-4 w-4 text-sky" />, label: "Personalised Plans" },
  { icon: <LuHeart className="h-4 w-4 text-sky" />, label: "Patient-First Care" },
];

/* ─── component ─────────────────────────────────────────────────────── */
export default function ServicesOrbit() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* ── 2-col: photo | content ── */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[420px_1fr] lg:gap-16">

          {/* LEFT — tall photo + floating glass badge */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              className="relative w-full overflow-hidden rounded-3xl shadow-glass-lg"
              style={{ aspectRatio: "4/5" }}
            >
              <Image
                src={treatingPhoto}
                alt="Expert dental care at Chaitanya Dental Care"
                fill
                priority
                quality={75}
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover object-center"
              />
              {/* subtle bottom gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-sky-deep/60 via-transparent to-transparent" />
            </div>

            {/* Floating glass badge */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass glass-highlight absolute -bottom-5 left-6 flex items-center gap-3 px-4 py-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky text-white shadow">
                <ToothIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-ink leading-tight">Expert Dental Care</p>
                <p className="text-xs text-ink-soft">Brighter Smiles Every Day</p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT — heading + 2×3 service grid */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-7 pt-6 lg:pt-0"
          >
            {/* kicker */}
            <span className="glass-pill inline-flex w-fit items-center gap-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-deep">
              Our Services
            </span>

            {/* heading */}
            <div>
              <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
                Comprehensive{" "}
                <span className="text-sky">Dental Services</span>
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
                We offer a wide range of dental services tailored to your needs — from routine checkups to advanced treatments, all under one roof.
              </p>
            </div>

            {/* 2×3 service grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {services.map((s, i) => (
                <motion.div
                  key={s.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={`/services/${s.slug}`} className="group block">
                    <div className="flex items-start gap-3 rounded-2xl glass-sm glass-highlight px-4 py-3.5 transition-all hover:shadow-glass">
                      {/* icon */}
                      <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${s.color}`}>
                        {s.icon}
                      </div>
                      {/* text */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-faint">
                          {s.category}
                        </p>
                        <p className="mt-0.5 font-display text-sm font-bold text-ink leading-snug">
                          {s.name}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-500 line-clamp-1">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-sky px-7 py-3 font-display text-sm font-bold text-white shadow-lg shadow-sky/30 transition-all hover:bg-sky-deep hover:shadow-xl"
            >
              Explore All Treatments <LuArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {/* ── Trust strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 overflow-hidden rounded-2xl glass-sm"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 px-6 py-5">
            {trustItems.map((t) => (
              <div key={t.label} className="flex items-center gap-2">
                {t.icon}
                <span className="text-sm font-semibold text-ink">{t.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
