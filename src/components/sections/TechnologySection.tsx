"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { Stagger, staggerItem } from "@/components/ui/RevealOnScroll";
import { techItems } from "@/lib/data/site";
import crownMillingImg from "@/components/gallery/inhouse-crown-milling.jpeg";
import printingAlignersImg from "@/components/gallery/3d-printing-aligners.jpeg";
import shadingMachineImg from "@/components/gallery/Shading_Machine.jpeg";
import customShadeImg from "@/components/gallery/custom-shade-glazing.jpeg";
import cbtMachineImg from "@/components/gallery/inhouse-cbt-machine.jpeg";

const techPhotos = [
  { label: "In-House CBCT Machine",   sublabel: "3D Cone-Beam Imaging",      image: cbtMachineImg          },
  { label: "In-House Crown Milling",  sublabel: "Same-Day CAD/CAM Crowns",   image: crownMillingImg        },
  { label: "3D Aligner Printing",     sublabel: "Precision Orthodontics",     image: printingAlignersImg    },
  { label: "Shade Matching Machine",  sublabel: "Aesthetic Accuracy",         image: shadingMachineImg      },
  { label: "Custom Shade & Glazing",  sublabel: "Lifelike Restorations",      image: customShadeImg         },
];

export default function TechnologySection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="mb-10 flex flex-col items-center gap-4 text-center sm:mb-12">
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

        {/* Technology list */}
        <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {techItems.map((tech, i) => (
            <motion.div
              key={tech.name}
              variants={staggerItem}
              className="flex flex-col gap-2 rounded-2xl glass glass-highlight p-5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl glass-tint">
                <span className="font-display text-lg font-extrabold text-sky">0{i + 1}</span>
              </div>
              <h3 className="font-display text-sm font-bold text-ink leading-snug">{tech.name}</h3>
              <p className="text-xs leading-relaxed text-slate-500">{tech.description}</p>
            </motion.div>
          ))}
        </Stagger>

        {/* Real photo showcase of in-house technology */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-5">
          {techPhotos.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative overflow-hidden rounded-2xl shadow-md"
              style={{ height: i === 0 || i === 4 ? 300 : 260 }}
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-[12px] font-bold text-white leading-tight">{item.label}</p>
                <p className="mt-0.5 text-[11px] text-white/70">{item.sublabel}</p>
              </div>
            </motion.div>
          ))}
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
