import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { BEFORE_AFTER_ITEMS } from "../data";
import { HeadingReveal } from "./MotionReveal";

function ComparisonSlider({ item }) {
  const [position, setPosition] = useState(50);
  const [interacted, setInteracted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.35 });
  const rafRef = useRef(null);

  useEffect(() => {
    if (!isInView || interacted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = performance.now();
    const duration = 1700;

    const animateSweep = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth sine sweep: 50 -> 26 -> 74 -> 50
      const next = 50 - Math.sin(t * Math.PI * 2) * 24;
      setPosition(next);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(animateSweep);
      } else {
        setPosition(50);
        setShowHint(true);
      }
    };

    rafRef.current = requestAnimationFrame(animateSweep);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView, interacted]);

  const stopDemo = () => {
    if (!interacted) {
      setInteracted(true);
      setShowHint(false);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    }
  };

  const updatePosition = (clientX) => {
    stopDemo();
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, pct)));
  };

  return (
    <div className="glass-card overflow-hidden rounded-3xl p-4">
      <div
        ref={containerRef}
        onPointerDown={(e) => updatePosition(e.clientX)}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            updatePosition(e.clientX);
          }
        }}
        onClick={(e) => updatePosition(e.clientX)}
        style={{ touchAction: "pan-y" }}
        className="relative h-60 w-full cursor-ew-resize overflow-hidden rounded-2xl select-none sm:h-72"
      >
        {/* After Image (Base) */}
        {item.afterImage ? (
          <img
            src={item.afterImage}
            alt={`${item.title} After`}
            loading="lazy"
            style={{ filter: item.afterFilter }}
            className="h-full w-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1F2528] to-[#14181A] p-6 text-center">
            <span className="rounded-full border border-[#FFC629]/40 bg-[#FFC629]/10 px-4 py-1 text-xs font-bold text-[#FFC629] uppercase">
              After Slot Ready
            </span>
            <p className="mt-2 text-xs text-slate-400">
              Add your real &ldquo;After&rdquo; photo in src/data.js
            </p>
          </div>
        )}

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={`${item.title} Before`}
            loading="lazy"
            style={{ filter: item.beforeFilter }}
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-sm">
          {item.beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#FFC629] px-3 py-1 text-[11px] font-bold text-[#14181A]">
          {item.afterLabel}
        </span>

        {/* Divider Line & Handle (Neon Lime accent) */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#B6F23A] shadow-[0_0_12px_rgba(182,242,58,0.7)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0B0E10] bg-[#B6F23A] text-[#0B0E10] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>

          {showHint && !interacted && (
            <motion.span
              animate={{ opacity: [0.55, 1, 0.55], scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="absolute top-[64%] left-1/2 -translate-x-1/2 rounded-full bg-[#0B0E10]/90 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#B6F23A] uppercase shadow"
            >
              Drag
            </motion.span>
          )}
        </div>
      </div>

      {/* Accessible Range Input */}
      <input
        type="range"
        min={5}
        max={95}
        value={Math.round(position)}
        onChange={(e) => {
          stopDemo();
          setPosition(Number(e.target.value));
        }}
        aria-label={`Compare ${item.title}`}
        className="mt-3 w-full accent-[#B6F23A]"
      />

      <div className="mt-2 px-1">
        <h3 className="font-display text-lg font-bold text-[#0F172A]">
          {item.title}
        </h3>
        <p className="text-xs text-slate-500">{item.subtitle}</p>
      </div>
    </div>
  );
}

export default function BeforeAfterSection() {
  return (
    <section
      id="before-after"
      className="bg-white py-20"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold tracking-[0.24em] text-[#D99B00] uppercase">
            Real Transformation
          </span>
          <div className="mt-2 flex justify-center">
            <HeadingReveal>
              <h2 className="font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
                Before & <span className="text-[#D99B00]">After</span>
              </h2>
            </HeadingReveal>
          </div>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-500">
            Drag the slider across each bay transformation to see the
            difference Car Winz detailing makes.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {BEFORE_AFTER_ITEMS.map((item) => (
            <ComparisonSlider key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
