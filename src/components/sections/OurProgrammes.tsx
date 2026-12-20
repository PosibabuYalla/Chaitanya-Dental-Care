"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { LuArrowRight, LuUsers, LuCheck } from "react-icons/lu";
import abhiramPhoto from "@/components/gallery/doctors/dr-abhiram.png";
import samataPhoto from "@/components/gallery/doctors/dr-samata-avula.jpeg";
import chaitanyaPhoto from "@/components/gallery/doctors/dr-chaitanya.jpeg";
import sainathPhoto from "@/components/gallery/doctors/dr-sainath.jpeg";

/* ─── data ───────────────────────────────────────────────────────────── */
const programmes = [
  {
    id: "orthodontics",
    num: "01",
    badge: "Orthodontics Programme",
    title: "Smile Correction & Alignment",
    tagline: "Dedicated care, with its own team.",
    description:
      "Led by specialist orthodontists, every treatment is precisely tailored — from metal braces to Invisalign, with no handoffs and consistent follow-up.",
    features: [
      "Metal & Ceramic Braces",
      "Invisalign Clear Aligners",
      "Jaw Correction & Orthopaedics",
      "Interceptive Orthodontics",
    ],
    team: [
      { name: "Dr. Dhanyabhiram Kamireddy", role: "Lead Orthodontist", photo: abhiramPhoto },
      { name: "Dr. Samata Avula", role: "Orthodontist", photo: samataPhoto },
    ],
    href: "/services/orthodontics",
    /* gradient bg for the card */
    cardGrad: "from-sky-50 via-blue-50 to-cyan-50",
    /* accent colour for badge, number, chips */
    accentBg: "bg-sky/15",
    accentText: "text-sky-deep",
    accentBadgeBg: "bg-sky text-white",
    checkBg: "bg-sky/20 text-sky-deep",
    btnBg: "bg-sky hover:bg-sky-deep shadow-sky/35",
    borderColor: "border-sky/20",
    numColor: "text-sky/15",
  },
  {
    id: "implants",
    num: "02",
    badge: "Implant & Restorative Programme",
    title: "Full-Mouth Restoration & Implants",
    tagline: "Dedicated care, with its own team.",
    description:
      "Surgical expertise combined with in-house CAD/CAM crown milling — same-day prosthetics, precision planning, and long-term follow-up by a focused specialist team.",
    features: [
      "Single & Multiple Implants",
      "Full-Arch Rehabilitation",
      "In-House CAD/CAM Crowns",
      "Bone Grafting & Augmentation",
    ],
    team: [
      { name: "Dr. Krishna Chaitanya", role: "Implantologist & Lead Surgeon", photo: chaitanyaPhoto },
      { name: "Dr. Sai Nath Bhukya", role: "Associate Surgeon", photo: sainathPhoto },
    ],
    href: "/services/dental-implants",
    cardGrad: "from-emerald-50 via-teal-50 to-green-50",
    accentBg: "bg-emerald-100",
    accentText: "text-emerald-700",
    accentBadgeBg: "bg-emerald-500 text-white",
    checkBg: "bg-emerald-100 text-emerald-700",
    btnBg: "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-300/50",
    borderColor: "border-emerald-200/60",
    numColor: "text-emerald-500/15",
  },
];

/* ─── component ──────────────────────────────────────────────────────── */
export default function OurProgrammes() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      {/* subtle decorative blobs behind the section */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-sky/8 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col items-center gap-4 text-center"
        >
          <span className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-deep">
            Our Programmes
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Dedicated Care,{" "}
            <span className="text-sky">With Its Own Team</span>
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Specialist-led programmes designed around focused conditions — each with a dedicated clinical team, defined protocols, and consistent follow-up.
          </p>
        </motion.div>

        {/* ── Programme cards (2-col on desktop) ── */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {programmes.map((prog, i) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-3xl border ${prog.borderColor} bg-gradient-to-br ${prog.cardGrad} shadow-glass`}
            >
              {/* Large watermark number */}
              <span
                className={`pointer-events-none absolute -right-4 -top-4 select-none font-display text-[9rem] font-extrabold leading-none ${prog.numColor}`}
              >
                {prog.num}
              </span>

              <div className="relative flex flex-col gap-7 p-7 sm:p-9">

                {/* Top row: badge + number chip */}
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest ${prog.accentBadgeBg}`}>
                    {prog.badge}
                  </span>
                  <span className={`font-display text-sm font-extrabold ${prog.accentText} opacity-60`}>
                    {prog.num}
                  </span>
                </div>

                {/* Title + tagline */}
                <div>
                  <h3 className="font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                    {prog.title}
                  </h3>
                  <p className={`mt-2 text-sm font-semibold italic ${prog.accentText}`}>
                    {prog.tagline}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {prog.description}
                  </p>
                </div>

                {/* Feature chips */}
                <div className="flex flex-wrap gap-2">
                  {prog.features.map((f) => (
                    <span
                      key={f}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${prog.checkBg}`}
                    >
                      <LuCheck className="h-3 w-3 shrink-0" />
                      {f}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div className={`h-px w-full bg-gradient-to-r from-transparent via-current to-transparent ${prog.accentText} opacity-15`} />

                {/* Team */}
                <div>
                  <div className={`mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest ${prog.accentText}`}>
                    <LuUsers className="h-3.5 w-3.5" />
                    Dedicated Team
                  </div>
                  <div className="flex flex-col gap-3">
                    {prog.team.map((member) => (
                      <div key={member.name} className="flex items-center gap-3">
                        <div className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 ${prog.borderColor} shadow-glass-sm`}>
                          <Image
                            src={member.photo}
                            alt={member.name}
                            fill
                            sizes="44px"
                            placeholder="blur"
                            className="object-cover object-top"
                          />
                        </div>
                        <div>
                          <p className="font-display text-sm font-bold leading-tight text-ink">
                            {member.name}
                          </p>
                          <p className={`text-xs font-medium ${prog.accentText}`}>{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href={prog.href}
                  className={`inline-flex w-fit items-center gap-2 rounded-full px-6 py-2.5 font-display text-sm font-bold text-white shadow-lg transition-all hover:shadow-xl ${prog.btnBg}`}
                >
                  Explore Programme <LuArrowRight className="h-4 w-4" />
                </Link>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
