import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { Car, Check } from "lucide-react";
import { PROCESS_STEPS } from "../data";
import { HeadingReveal } from "./MotionReveal";

export default function ProcessSection() {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const carLeft = useTransform(scrollYProgress, [0, 1], ["0%", "96%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      PROCESS_STEPS.length - 1,
      Math.max(0, Math.floor(latest * PROCESS_STEPS.length))
    );
    setActiveStep(idx);
  });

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
          <div className="mt-2 flex justify-center">
            <HeadingReveal>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Our 6-Step <span className="text-[#FFC629]">Studio Process</span>
              </h2>
            </HeadingReveal>
          </div>
        </div>

        {/* Scroll-driven connecting gold line + driving gold car on desktop */}
        <div className="relative">
          <div className="pointer-events-none absolute top-8 right-10 left-10 hidden h-0.5 bg-white/10 lg:block">
            <motion.div
              style={{ scaleX: lineScaleX, transformOrigin: "left" }}
              className="h-full w-full bg-gradient-to-r from-[#E0A800] via-[#FFC629] to-[#FFD95A] shadow-[0_0_12px_#FFC629]"
            />
            <motion.div
              style={{ left: carLeft }}
              className="absolute -top-3.5 -translate-x-1/2 rounded-full bg-[#0B0E10] p-1 text-[#FFC629] shadow-[0_0_14px_rgba(255,198,41,0.65)]"
            >
              <Car className="h-4 w-4" />
            </motion.div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {PROCESS_STEPS.map((item, idx) => {
              const isCompleted = idx < activeStep;
              const isCurrent = idx === activeStep;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div
                    className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 font-display text-lg font-black transition-all duration-300 ${
                      isCurrent
                        ? "scale-105 border-[#FFC629] bg-[#1F2528] text-[#FFC629] shadow-[0_0_26px_rgba(255,198,41,0.55)]"
                        : isCompleted
                        ? "border-[#B6F23A] bg-[#B6F23A]/15 text-[#B6F23A]"
                        : "border-[#FFC629]/45 bg-[#1F2528] text-[#FFC629]/80"
                    }`}
                  >
                    {isCompleted ? <Check className="h-6 w-6" /> : item.step}
                  </div>
                  <h3 className="font-display mt-4 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
