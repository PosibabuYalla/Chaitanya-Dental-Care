"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { LuCheck, LuArrowRight } from "react-icons/lu";
import { whyChooseUs } from "@/lib/data/site";
import receptionPhoto from "@/components/gallery/Reception.webp";
import dentalRoomPhoto from "@/components/gallery/Dental Room.webp";
import treatingPhoto from "@/components/gallery/Treating_Patients.jpg";
import waitingPhoto from "@/components/gallery/Waiting_Lounge.jpg";

const clinicPhotos = [
  { label: "Modern Reception",        image: receptionPhoto  },
  { label: "Advanced Treatment Rooms", image: dentalRoomPhoto },
  { label: "Expert Clinical Team",     image: treatingPhoto   },
  { label: "Comfortable Waiting Area", image: waitingPhoto    },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT — real clinic photo collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            {clinicPhotos.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative overflow-hidden rounded-2xl shadow-md ${i % 2 === 1 ? "mt-6" : ""}`}
                style={{ height: 200 }}
              >
                <Image
                  src={p.image}
                  alt={p.label}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(min-width: 1024px) 22vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <span className="absolute bottom-3 left-3 text-[12px] font-semibold text-white drop-shadow-sm">
                  {p.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT — text + checklist */}
          <div className="flex flex-col gap-6">
            <span className="glass-pill inline-flex w-fit items-center px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-deep">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              A Practice Built Around the Patient
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Dentistry should be driven by clinical judgement and individual patient needs — not commercial
              targets. Every decision at Chaitanya Dental Care is guided by one principle: the patient&apos;s
              well-being comes first.
            </p>

            <div className="mt-2 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
              {whyChooseUs.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="flex items-center gap-2.5 rounded-xl glass-sm glass-highlight px-4 py-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky text-white">
                    <LuCheck className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-semibold text-ink">{item}</span>
                </motion.div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-sky-deep transition-colors hover:text-sky"
            >
              Learn more about our practice
              <LuArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
