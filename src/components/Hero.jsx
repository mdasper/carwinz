import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "../data";
import heroStudioImg from "../assets/hero-studio.jpg";
import { FloatingParticles } from "./AmbientEffects";
import MagneticButton from "./MagneticButton";

const HEADLINE_WORDS = [
  "Redefining",
  "Luxury,",
  "One",
  "Shine",
  "at",
  "a",
  "Time",
];

export default function Hero({ ready = true }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 22;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setParallax({ x, y });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#14181A] pt-28 pb-20 sm:min-h-screen sm:pt-24 sm:pb-16"
    >
      {/* Photorealistic Luxury Studio Backdrop with Smooth Mouse Parallax */}
      <motion.div
        animate={{
          x: -parallax.x,
          y: -parallax.y,
          scale: 1.06,
        }}
        transition={{ type: "spring", stiffness: 55, damping: 20 }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroStudioImg}
          alt="Car Winz Car Care Luxury Detailing Studio"
          className="h-full w-full object-cover object-center opacity-80"
        />
      </motion.div>

      {/* Studio Vignette & Readability Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(circle at 75% 45%, rgba(255,198,41,0.14), transparent 48%), linear-gradient(90deg, rgba(11,14,16,0.97) 0%, rgba(11,14,16,0.84) 52%, rgba(11,14,16,0.42) 100%)",
        }}
      />

      {/* Subtle Floating Foam Bubbles & Gold Sparkles */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <FloatingParticles />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B6F23A]/35 bg-[#0B0E10]/80 px-4 py-1.5 text-xs font-semibold text-[#B6F23A] backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#B6F23A]" />
            Pick &amp; Drop Available in Natham
          </motion.div>

          {/* Split-Text Headline Reveal */}
          <h1 className="font-display text-3xl leading-[1.1] font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            {HEADLINE_WORDS.map((word, idx) => {
              const isGold = word === "Luxury," || word === "Shine";
              return (
                <span key={idx} className="mr-2 inline-block overflow-hidden sm:mr-3">
                  <motion.span
                    initial={{ y: "110%", opacity: 0 }}
                    animate={ready ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.1 + idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      isGold
                        ? "bg-gradient-to-r from-[#FFD95A] via-[#FFC629] to-[#E0A800] bg-clip-text text-transparent"
                        : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-5 text-base font-medium text-slate-200 sm:text-lg"
          >
            {BUSINESS_INFO.subtitle} —{" "}
            <span className="text-[#FFC629]">{BUSINESS_INFO.city}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-2 max-w-xl text-sm text-slate-300"
          >
            Near JPM Lodge, Natham. Studio-grade snow foam wash, swirl-free
            detailing, and computerized 3D wheel alignment.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="a"
              href={buildWhatsAppUrl(
                "Hi Car Winz Car Care! I'd like to book a car wash/detailing slot."
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-gold inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm shadow-lg shadow-[#FFC629]/20"
            >
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
            </MagneticButton>

            <Link
              to="/services"
              className="btn-lime-ghost inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm backdrop-blur-md"
            >
              View Services
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#stats"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-medium tracking-widest text-slate-300 uppercase hover:text-[#FFC629]"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 text-[#FFC629]" />
      </motion.a>
    </section>
  );
}
