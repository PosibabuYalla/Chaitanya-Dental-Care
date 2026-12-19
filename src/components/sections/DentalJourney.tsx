"use client";

import { motion } from "motion/react";
import { journeySteps } from "@/lib/data/site";

const stepIcons = [
  /* 01 Consultation */
  <svg key="1" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
    <path d="M20 2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4l4 4 4-4h4a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
    <path d="M8 10h8M8 6h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
  /* 02 Diagnosis */
  <svg key="2" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" />
    <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 11h6M11 8v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
  /* 03 Treatment Plan */
  <svg key="3" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  /* 04 Procedure */
  <svg key="4" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
    <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 2 4C0.5 6 1.5 9 3 11C4 12.5 5 14 5.5 16C6 18 6 20 7 21C7.5 21.5 8 21 8.5 20C9 19 9.5 17 10 16C10.5 15 11 14.5 12 14.5C13 14.5 13.5 15 14 16C14.5 17 15 19 15.5 20C16 21 16.5 21.5 17 21C18 20 18 18 18.5 16C19 14 20 12.5 21 11C22.5 9 23.5 6 22 4C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>,
  /* 05 Recovery */
  <svg key="5" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  /* 06 Healthy Smile */
  <svg key="6" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9 9h.01M15 9h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>,
];

export default function DentalJourney() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <span className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-deep">
            The Journey
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Your Path to a Healthier Smile
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            A clear, guided process from first consultation to a smile you&apos;re proud of.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent lg:block" />

          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-6 lg:gap-3">
            {journeySteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center gap-3 rounded-2xl glass glass-highlight px-4 py-6 text-center"
              >
                {/* Icon circle with step badge */}
                <div className="relative flex h-[4rem] w-[4rem] items-center justify-center rounded-full glass-tint ring-2 ring-white/60">
                  <div className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-sky text-[9px] font-bold text-white shadow-sm">
                    {step.number}
                  </div>
                  <span className="text-sky-deep">{stepIcons[i]}</span>
                </div>

                <h3 className="font-display text-sm font-bold text-ink">{step.title}</h3>
                <p className="text-xs leading-relaxed text-slate-500">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
