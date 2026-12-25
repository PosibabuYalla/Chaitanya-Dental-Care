import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import ServicesOrbit from "@/components/sections/ServicesOrbit";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import DentalJourney from "@/components/sections/DentalJourney";
import TechnologySection from "@/components/sections/TechnologySection";
import DoctorsPreview from "@/components/sections/DoctorsPreview";
import OurProgrammes from "@/components/sections/OurProgrammes";
import PatientStories from "@/components/sections/PatientStories";
import BeforeAfter from "@/components/sections/BeforeAfter";
import GalleryPreview from "@/components/sections/GalleryPreview";
import AppointmentCTA from "@/components/sections/AppointmentCTA";
import BranchesSection from "@/components/sections/BranchesSection";

export const metadata: Metadata = pageMetadata({
  title: "Chaitanya Dental Care – Dentist in Tadigadapa & Guru Nanak Colony, Vijayawada",
  absoluteTitle: true,
  description:
    "Chaitanya Dental Care in Vijayawada — two branches: Tadigadapa–Poranki and Guru Nanak Colony. Precision dentistry with in-house CAD/CAM technology, laser-assisted care, and an ethical patient-first approach. Book your visit today.",
  path: "/",
});

export default function Home() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <DoctorsPreview />
      <BranchesSection />
      <OurProgrammes />
      <ServicesOrbit />
      <PatientStories />
      <WhyChooseUs />
      <DentalJourney />
      <TechnologySection />
      <BeforeAfter />
      <GalleryPreview />
      <AppointmentCTA />
    </div>
  );
}
