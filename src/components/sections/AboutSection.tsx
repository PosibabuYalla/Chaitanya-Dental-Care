"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { LuArrowRight, LuUsers, LuStar, LuShield } from "react-icons/lu";
import receptionClinicPhoto from "@/components/gallery/with-kids.png";

const stats = [
  {
    icon: <LuUsers className="h-6 w-6 text-sky" />,
    value: "10,000+",
    label: "Happy Patients",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 2 4C0.5 6 1.5 9 3 11C4 12.5 5 14 5.5 16C6 18 6 20 7 21C7.5 21.5 8 21 8.5 20C9 19 9.5 17 10 16C10.5 15 11 14.5 12 14.5C13 14.5 13.5 15 14 16C14.5 17 15 19 15.5 20C16 21 16.5 21.5 17 21C18 20 18 18 18.5 16C19 14 20 12.5 21 11C22.5 9 23.5 6 22 4C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z" stroke="#38b6e8" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    value: "2",
    label: "Clinic Branches",
  },
  {
    icon: <LuShield className="h-6 w-6 text-sky" />,
    value: "20+",
    label: "Years of Experience",
  },
];

export default function AboutSection() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT — text */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Kicker */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-sky" />
              <span className="text-sm font-semibold text-sky">Your Health, Our Mission</span>
            </div>

            <h2 className="font-display text-[2.2rem] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              The Best Dental
              <br />
              Care for a{" "}
              <span className="text-sky">Healthier You</span>
            </h2>

            <p className="max-w-md text-base leading-relaxed text-slate-500">
              At Chaitanya Dental Care, we provide high-quality, compassionate dental treatment
              for every stage of life. Our team of experienced specialists and modern in-house
              technology are here to keep your smile healthy and confident.
            </p>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-sky px-7 py-3.5 font-display text-sm font-bold text-white shadow-lg shadow-sky/30 transition-all hover:bg-sky-deep hover:shadow-xl"
              >
                Learn More <LuArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT — photo + stats */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            {/* Photo */}
            <div className="relative overflow-hidden rounded-2xl shadow-glass-lg ring-1 ring-white/60" style={{ aspectRatio: "16/10" }}>
              <Image
                src={receptionClinicPhoto}
                alt="Chaitanya Dental Care clinic reception"
                fill
                priority
                quality={75}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="flex flex-col items-center gap-2 rounded-2xl glass glass-highlight px-3 py-5 text-center"
                >
                  {s.icon}
                  <span className="font-display text-xl font-extrabold text-ink">{s.value}</span>
                  <span className="text-xs font-medium leading-tight text-slate-500">{s.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
