"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { LuMapPin, LuPhone, LuClock, LuNavigation, LuArrowRight } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";

import tadigadapaBuilding from "@/components/gallery/Tadigadapa_Building.jpeg";
import dentalRoomPhoto    from "@/components/gallery/Dental Room.webp";
import treatingPhoto      from "@/components/gallery/Treating_Patients.jpg";
import waitingPhoto       from "@/components/gallery/Waiting_Lounge.jpg";
import operatingRoom      from "@/components/gallery/Operating_Room_2.jpg";
import operatingArea      from "@/components/gallery/Operating_Area.jpg";
import crownMilling       from "@/components/gallery/inhouse-crown-milling.jpeg";
import shadingMachine     from "@/components/gallery/Shading_Machine.jpeg";


import type { StaticImageData } from "next/image";

type BranchData = {
  id: string; index: string; area: string; name: string; description: string;
  features: string[]; address: string; hours: string; phone: string;
  secondaryPhone?: string; whatsapp: string; mapsUrl: string;
  mainPhoto: StaticImageData | string; subPhotos: { src: StaticImageData; label: string }[]; flip: boolean;
};

const BRANCHES: BranchData[] = [
  {
    id: "tadigadapa",
    index: "CLINIC 01",
    area: "TADIGADAPA, PORANKI",
    name: "Tadigadapa, Poranki",
    description:
      "Our flagship clinic. Advanced dental care with in-house CAD/CAM technology, digital intraoral scanning, and laser-assisted treatments under one roof.",
    features: ["In-House CAD/CAM", "Laser Dentistry", "Digital Scanning"],
    address: "1st & 3rd Floor, Panchumarthi Complex, Tadigadapa, Poranki, Vijayawada – 521137",
    hours: "Mon–Sat 9:00 AM – 8:00 PM  ·  Sun 10 AM – 2 PM",
    phone: "+91 86397 99150",
    whatsapp: "https://wa.me/918639799150",
    mapsUrl: "https://maps.google.com/?q=Chaitanya+Dental+Care+Tadigadapa+Poranki+Vijayawada",
    mainPhoto: tadigadapaBuilding,
    subPhotos: [
      { src: dentalRoomPhoto, label: "Treatment Room" },
      { src: treatingPhoto,   label: "Clinical Team" },
      { src: waitingPhoto,    label: "Patient Lounge" },
    ],
    flip: false,
  },
  {
    id: "gurunanak",
    index: "CLINIC 02",
    area: "GURU NANAK COLONY",
    name: "Guru Nanak Colony",
    description:
      "Our second branch in the heart of Guru Nanak Colony. Bright, modern treatment rooms with the same clinical standards and patient-first approach.",
    features: ["Modern Treatment Rooms", "Expert Specialists", "Comfortable Lounge"],
    address: "4th Floor, Upstairs Union Bank, Road No. 2, Guru Nanak Colony, Vijayawada – 520008",
    hours: "Mon–Sat 9:00 AM – 8:00 PM  ·  Sun 10 AM – 2 PM",
    phone: "+91 94026 33333",
    whatsapp: "https://wa.me/9402633333",
    mapsUrl: "https://maps.app.goo.gl/onk3pcQqHYJUG1Mn9?g_st=aw",
    mainPhoto: "/SecondBranch.png",
    subPhotos: [
      { src: operatingArea,   label: "Operating Area" },
      { src: crownMilling,    label: "Crown Milling" },
      { src: shadingMachine,  label: "Shade Matching" },
    ],
    flip: true,
  },
];

