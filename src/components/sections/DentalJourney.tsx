"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuCalendarDays } from "react-icons/lu";
import { journeySteps } from "@/lib/data/site";
import smilingPatientsPhoto from "@/components/gallery/Path_healthier_smile.png";

const stepEmojis = ["📅", "🖥️", "📋", "🦷", "🛡️", "✨"];

export default function DentalJourney() {
  return (
    <section
      className="relative overflow-hidden py-16 sm:py-24"
      style={{
        background: "linear-gradient(155deg, #dbeeff 0%, #eef6ff 40%, #ffffff 72%)",
      }}
    >
      {/* decorative tooth watermark */}
      <svg
        viewBox="0 0 200 220"
        fill="none"
        className="pointer-events-none absolute right-4 top-4 h-56 w-56 opacity-[0.05] lg:right-10 lg:top-6 lg:h-72 lg:w-72"
      >
        <path
          d="M100 10C75 10 55 28 45 48C35 28 15 10 5 30C-5 50 5 80 20 100C32 116 42 134 46 155C50 175 50 195 58 205C63 210 68 205 72 195C76 185 80 170 84 158C88 146 93 140 100 140C107 140 112 146 116 158C120 170 124 185 128 195C132 205 137 210 142 205C150 195 150 175 154 155C158 134 168 116 180 100C195 80 205 50 195 30C185 10 165 28 155 48C145 28 125 10 100 10Z"
          fill="#1a7fd4"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col items-center gap-3 text-center"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-sky-deep/50" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-sky-deep">
              Our Care Process
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-sky-deep/50" />
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Your Path to a{" "}
            <span className="text-sky-deep">Healthier Smile</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-slate-500">
            A clear, guided process from first consultation to a smile you&apos;re proud of.
          </p>
        </motion.div>

        {/* Main content: image left, steps right */}
        <div className="grid items-stretch gap-8 lg:grid-cols-[42%_1fr] lg:gap-12">

          {/* LEFT — smiling patients photo */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl shadow-xl"
            style={{ minHeight: 420 }}
          >
            <Image
              src={smilingPatientsPhoto}
              alt="Happy patients with healthy smiles at Chaitanya Dental Care"
              fill
              className="object-cover object-top"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />

            {/* gradient overlay at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e5fad]/80 via-transparent to-transparent" />

            {/* floating stat badges */}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
              <div className="flex flex-col rounded-2xl bg-white/15 px-4 py-3 backdrop-blur-sm ring-1 ring-white/25">
                <span className="font-display text-2xl font-extrabold text-white">10,000+</span>
                <span className="text-xs font-medium text-white/80">Happy Patients</span>
              </div>
              <div className="flex flex-col rounded-2xl bg-white/15 px-4 py-3 backdrop-blur-sm ring-1 ring-white/25">
                <span className="font-display text-2xl font-extrabold text-white">5.0 ★</span>
                <span className="text-xs font-medium text-white/80">Google Rating</span>
              </div>
              <div className="flex flex-col rounded-2xl bg-white/15 px-4 py-3 backdrop-blur-sm ring-1 ring-white/25">
                <span className="font-display text-2xl font-extrabold text-white">30+</span>
                <span className="text-xs font-medium text-white/80">Years Experience</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — 6 steps in 2×3 grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {journeySteps.map((step, i) => {
              const isLast = i === 5;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative overflow-hidden rounded-2xl px-4 py-4 shadow-sm transition-shadow hover:shadow-md ${
                    isLast
                      ? "bg-gradient-to-br from-[#1a7fd4] to-[#0e5fad]"
                      : "bg-white"
                  }`}
                >
                  {/* oversized number watermark */}
                  <span
                    className={`pointer-events-none absolute -right-1 -top-3 font-display text-[4.5rem] font-black leading-none select-none ${
                      isLast ? "text-white/10" : "text-sky/8"
                    }`}
                  >
                    {step.number}
                  </span>

                  {/* emoji + number badge row */}
                  <div className="mb-3 flex items-center gap-2.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-2xl ${
                        isLast ? "bg-white/20" : "bg-gradient-to-br from-sky/15 to-sky/5"
                      }`}
                    >
                      {stepEmojis[i]}
                    </div>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold ${
                        isLast
                          ? "bg-white/25 text-white"
                          : "bg-gradient-to-br from-[#38b6e8] to-[#1a7fd4] text-white"
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-sm font-bold leading-snug ${
                      isLast ? "text-white" : "text-ink"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isLast ? "text-white/75" : "text-slate-500"
                    }`}
                  >
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <Link
            href="/appointment"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38b6e8] to-[#1a7fd4] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky/30 transition-all hover:shadow-xl hover:shadow-sky/40"
          >
            <LuCalendarDays className="h-4 w-4" />
            Book Your Appointment
            <LuArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
