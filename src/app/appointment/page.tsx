import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ClayContainer from "@/components/ui/ClayContainer";
import { SectionKicker } from "@/components/ui/ClaySection";
import AppointmentWizard from "@/components/appointment/AppointmentWizard";

export const metadata: Metadata = pageMetadata({
  title: "Book a Dental Appointment",
  description:
    "Book a dental appointment at Chaitanya Dental Care, Vijayawada. Fill in your name, village, and mobile number and our team will call you to confirm your slot.",
  path: "/appointment",
});

export default function AppointmentPage() {
  return (
    <div>
      <section className="pb-10 pt-32 text-center sm:pt-40">
        <ClayContainer className="flex flex-col items-center gap-4">
          <SectionKicker>Chaitanya Dental Care</SectionKicker>
          <h1 className="max-w-xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Book Your Appointment
          </h1>
          <p className="max-w-md text-base text-ink-soft">
            Fill in a few details and our team will call you to confirm your slot.
          </p>
        </ClayContainer>
      </section>
      <AppointmentWizard />
    </div>
  );
}
