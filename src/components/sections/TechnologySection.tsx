"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { techItems } from "@/lib/data/site";
import crownMillingImg    from "@/components/gallery/inhouse-crown-milling.jpeg";
import printingAlignersImg from "@/components/gallery/3d-printing-aligners.jpeg";
import shadingMachineImg  from "@/components/gallery/Shading_Machine.jpeg";
import customShadeImg     from "@/components/gallery/custom-shade-glazing.jpeg";
import cbtMachineImg      from "@/components/gallery/inhouse-cbt-machine.jpeg";

const images = [cbtMachineImg, crownMillingImg, printingAlignersImg, shadingMachineImg, customShadeImg];

const techCards = techItems.map((item, i) => ({ ...item, image: images[i], num: `0${i + 1}` }));

export default function TechnologySection() {
  const [featured, ...rest] = techCards;

  return (
    <section className="relative overflow-hidden py-16 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="mb-10 flex flex-col items-center gap-4 text-center sm:mb-14">
          <span className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-deep">
            Technology
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Precision Powered by Modern Dental Technology
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            We invest continuously in diagnostic and treatment technology so every procedure is faster, safer, and more accurate.
          </p>
        </div>

        {/* Bento grid */}
        <div className="flex flex-col gap-4 lg:flex-row">

          {/* Featured card — left, full height */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-3xl lg:w-[38%]"
            style={{ minHeight: 500 }}
          >
            <Image
              src={featured.image}
              alt={featured.name}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

            {/* number badge */}
            <span className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm text-sm font-bold text-white ring-1 ring-white/25">
              {featured.num}
            </span>

            {/* text */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{featured.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{featured.description}</p>
            </div>
          </motion.div>

          {/* 2×2 grid — right */}
          <div className="grid grid-cols-2 gap-4 lg:w-[62%]">
            {rest.map((card, i) => (
              <motion.div
                key={card.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl"
                style={{ minHeight: 240 }}
              >
                <Image
                  src={card.image}
                  alt={card.name}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {/* number badge */}
                <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm text-xs font-bold text-white ring-1 ring-white/25">
                  {card.num}
                </span>

                {/* text */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-display text-sm font-bold text-white leading-snug sm:text-base">{card.name}</h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/70 sm:text-xs">{card.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-white px-7 py-3 text-sm font-semibold text-sky-deep shadow-sm transition-all hover:border-sky/60 hover:shadow-md"
          >
            Explore All Treatments
            <LuArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
