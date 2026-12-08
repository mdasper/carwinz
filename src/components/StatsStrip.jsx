import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "../data";

function AnimatedCounter({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const start = performance.now();
    const duration = 1500;

    let rafId;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsStrip() {
  return (
    <section
      id="stats"
      className="relative z-10 border-y border-slate-200 bg-[#F8FAFC] py-10"
    >
      <div className="grid w-full grid-cols-2 gap-6 px-4 sm:px-8 lg:grid-cols-4 lg:px-12">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="glass-card rounded-2xl p-5 text-center"
          >
            <div className="font-display text-3xl font-extrabold text-[#D99B00] sm:text-4xl">
              <AnimatedCounter
                value={stat.value}
                decimals={stat.decimals}
                suffix={stat.suffix}
              />
            </div>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">{stat.label}</p>
            <p className="mt-0.5 text-xs text-slate-500">{stat.note}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