function PhotoGrid({ branch }: { branch: BranchData }) {
  return (
    <div className="flex flex-col gap-3">
      {/* Main large photo */}
      <div className="relative overflow-hidden rounded-2xl" style={{ height: 300 }}>
        <Image
          src={branch.mainPhoto}
          alt={`${branch.name} main photo`}
          fill
          className={`object-cover ${typeof branch.mainPhoto === "string" ? "object-top" : ""}`}
          sizes="(min-width: 1024px) 44vw, 90vw"
        />
        {/* Rating badge */}
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-slate-700 shadow backdrop-blur-sm">
          <span className="text-amber-400">★</span>
          5.0 · Google Reviews
        </span>
      </div>
      {/* 3 smaller photos */}
      <div className={`grid gap-3 ${(branch.subPhotos.length as number) === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
        {branch.subPhotos.map((p) => (
          <div key={p.label} className="relative overflow-hidden rounded-xl" style={{ height: 110 }}>
            <Image
              src={p.src}
              alt={p.label}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 14vw, 30vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-2 text-[11px] font-semibold text-white drop-shadow">
              {p.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailsPanel({ branch }: { branch: BranchData }) {
  return (
    <div className="flex flex-col justify-center gap-5">
      {/* label */}
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
        {branch.index} / {branch.area}
      </p>

      {/* name */}
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
        {branch.name}
      </h2>

      {/* description */}
      <p className="max-w-md text-base leading-relaxed text-slate-600">
        {branch.description}
      </p>

      {/* feature chips */}
      <div className="flex flex-wrap gap-2">
        {branch.features.map((f) => (
          <span
            key={f}
            className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[13px] font-medium text-slate-600 shadow-sm"
          >
            {f}
          </span>
        ))}
      </div>

      {/* info table */}
      <div className="flex flex-col divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white/60 text-sm">
        {[
          {
            icon: <LuMapPin className="h-4 w-4 shrink-0 text-slate-400" />,
            label: "Address",
            content: (
              <a
                href={branch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-deep hover:underline underline-offset-2"
              >
                {branch.address}
              </a>
            ),
          },
          {
            icon: <LuClock className="h-4 w-4 shrink-0 text-slate-400" />,
            label: "Hours",
            content: <span className="text-slate-700">{branch.hours}</span>,
          },
          {
            icon: <LuPhone className="h-4 w-4 shrink-0 text-slate-400" />,
            label: "Phone",
            content: (
              <span className="flex flex-col gap-1">
                <a
                  href={`tel:${branch.phone.replace(/\s/g, "")}`}
                  className="text-sky-deep hover:underline underline-offset-2"
                >
                  {branch.phone}
                </a>
                {"secondaryPhone" in branch && branch.secondaryPhone && (
                  <a
                    href={`tel:${branch.secondaryPhone.replace(/\s/g, "")}`}
                    className="text-sky-deep hover:underline underline-offset-2"
                  >
                    {branch.secondaryPhone}
                  </a>
                )}
              </span>
            ),
          },
        ].map(({ icon, label, content }) => (
          <div key={label} className="flex items-start gap-4 px-5 py-3.5">
            <span className="mt-0.5 w-4">{icon}</span>
            <span className="w-16 shrink-0 font-semibold text-slate-500">{label}</span>
            <span className="leading-relaxed">{content}</span>
          </div>
        ))}
      </div>

      {/* action buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={branch.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <FaWhatsapp className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href={`tel:${branch.phone.replace(/\s/g, "")}`}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300"
        >
          <LuPhone className="h-4 w-4" />
          Call
        </a>
        <a
          href={branch.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-slate-300"
        >
          <LuNavigation className="h-4 w-4" />
          Directions
        </a>
      </div>

      {/* about link */}
      <a
        href="/contact"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-ink"
      >
        About the {branch.name} clinic
        <LuArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

export default function BranchesSection() {
  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="glass-pill inline-flex items-center px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-deep">
            Our Locations
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Two Branches Across Vijayawada
          </h2>
        </motion.div>

        {/* branch rows */}
        <div className="flex flex-col gap-20 sm:gap-28">
          {BRANCHES.map((branch, i) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${branch.flip ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <PhotoGrid branch={branch} />
              <DetailsPanel branch={branch} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
