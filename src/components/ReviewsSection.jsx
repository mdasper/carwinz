import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from "lucide-react";
import { BUSINESS_INFO, testimonials } from "../data";

const DEFAULT_BG = "/images/testimonial-bg.jpg";
const AUTOPLAY_MS = 6000;

const FLOATING_SQUARES = [
  { pos: "top-[16%] left-[7%] h-3 w-3", delay: 0, duration: 5.5 },
  { pos: "top-[64%] left-[11%] h-2.5 w-2.5", delay: 1.1, duration: 6.4 },
  { pos: "top-[22%] right-[8%] h-3 w-3", delay: 0.6, duration: 5.8 },
  { pos: "bottom-[18%] right-[12%] h-2 w-2", delay: 1.6, duration: 6.8 },
];

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 70 : -70,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? -70 : 70,
    opacity: 0,
    scale: 0.96,
  }),
};

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ReviewsSection() {
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 1 over 6 seconds

  const elapsedRef = useRef(0);
  const lastFrameRef = useRef(null);

  const total = testimonials.length;
  const current = testimonials[active];
  const bgImage = current?.bg || DEFAULT_BG;
  const isPaused = isHovered || isFocused || isDragging || Boolean(prefersReduced);

  const goTo = useCallback(
    (nextIndex, explicitDir) => {
      const normalized = ((nextIndex % total) + total) % total;
      const computedDir =
        explicitDir ?? (normalized >= active ? 1 : -1);
      setDirection(computedDir);
      setActive(normalized);
      elapsedRef.current = 0;
      setProgress(0);
    },
    [active, total]
  );

  const handleNext = useCallback(() => {
    goTo(active + 1, 1);
  }, [active, goTo]);

  const handlePrev = useCallback(() => {
    goTo(active - 1, -1);
  }, [active, goTo]);

  // 6-second pill fill timer with pause on hover, focus, drag, or reduced motion
  useEffect(() => {
    if (isPaused) {
      lastFrameRef.current = null;
      return;
    }

    let rafId;
    const tick = (now) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = now - lastFrameRef.current;
      lastFrameRef.current = now;
      elapsedRef.current += delta;

      const pct = Math.min(1, elapsedRef.current / AUTOPLAY_MS);
      setProgress(pct);

      if (pct >= 1) {
        elapsedRef.current = 0;
        lastFrameRef.current = null;
        setDirection(1);
        setActive((prev) => (prev + 1) % total);
        setProgress(0);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [isPaused, active, total]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      id="reviews"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client Testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      className="relative w-full overflow-hidden bg-[#0B0E10] py-24 text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#FFC629]"
    >
      {/* Top 1px Gold Line fading in from sides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#FFC629]/85 to-transparent"
      />

      {/* Full-Bleed Photo Background with Crossfade & Ken Burns Zoom */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={bgImage}
            src={bgImage}
            alt=""
            loading="lazy"
            initial={
              prefersReduced
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 1.12 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={
              prefersReduced
                ? { duration: 0.01 }
                : {
                    opacity: { duration: 0.7 },
                    scale: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* 65% Black Overlay */}
        <div className="absolute inset-0 bg-black/65" />

        {/* Soft Gold Radial Glow in Center */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 52%, rgba(255, 198, 41, 0.16), transparent 62%)",
          }}
        />

        {/* Black Fade at Bottom */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>

      {/* 4 Slowly Floating Small Gold Squares */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          {FLOATING_SQUARES.map((sq, idx) => (
            <motion.span
              key={idx}
              animate={{ y: [0, -14, 0] }}
              transition={{
                duration: sq.duration,
                repeat: Infinity,
                delay: sq.delay,
                ease: "easeInOut",
              }}
              className={`absolute rounded-[2px] bg-[#FFC629]/75 shadow-[0_0_12px_rgba(255,198,41,0.5)] ${sq.pos}`}
            />
          ))}
        </div>
      )}

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-8">
        {/* Centered Heading Block */}
        <div className="text-center">
          <p className="font-mono text-xs font-bold tracking-[0.28em] text-[#FFC629] uppercase">
            &gt;&gt;&gt;&gt;&gt; OUR TESTIMONIALS &lt;&lt;&lt;&lt;&lt;
          </p>

          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            What Our Clients Say About Us
          </h2>

          {/* Justdial Rating Pill */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#FFC629]/50 bg-[#FFC629]/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-[#FFC629] text-[#FFC629]" />
            <span>
              {BUSINESS_INFO.rating} rating | {BUSINESS_INFO.reviewCount} reviews on{" "}
              {BUSINESS_INFO.ratingSource}
            </span>
          </div>
        </div>

        {/* Carousel Row: Prev Arrow + Glass Card + Next Arrow */}
        <div className="relative mt-16 flex items-center justify-center gap-5">
          {/* Desktop Prev Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FFC629]/50 bg-black/50 text-[#FFC629] backdrop-blur-md transition hover:border-[#FFC629] hover:bg-[#FFC629]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC629] md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Glass Review Card */}
          <div
            className="relative w-full max-w-3xl"
            aria-live="polite"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                variants={prefersReduced ? undefined : slideVariants}
                initial={prefersReduced ? { opacity: 0 } : "enter"}
                animate={prefersReduced ? { opacity: 1 } : "center"}
                exit={prefersReduced ? { opacity: 0 } : "exit"}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                drag={prefersReduced ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={(_, info) => {
                  setIsDragging(false);
                  if (info.offset.x <= -80) {
                    handleNext();
                  } else if (info.offset.x >= 80) {
                    handlePrev();
                  }
                }}
                className="relative rounded-[28px] border border-[#FFC629]/60 bg-black/55 px-6 pt-16 pb-9 text-center shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-12"
              >
                {/* Overlapping 88px Avatar */}
                <div className="absolute -top-[44px] left-1/2 -translate-x-1/2">
                  <div className="flex h-[88px] w-[88px] items-center justify-center overflow-hidden rounded-full border-2 border-[#FFC629] bg-[#0F172A] font-display text-2xl font-bold text-[#FFC629] ring-4 ring-[#0B0E10] shadow-[0_0_28px_rgba(255,198,41,0.42)]">
                    {current.avatar ? (
                      <img
                        src={current.avatar}
                        alt={`${current.name} avatar`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span>{getInitials(current.name)}</span>
                    )}
                  </div>
                </div>

                {/* Gold Quote Icon Box */}
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[#FFC629]/60 bg-[#FFC629]/10 text-[#FFC629]">
                  <Quote className="h-5 w-5" />
                </div>

                {/* Quote Text */}
                <blockquote className="mt-5 font-sans text-lg leading-relaxed text-white/90 sm:text-xl">
                  “{current.text}”
                </blockquote>

                {/* 5 Spring Pop Stars */}
                <div
                  className="mt-6 flex items-center justify-center gap-1.5"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <motion.span
                      key={`${current.id}-star-${idx}`}
                      initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : {
                              type: "spring",
                              stiffness: 420,
                              damping: 18,
                              delay: 0.1 + idx * 0.06,
                            }
                      }
                    >
                      <Star className="h-4 w-4 fill-[#FFC629] text-[#FFC629]" />
                    </motion.span>
                  ))}
                </div>

                {/* Reviewer Name + Lime Verified Badge */}
                <div className="mt-4 flex items-center justify-center gap-2">
                  <span className="font-display text-lg font-bold text-white sm:text-xl">
                    {current.name}
                  </span>
                  <BadgeCheck
                    className="h-4 w-4 shrink-0 text-[#B6F23A]"
                    aria-label="Verified customer"
                  />
                </div>

                {/* Car Model */}
                <p className="mt-0.5 text-sm text-white/65">{current.car}</p>

                {/* Service Chip */}
                <div className="mt-3 flex justify-center">
                  <span className="inline-block rounded-full border border-[#FFC629]/45 bg-[#FFC629]/12 px-3.5 py-1 text-xs font-semibold text-[#FFC629]">
                    {current.service}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop Next Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FFC629]/50 bg-black/50 text-[#FFC629] backdrop-blur-md transition hover:border-[#FFC629] hover:bg-[#FFC629]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC629] md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Pagination Dots (Active Pill fills left->right over 6s) */}
        <div
          className="mt-8 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Choose a testimonial"
        >
          {testimonials.map((item, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show testimonial ${idx + 1} from ${item.name}`}
                onClick={() => goTo(idx)}
                className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC629] ${
                  isActive
                    ? "w-10 bg-white/25"
                    : "w-2.5 bg-white/30 hover:bg-white/55"
                }`}
              >
                {isActive && (
                  <span
                    className="absolute inset-0 origin-left rounded-full bg-[#FFC629]"
                    style={{
                      transform: `scaleX(${prefersReduced ? 1 : progress})`,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
