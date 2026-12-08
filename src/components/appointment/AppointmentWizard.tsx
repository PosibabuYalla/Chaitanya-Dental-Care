"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LuCircleCheck } from "react-icons/lu";
import ClayContainer from "@/components/ui/ClayContainer";
import ClayButton from "@/components/ui/ClayButton";
import { ClayInput, ClayTextarea } from "@/components/ui/ClayInput";

interface FormData {
  name: string;
  village: string;
  phone: string;
  purpose: string;
}

const initialData: FormData = { name: "", village: "", phone: "", purpose: "" };

/* ─────────────────────────────────────────────────────────────────────────────
   OLD 6-STEP WIZARD — commented out, replaced by the simple form below
   ─────────────────────────────────────────────────────────────────────────────
   Steps were: 0=Treatment, 1=Doctor, 2=Date, 3=Time, 4=Details (name/village/phone/email/notes), 5=Confirm
   Imports needed: useMemo, ClayVisual, StepProgress, services, doctors, cn
   WizardData fields: treatmentSlug, doctorSlug, date, time, name, village, phone, email, notes
   timeSlots: Morning / Afternoon / Evening with 6 slots each
   dateChips: ["Today","Tomorrow","This Week","Next Week"]
   canProceed checked per step; handleSubmit posted to /api/appointments with all fields
   See git history (commit before this one) for the full JSX source.
─────────────────────────────────────────────────────────────────────────────── */

export default function AppointmentWizard() {
  const [data, setData] = useState<FormData>(initialData);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const isValid =
    data.name.trim() !== "" &&
    data.village.trim() !== "" &&
    /^[\d\s+()-]{7,}$/.test(data.phone) &&
    data.purpose.trim() !== "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name.trim(),
          village: data.village.trim(),
          phone: data.phone.trim(),
          purpose: data.purpose.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ClayContainer className="pb-24">
      <div className="glass-lg glass-highlight mx-auto max-w-xl p-6 sm:p-10">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-5 py-8 text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sky/10">
                <LuCircleCheck className="h-8 w-8 text-sky-deep" />
              </span>
              <div>
                <p className="font-display text-xl font-bold text-ink">Appointment Requested!</p>
                <p className="mt-1 text-sm text-ink-soft">Our team will call you shortly to confirm.</p>
              </div>
              <ClayButton size="md" href="/" icon={<LuCircleCheck className="h-4 w-4" />}>
                Back to Home
              </ClayButton>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              <ClayInput
                id="appt-name"
                label="Full Name"
                required
                value={data.name}
                onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))}
                placeholder="e.g. Ravi Kumar"
              />
              <ClayInput
                id="appt-village"
                label="From (Village / Area)"
                required
                value={data.village}
                onChange={(e) => setData((d) => ({ ...d, village: e.target.value }))}
                placeholder="e.g. Tadigadapa"
              />
              <ClayInput
                id="appt-phone"
                label="Mobile Number"
                required
                type="tel"
                value={data.phone}
                onChange={(e) => setData((d) => ({ ...d, phone: e.target.value }))}
                placeholder="+91 98765 43210"
              />
              <ClayTextarea
                id="appt-purpose"
                label="Purpose of Visit"
                required
                value={data.purpose}
                onChange={(e) => setData((d) => ({ ...d, purpose: e.target.value }))}
                placeholder="e.g. Tooth pain, cleaning, braces consultation…"
              />

              {error && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
              )}

              <ClayButton
                size="md"
                type="submit"
                disabled={!isValid || submitting}
                icon={submitting ? undefined : <LuCircleCheck className="h-4 w-4" />}
                className="mt-2 w-full justify-center"
              >
                {submitting ? "Submitting…" : "Confirm Appointment"}
              </ClayButton>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </ClayContainer>
  );
}
