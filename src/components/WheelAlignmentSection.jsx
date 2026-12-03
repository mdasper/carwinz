import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";
import { Crosshair } from "lucide-react";
import { ALIGNMENT_CALLOUTS, buildWhatsAppUrl } from "../data";
import wheelAlignSpotlightImg from "../assets/alignment-spotlight.jpg";
import MagneticButton from "./MagneticButton";
import TiltCard from "./TiltCard";
import { HeadingReveal } from "./MotionReveal";

gsap.registerPlugin(ScrollTrigger);

export default function WheelAlignmentSection({ spotlightImage }) {
  const displayImage = spotlightImage || wheelAlignSpotlightImg;
  const sectionRef = useRef(null);
  const wheelImgRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gauge needle moves from -36deg to 0deg (calibrated center) as section scrolls
  const needleRotate = useTransform(scrollYProgress, [0.15, 0.7], [-36, 0]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      if (!wheelImgRef.current || !sectionRef.current) return;
      gsap.fromTo(
        wheelImgRef.current,
        { rotate: -6, scale: 1.08 },
        {
          rotate: 8,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="alignment"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/5 bg-gradient-to-b from-[#1A2023] to-[#14181A] py-24"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC629]/30 bg-[#FFC629]/10 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#FFC629] uppercase">
            <Crosshair className="h-3.5 w-3.5" />
            3D Laser Precision
          </span>
          <div className="mt-3 flex justify-center">
            <HeadingReveal>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Computerized{" "}
                <span className="text-[#FFC629]">Wheel Alignment</span>
              </h2>
            </HeadingReveal>
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
            Sub-millimeter 3D optical calibration tailored for Indian roads —
            protecting your tyres, suspension, and fuel economy.
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Callouts */}
          <div className="space-y-5 lg:col-span-3">
            {ALIGNMENT_CALLOUTS.slice(0, 2).map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="glass-card glass-card-hover rounded-2xl p-5"
              >
                <span className="text-[11px] font-bold tracking-widest text-[#FFC629] uppercase">
                  {item.angle}
                </span>
                <h3 className="font-display mt-1 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Center Widescreen 3D-Tilt Alignment Studio Card */}
          <div className="flex flex-col items-center lg:col-span-6">
            <TiltCard maxTilt={6} className="w-full">
              <div className="glass-card image-shine relative overflow-hidden rounded-3xl p-2.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.75)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <img
                    ref={wheelImgRef}
                    src={displayImage}
                    alt="3D Computerized Wheel Alignment Calibration"
                    loading="lazy"
                    className="h-full w-full object-cover will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14181A]/85 via-transparent to-transparent" />

                  {/* Animated SVG Laser Lines for Camber & Toe */}
                  <svg
                    viewBox="0 0 400 250"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <motion.line
                      x1="40"
                      y1="210"
                      x2="200"
                      y2="125"
                      stroke="#FFC629"
                      strokeWidth="1.5"
                      strokeDasharray="8 6"
                      animate={{ strokeDashoffset: [0, -28] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                      opacity="0.7"
                    />
                    <motion.line
                      x1="360"
                      y1="210"
                      x2="200"
                      y2="125"
                      stroke="#B6F23A"
                      strokeWidth="1.5"
                      strokeDasharray="8 6"
                      animate={{ strokeDashoffset: [0, 28] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                      opacity="0.7"
                    />
                    <motion.line
                      x1="200"
                      y1="25"
                      x2="200"
                      y2="225"
                      stroke="#FFC629"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                      animate={{ strokeDashoffset: [0, -20] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                      opacity="0.45"
                    />
                  </svg>

                  {/* Corner Precision Brackets */}
                  <span className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t-2 border-l-2 border-[#FFC629]/80" />
                  <span className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t-2 border-r-2 border-[#FFC629]/80" />
                  <span className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-[#FFC629]/80" />
                  <span className="pointer-events-none absolute right-4 bottom-4 h-5 w-5 border-r-2 border-b-2 border-[#FFC629]/80" />

                  {/* Scroll-Driven Gauge Needle + Telemetry Bar */}
                  <div className="absolute right-5 bottom-4 left-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#FFC629]/40 bg-[#14181A]/85 px-3.5 py-1 font-mono text-[11px] font-bold text-[#FFC629] backdrop-blur-md">
                      3D OPTICAL ALIGNMENT • 0.02° ACCURACY
                    </span>

                    {/* Calibration Gauge */}
                    <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0E10]/90 px-3 py-1 backdrop-blur-md">
                      <svg width="36" height="20" viewBox="0 0 36 20" aria-hidden="true">
                        <path
                          d="M4 18 A14 14 0 0 1 32 18"
                          fill="none"
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M14 5 A14 14 0 0 1 22 5"
                          fill="none"
                          stroke="#B6F23A"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <motion.line
                          x1="18"
                          y1="18"
                          x2="18"
                          y2="5"
                          stroke="#FFC629"
                          strokeWidth="2"
                          strokeLinecap="round"
                          style={{
                            rotate: needleRotate,
                            transformOrigin: "18px 18px",
                          }}
                        />
                        <circle cx="18" cy="18" r="2.2" fill="#FFC629" />
                      </svg>
                      <span className="font-mono text-[10px] font-bold text-[#B6F23A] uppercase">
                        45 Min
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>

            <MagneticButton
              as="a"
              href={buildWhatsAppUrl(
                "Hi Car Winz Car Care! I'd like to book a Computerized Wheel Alignment check."
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-gold mt-7 rounded-full px-7 py-3.5 text-xs tracking-wider uppercase"
            >
              Book Alignment Check
            </MagneticButton>
          </div>

          {/* Right Callouts */}
          <div className="space-y-5 lg:col-span-3">
            {ALIGNMENT_CALLOUTS.slice(2, 4).map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="glass-card glass-card-hover rounded-2xl p-5"
              >
                <span className="text-[11px] font-bold tracking-widest text-[#FFC629] uppercase">
                  {item.angle}
                </span>
                <h3 className="font-display mt-1 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
