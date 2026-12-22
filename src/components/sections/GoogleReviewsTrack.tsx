"use client";

import { LuStar } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import type { GoogleReview } from "@/lib/googlePlaces";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <LuStar key={i} className={`h-3.5 w-3.5 ${i < rating ? "fill-[#FBBC04] text-[#F9AB00]" : "text-slate-200"}`} />
      ))}
    </div>
  );
}

const avatarColors = [
  "bg-sky/20 text-sky-deep",
  "bg-pink/20 text-pink-deep",
  "bg-lavender/20 text-lavender-deep",
  "bg-coral/20 text-coral-deep",
];

function Card({ review, index }: { review: GoogleReview; index: number }) {
  const color = avatarColors[index % avatarColors.length];
  return (
    <div className="w-72 shrink-0 select-none rounded-2xl border border-white/70 bg-white p-5 shadow-sm">
      {/* top row */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {review.photoUri ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={review.photoUri} alt={review.author} className="h-9 w-9 rounded-full object-cover" />
          ) : (
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${color}`}>
              {review.initials}
            </div>
          )}
          <div>
            <p className="text-xs font-bold text-ink leading-tight">{review.author}</p>
            <p className="text-[10px] text-slate-400 leading-tight">{review.relativeTime}</p>
          </div>
        </div>
        <FcGoogle className="h-5 w-5 shrink-0" />
      </div>

      <Stars rating={review.rating} />

      <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-slate-600">
        &ldquo;{review.text}&rdquo;
      </p>
    </div>
  );
}

export default function GoogleReviewsTrack({ reviews }: { reviews: GoogleReview[] }) {
  /* need enough cards to fill screen — duplicate until we have at least 10 */
  const filled: GoogleReview[] = [];
  while (filled.length < 10) filled.push(...reviews);

  const row1 = [...filled, ...filled];           // duplicate for seamless loop
  const row2 = [...[...filled].reverse(), ...[...filled].reverse()];

  return (
    <>
      {/* Row 1 — scrolls left */}
      <div className="overflow-hidden">
        <div className="marquee-left flex gap-4 pb-2" style={{ width: "max-content" }}>
          {row1.map((r, i) => <Card key={`r1-${i}`} review={r} index={i} />)}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="mt-4 overflow-hidden">
        <div className="marquee-right flex gap-4 pt-2" style={{ width: "max-content" }}>
          {row2.map((r, i) => <Card key={`r2-${i}`} review={r} index={i} />)}
        </div>
      </div>
    </>
  );
}
