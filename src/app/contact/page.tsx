import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Directions",
  description:
    "Visit Chaitanya Dental Care at two branches in Vijayawada — Tadigadapa–Poranki (+91 86397 99150) and Guru Nanak Colony (+91 94026 33333). Check opening hours and get directions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div>
      <ContactHero />
      <ContactInfo />
      <ContactForm />
    </div>
  );
}
