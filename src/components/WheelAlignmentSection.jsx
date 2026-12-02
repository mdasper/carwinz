import { motion } from "framer-motion";
import { Crosshair } from "lucide-react";
import { ALIGNMENT_CALLOUTS, buildWhatsAppUrl } from "../data";
import wheelAlignSpotlightImg from "../assets/alignment-spotlight.jpg";
import MagneticButton from "./MagneticButton";
import TiltCard from "./TiltCard";

export default function WheelAlignmentSection({ spotlightImage }) {
  const displayImage = spotlightImage || wheelAlignSpotlightImg;

  return (
    <section
      id="alignment"
      className="relative overflow-hidden border-t border-white/5 bg-gradient-to-b from-[#1A2023] to-[#14181A] py-24"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC629]/30 bg-[#FFC629]/10 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#FFC629] uppercase">
            <Crosshair className="h-3.5 w-3.5" />
            3D Laser Precision
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Computerized{" "}
            <span className="text-[#FFC629]">Wheel Alignment</span>
          </h2>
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
                    src={displayImage}
                    alt="3D Computerized Wheel Alignment Calibration"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14181A]/85 via-transparent to-transparent" />

                  {/* Subtle Corner Precision Brackets */}
                  <span className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t-2 border-l-2 border-[#FFC629]/80" />
                  <span className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t-2 border-r-2 border-[#FFC629]/80" />
                  <span className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-[#FFC629]/80" />
                  <span className="pointer-events-none absolute right-4 bottom-4 h-5 w-5 border-r-2 border-b-2 border-[#FFC629]/80" />

                  {/* Telemetry Bar */}
                  <div className="absolute right-5 bottom-4 left-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[#FFC629]/40 bg-[#14181A]/85 px-3.5 py-1 font-mono text-[11px] font-bold text-[#FFC629] backdrop-blur-md">
                      3D OPTICAL ALIGNMENT • 0.02° ACCURACY
                    </span>
                    <span className="rounded-full bg-[#FFC629] px-3 py-1 text-[11px] font-extrabold text-[#14181A] uppercase">
                      45 Min Service
                    </span>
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
