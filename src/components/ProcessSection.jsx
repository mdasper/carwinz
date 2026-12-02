import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "../data";

export default function ProcessSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-[#14181A] py-24"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mb-14 text-center">
          <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
            Methodical Care
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Our 6-Step <span className="text-[#FFC629]">Studio Process</span>
          </h2>
        </div>

        {/* Scroll-driven connecting gold line on desktop */}
        <div className="relative">
          <div className="pointer-events-none absolute top-8 right-10 left-10 hidden h-0.5 bg-white/10 lg:block">
            <motion.div
              style={{ scaleX: lineScaleX, transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#E0A800] via-[#FFC629] to-[#FFD95A] shadow-[0_0_12px_#FFC629]"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFC629] bg-[#1F2528] font-display text-lg font-black text-[#FFC629] shadow-[0_0_20px_rgba(255,198,41,0.22)]">
                  {item.step}
                </div>
                <h3 className="font-display mt-4 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
