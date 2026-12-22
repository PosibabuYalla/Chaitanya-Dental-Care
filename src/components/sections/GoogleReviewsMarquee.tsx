import { LuStar } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import { fetchGooglePlaceReviews } from "@/lib/googlePlaces";
import type { GoogleReview } from "@/lib/googlePlaces";
import GoogleReviewsTrack from "./GoogleReviewsTrack";

/* Fallback reviews shown when the Google Places API key is not configured */
const FALLBACK: GoogleReview[] = [
  { author: "Vikram Singh",        initials: "VS", rating: 5, relativeTime: "2 weeks ago",  text: "I put off replacing a missing molar for years. The implant feels completely natural now — I forget it's not my original tooth." },
  { author: "Ritu Malhotra",       initials: "RM", rating: 5, relativeTime: "1 month ago",  text: "Ten months of aligners and barely anyone at work noticed. The results matched the preview exactly. Highly recommend!" },
  { author: "Aditya Bose",         initials: "AB", rating: 5, relativeTime: "3 weeks ago",  text: "I expected the worst. It was genuinely painless, and the pain I came in with was gone within a day. Wish I hadn't waited." },
  { author: "Kavya Iyer",          initials: "KI", rating: 5, relativeTime: "1 month ago",  text: "The smile design preview sold me before we even started. The final veneers look exactly like my own teeth, just better." },
  { author: "Priya Nair",          initials: "PN", rating: 5, relativeTime: "2 months ago", text: "Eight shades brighter in under 90 minutes. The team was professional and the results were better than I expected." },
  { author: "Surendra Rao",        initials: "SR", rating: 5, relativeTime: "2 weeks ago",  text: "Dr. Chaitanya explained every step clearly. No surprises, no upselling. Best dental experience I've had in Vijayawada." },
  { author: "Neha Gupta",          initials: "NG", rating: 5, relativeTime: "3 months ago", text: "Our daughter used to cry before every dental visit. She now asks when her next tooth checkup is — that says everything." },
  { author: "Farhan Ahmed",        initials: "FA", rating: 5, relativeTime: "1 month ago",  text: "Quick, professional, and the shade guide comparison at the end was a nice touch. Very happy with the outcome." },
  { author: "Lakshmi Devi",        initials: "LD", rating: 5, relativeTime: "5 weeks ago",  text: "One year of braces and my smile is completely transformed. The team was patient with every question I had throughout." },
  { author: "Rahul Verma",         initials: "RV", rating: 5, relativeTime: "2 months ago", text: "Same-day crown using their in-house milling machine. I came in with a broken tooth and left with a perfect crown. Amazing." },
  { author: "Ananya Krishnamurti", initials: "AK", rating: 5, relativeTime: "3 weeks ago",  text: "Dr. Samata was amazing throughout my Invisalign journey. Clear communication, great results, friendly staff." },
  { author: "Srinivas Patel",      initials: "SP", rating: 5, relativeTime: "1 month ago",  text: "Complete full mouth restoration done in stages. The planning and execution were flawless. Life-changing treatment." },
];

export default async function GoogleReviewsMarquee() {
  const data = await fetchGooglePlaceReviews();
  /* Use real reviews if available, otherwise fall back to placeholders */
  const reviews = data?.reviews?.length ? data.reviews : FALLBACK;
  const rating  = data?.rating ?? 5.0;
  const total   = data?.totalReviews ?? null;

  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-white to-transparent" />

      {/* header */}
      <div className="mx-auto mb-10 max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-2">
            <FcGoogle className="h-6 w-6" />
            <span className="text-sm font-semibold text-slate-500">Google Reviews</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            What Our Patients Say
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <LuStar key={i} className="h-5 w-5 fill-[#FBBC04] text-[#F9AB00]" />
              ))}
            </div>
            <span className="text-base font-bold text-ink">{rating.toFixed(1)}</span>
            <span className="text-sm text-slate-500">
              {total ? `· ${total.toLocaleString()} Google Reviews` : "· Based on Google Reviews"}
            </span>
          </div>
        </div>
      </div>

      <GoogleReviewsTrack reviews={reviews} />
    </section>
  );
}
