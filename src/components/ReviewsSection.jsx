import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { REVIEWS } from "../data";

const SIDE_AVATARS = [
  { idx: 0, pos: "left-[4%] top-[24%] h-16 w-16", delay: 0 },
  { idx: 1, pos: "left-[8%] bottom-[16%] h-14 w-14", delay: 0.4 },
  { idx: 2, pos: "right-[7%] top-[22%] h-14 w-14", delay: 0.2 },
  { idx: 3, pos: "right-[5%] bottom-[14%] h-20 w-20", delay: 0.6 },
];

export default function ReviewsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % REVIEWS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused]);

  const current = REVIEWS[active];

  return (
    <section
      id="reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden border-y border-slate-200 bg-white py-24"
    >
      {/* Subtle Dotted Pattern Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(#CBD5E1 1.25px, transparent 1.25px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Decorative Floating Side Avatars & Geometric Accents (Desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {SIDE_AVATARS.map((item) => {
          const rev = REVIEWS[item.idx % REVIEWS.length];
          const initials = rev.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2);
          const isSelected = active === item.idx;

          return (
            <motion.button
              key={item.idx}
              type="button"
              onClick={() => setActive(item.idx)}
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                delay: item.delay,
                ease: "easeInOut",
              }}
              aria-label={`View review by ${rev.name}`}
              className={`pointer-events-auto absolute flex items-center justify-center rounded-full border-2 font-display text-sm font-extrabold shadow-lg transition-all duration-300 ${
                item.pos
              } ${
                isSelected
                  ? "scale-110 border-[#FFC629] bg-[#FFC629] text-[#0F172A] ring-4 ring-[#FFC629]/25"
                  : "border-white bg-[#0F172A] text-white hover:scale-105 hover:border-[#FFC629]"
              }`}
            >
              {initials}
            </motion.button>
          );
        })}

        {/* Small Accent Squares */}
        <span className="absolute top-[48%] left-[12%] h-3.5 w-3.5 rounded-xs bg-[#FFC629]" />
        <span className="absolute top-[42%] left-[8.5%] h-2 w-2 rounded-xs bg-[#0F172A]" />
        <span className="absolute top-[48%] right-[11%] h-3.5 w-3.5 rounded-xs bg-[#FFC629]" />
        <span className="absolute top-[55%] right-[8.5%] h-2 w-2 rounded-xs bg-[#0F172A]" />
      </div>

      {/* Main Centered Spotlight Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-8">
        <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#D99B00] uppercase">
          &gt;&gt;&gt;&gt;&gt; Our Testimonials &lt;&lt;&lt;&lt;&lt;
        </span>

        <h2 className="font-display mt-3 text-3xl font-black text-[#0F172A] sm:text-4xl lg:text-5xl">
          What Our Clients Say
          <span className="block">About Us</span>
        </h2>

        {/* Quote Speech-Bubble Icon */}
        <div className="mx-auto mt-8 flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#FFC629] bg-[#FFC629]/10 text-[#D99B00]">
          <Quote className="h-5 w-5" />
        </div>

        {/* Animated Single-Review Spotlight */}
        <div className="mt-7 min-h-[150px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-base leading-relaxed font-medium text-slate-600 sm:text-lg">
                “{current.text}”
              </p>

              {/* 5 Gold Stars */}
              <div className="mt-6 flex items-center justify-center gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#FFC629] text-[#FFC629]"
                  />
                ))}
              </div>

              <p className="font-display mt-3 text-lg font-extrabold text-[#0F172A]">
                {current.name}
              </p>
              <p className="text-xs font-medium text-slate-500">{current.car}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="mt-7 flex items-center justify-center gap-2.5">
          {REVIEWS.map((rev, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={rev.id}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Show review ${idx + 1} by ${rev.name}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-[#D99B00]"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
