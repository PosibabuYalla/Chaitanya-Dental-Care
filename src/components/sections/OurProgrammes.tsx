"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { LuArrowRight, LuUsers, LuCheck } from "react-icons/lu";
import abhiramPhoto from "@/components/gallery/doctors/dr-abhiram.png";
import samataPhoto from "@/components/gallery/doctors/dr-samata-avula.jpeg";
import chaitanyaPhoto from "@/components/gallery/doctors/dr-chaitanya.jpeg";
import sravaniPhoto from "@/components/gallery/doctors/dr-sravani.jpeg";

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
    bgImage: "/smile-correction.png",
    overlay: "from-sky-900/80 via-sky-800/70 to-sky-900/85",
    accentBadgeBg: "bg-white/20 text-white border border-white/30",
    checkBg: "bg-white/15 text-white border border-white/25",
    btnBg: "bg-white text-sky-deep hover:bg-sky-50 shadow-white/20",
    borderColor: "border-white/20",
    numColor: "text-white/10",
    accentText: "text-sky-100",
    taglineColor: "text-sky-200",
    teamLabelColor: "text-sky-200",
    roleColor: "text-sky-200",
    dividerColor: "via-white/20",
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
      { name: "Dr. Sravani Chodagudi", role: "Associate Surgeon", photo: sravaniPhoto },
    ],
    href: "/services/dental-implants",
    bgImage: "/full-mouth-restoration.png",
    overlay: "from-emerald-900/80 via-teal-800/70 to-emerald-900/85",
    accentBadgeBg: "bg-white/20 text-white border border-white/30",
    checkBg: "bg-white/15 text-white border border-white/25",
    btnBg: "bg-white text-emerald-700 hover:bg-emerald-50 shadow-white/20",
    borderColor: "border-white/20",
    numColor: "text-white/10",
    accentText: "text-emerald-100",
    taglineColor: "text-emerald-200",
    teamLabelColor: "text-emerald-200",
    roleColor: "text-emerald-200",
    dividerColor: "via-white/20",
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
              className="relative overflow-hidden rounded-3xl shadow-glass-lg"
            >
              {/* Background image */}
              <Image
                src={prog.bgImage}
                alt={prog.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center"
              />

              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${prog.overlay}`} />

              {/* Large watermark number */}
              <span
                className={`pointer-events-none absolute -right-4 -top-4 select-none font-display text-[9rem] font-extrabold leading-none ${prog.numColor}`}
              >
                {prog.num}
              </span>

              <div className="relative flex flex-col gap-7 p-7 sm:p-9">

                {/* Top row: badge + number chip */}
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest backdrop-blur-sm ${prog.accentBadgeBg}`}>
                    {prog.badge}
                  </span>
                  <span className="font-display text-sm font-extrabold text-white/40">
                    {prog.num}
                  </span>
                </div>

                {/* Title + tagline */}
                <div>
                  <h3 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    {prog.title}
                  </h3>
                  <p className={`mt-2 text-sm font-semibold italic ${prog.taglineColor}`}>
                    {prog.tagline}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                    {prog.description}
                  </p>
                </div>

                {/* Feature chips */}
                <div className="flex flex-wrap gap-2">
                  {prog.features.map((f) => (
                    <span
                      key={f}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm ${prog.checkBg}`}
                    >
                      <LuCheck className="h-3 w-3 shrink-0" />
                      {f}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div className={`h-px w-full bg-gradient-to-r from-transparent ${prog.dividerColor} to-transparent`} />

                {/* Team */}
                <div>
                  <div className={`mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest ${prog.teamLabelColor}`}>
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
                          <p className="font-display text-sm font-bold leading-tight text-white">
                            {member.name}
                          </p>
                          <p className={`text-xs font-medium ${prog.roleColor}`}>{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href={prog.href}
                  className={`inline-flex w-fit items-center gap-2 rounded-full px-6 py-2.5 font-display text-sm font-bold shadow-lg transition-all hover:shadow-xl ${prog.btnBg}`}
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
