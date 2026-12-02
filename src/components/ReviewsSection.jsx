import { Star } from "lucide-react";
import { BUSINESS_INFO, REVIEWS } from "../data";

function ReviewCard({ review }) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <article className="glass-card mx-3 flex w-[320px] shrink-0 flex-col justify-between rounded-2xl p-6 sm:w-[360px]">
      <div>
        <div className="mb-3 flex items-center gap-1">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star
              key={i}
              className="h-4 w-4 fill-[#FFC629] text-[#FFC629]"
            />
          ))}
        </div>
        <p className="text-sm leading-relaxed text-slate-200">
          “{review.text}”
        </p>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFC629]/20 font-display text-xs font-bold text-[#FFC629]">
          {initials}
        </div>
        <div>
          <p className="text-sm font-bold text-white">{review.name}</p>
          <p className="text-xs text-slate-400">{review.car}</p>
        </div>
      </div>
    </article>
  );
}

export default function ReviewsSection() {
  const duplicated = [...REVIEWS, ...REVIEWS];

  return (
    <section
      id="reviews"
      className="overflow-hidden border-y border-white/5 bg-[#14181A] py-24"
    >
      <div className="mb-12 w-full px-4 text-center sm:px-8 lg:px-12">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FFC629]/40 bg-[#FFC629]/10 px-4 py-1.5">
          <Star className="h-4 w-4 fill-[#FFC629] text-[#FFC629]" />
          <span className="text-xs font-bold tracking-wider text-[#FFC629] uppercase">
            {BUSINESS_INFO.rating}★ on {BUSINESS_INFO.ratingSource} ({BUSINESS_INFO.reviewCount} Reviews)
          </span>
        </div>
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
          Trusted by <span className="text-[#FFC629]">Natham Drivers</span>
        </h2>
      </div>

      {/* Auto-scrolling Marquee */}
      <div className="relative flex overflow-hidden">
        <div className="animate-marquee">
          {duplicated.map((review, idx) => (
            <ReviewCard key={`${review.id}-${idx}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
