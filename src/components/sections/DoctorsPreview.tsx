"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowLeft, LuArrowRight, LuBriefcase } from "react-icons/lu";
import { doctors } from "@/lib/data/doctors";

const PREVIEW_SLUGS = [
  "venigalla-chaitanya",
  "dhanya-abhiram-kamireddy",
  "sai-nath-bhukya",
  "samata-avula",
  "sravani-chodagudi",
];
const PER_PAGE = 4;

export default function DoctorsPreview() {
  const previewDoctors = PREVIEW_SLUGS
    .map((s) => doctors.find((d) => d.slug === s))
    .filter(Boolean) as typeof doctors;

  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(previewDoctors.length / PER_PAGE);
  const visible = previewDoctors.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[300px_1fr]">

          {/* Left — heading + description + arrows */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky">Our Team</p>
              <h2 className="font-display text-4xl font-bold leading-tight text-ink">
                Meet Our Expert Doctors
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                Our experienced and compassionate doctors are here to provide you with the best possible care, every step of the way.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                aria-label="Previous doctors"
                className="glass-pill flex h-11 w-11 items-center justify-center text-ink-soft transition-colors hover:text-sky disabled:opacity-30"
              >
                <LuArrowLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page === totalPages - 1}
                aria-label="Next doctors"
                className="glass-pill flex h-11 w-11 items-center justify-center text-ink-soft transition-colors hover:text-sky disabled:opacity-30"
              >
                <LuArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right — doctor cards */}
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {visible.map((doctor, i) => (
              <motion.div
                key={doctor.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                className="flex flex-col items-center rounded-2xl glass glass-highlight p-5 text-center transition-shadow hover:shadow-glass"
              >
                {/* Circular photo */}
                <div className="relative h-[88px] w-[88px] flex-shrink-0 overflow-hidden rounded-full border-2 border-sky/20 shadow">
                  {doctor.photo ? (
                    <Image
                      src={doctor.photo}
                      alt={doctor.name}
                      fill
                      placeholder="blur"
                      sizes="88px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-sky/10">
                      <span className="font-display text-2xl font-bold text-sky">
                        {doctor.initials}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="mt-4 font-display text-sm font-bold leading-snug text-ink">
                  {doctor.name}
                </h3>
                <p className="mt-1 text-xs text-ink-soft line-clamp-2">{doctor.specialty}</p>

                <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-sky-deep">
                  <LuBriefcase className="h-3 w-3 flex-shrink-0" />
                  <span>{doctor.experienceYears}+ Yrs Experience</span>
                </div>

                <Link
                  href={`/team/${doctor.slug}`}
                  className="mt-4 flex items-center gap-1 text-xs font-semibold text-sky transition-all hover:gap-2 hover:text-sky-deep"
                >
                  View Profile <LuArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
