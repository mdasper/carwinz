import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, MapPin, MessageCircle, Star } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "../data";
import heroStudioImg from "../assets/hero-studio.jpg";
import MagneticButton from "./MagneticButton";

const HEADLINE_WORDS = [
  "Clean",
  "Cars,",
  "Happy",
  "Drives.",
];

export default function Hero({ ready = true }) {
  const parallaxDisabled = useRef(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 24, mass: 0.8 });

  const imgX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const imgY = useTransform(smoothY, [-1, 1], [-8, 8]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    parallaxDisabled.current =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleMouseMove = (e) => {
    if (parallaxDisabled.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Subtle warm gold radial accent */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 30%, rgba(255,198,41,0.16), transparent 50%)",
        }}
      />

      <div className="relative z-10 grid w-full items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Storytelling Copy */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.4 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Pick &amp; Drop Available in Natham
          </motion.div>

          <h1 className="font-display text-4xl leading-[1.08] font-black tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl">
            {HEADLINE_WORDS.map((word, idx) => {
              const isGold = word === "Happy" || word === "Drives.";
              return (
                <span key={idx} className="mr-2.5 inline-block overflow-hidden sm:mr-3">
                  <motion.span
                    initial={{ y: "110%", opacity: 0 }}
                    animate={ready ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                    transition={{
                      duration: isMobile ? 0.38 : 0.5,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${isGold ? "text-[#D99B00]" : ""}`}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-4 max-w-lg text-base font-medium text-slate-600 sm:text-lg"
          >
            Redefining Luxury — Snow Foam Wash, Interior Deep Clean &amp; 3D
            Wheel Alignment in Natham.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="a"
              href={buildWhatsAppUrl(
                "Hi Car Winz Car Care! I'd like to book a car wash/detailing slot."
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-gold inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm shadow-md"
            >
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
            </MagneticButton>

            <Link
              to="/services"
              className="btn-lime-ghost inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm"
            >
              Explore Services
              <ArrowRight className="h-4 w-4 text-[#D99B00]" />
            </Link>
          </motion.div>

          {/* Compact Trust Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-5 text-xs font-medium text-slate-600"
          >
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-[#FFC629] text-[#FFC629]" />
              <strong className="text-[#0F172A]">{BUSINESS_INFO.rating}★</strong> Rated Studio
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#D99B00]" />
              Near JPM Lodge, Natham
            </span>
          </motion.div>
        </div>

        {/* Right Visual Showcase */}
        <div className="lg:col-span-6">
          <motion.div
            style={isMobile ? undefined : { x: imgX, y: imgY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-2xl shadow-slate-300/50"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <img
                src={heroStudioImg}
                alt="Car Winz Car Care Studio in Natham"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between text-white">
                <span className="rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold text-[#0F172A] backdrop-blur-sm">
                  Mon – Sat • {BUSINESS_INFO.timings}
                </span>
                <span className="rounded-full bg-[#FFC629] px-3.5 py-1 text-xs font-extrabold text-[#0F172A]">
                  Wash from ₹500
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
