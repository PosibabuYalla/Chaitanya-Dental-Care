"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { LuCalendarPlus, LuPhone, LuStar, LuArrowRight } from "react-icons/lu";
import { siteConfig } from "@/lib/data/site";
import clinicFrontPhoto from "@/components/gallery/Infront of hospital.webp";

export default function AppointmentCTA() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Background — front of clinic */}
      <Image
        src={clinicFrontPhoto}
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      {/* Dark blue overlay */}
      <div className="absolute inset-0 bg-sky-deep/85" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-5"
        >
          {/* Stars row */}
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <LuStar key={i} className="h-6 w-6 fill-amber-400 text-amber-400" />
            ))}
          </div>

          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Love Your Smile?
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
            Join over 10,000 happy patients who trust Chaitanya Dental Care. Expert treatment,
            compassionate care, and results that last.
          </p>

          {/* CTAs */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/appointment"
              className="flex items-center gap-2 rounded-full bg-white px-8 py-4 font-display text-sm font-bold text-sky-deep shadow-xl transition-all hover:bg-sky-soft hover:shadow-2xl"
            >
              <LuCalendarPlus className="h-4 w-4" />
              Book Your Appointment
            </Link>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 rounded-full border-2 border-white/50 px-8 py-4 font-display text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10"
            >
              <LuPhone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </div>

          {/* Quick links */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-5 text-sm text-white/70">
            <Link href="/services" className="inline-flex items-center gap-1 transition-colors hover:text-white">
              View All Treatments <LuArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/gallery" className="inline-flex items-center gap-1 transition-colors hover:text-white">
              See Real Results <LuArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-1 transition-colors hover:text-white">
              Find Us <LuArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Hours note */}
          <p className="mt-2 text-sm text-white/50">
            Mon–Sat: 9 AM – 8 PM &nbsp;·&nbsp; Sun: 10 AM – 2 PM (Emergencies only)
          </p>
        </motion.div>
      </div>
    </section>
  );
}
