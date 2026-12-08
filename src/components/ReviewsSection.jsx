import { Star } from "lucide-react";
import { REVIEWS } from "../data";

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
        <p className="text-sm leading-relaxed text-slate-700">
          “{review.text}”
        </p>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-slate-200 pt-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFC629]/20 font-display text-xs font-bold text-[#9A6E00]">
          {initials}
        </div>
        <div>
          <p className="text-sm font-bold text-[#0F172A]">{review.name}</p>
          <p className="text-xs text-slate-500">{review.car}</p>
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
      className="overflow-hidden border-y border-slate-200 bg-white py-20"
    >
      <div className="mb-12 w-full px-4 text-center sm:px-8 lg:px-12">
        <h2 className="font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
          Trusted by <span className="text-[#D99B00]">Natham Drivers</span>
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
