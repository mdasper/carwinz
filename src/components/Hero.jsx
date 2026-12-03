import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "../data";
import heroStudioImg from "../assets/hero-studio.jpg";
import heroCarImg from "../assets/hero-car.png";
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
  const parallaxDisabled = useRef(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 24, mass: 0.8 });

  // 2.5D depth transforms (background moves subtly, foreground car moves deeper)
  const bgX = useTransform(smoothX, [-1, 1], [14, -14]);
  const bgY = useTransform(smoothY, [-1, 1], [8, -8]);
  const streaksX = useTransform(smoothX, [-1, 1], [22, -22]);
  const carX = useTransform(smoothX, [-1, 1], [-26, 26]);
  const carY = useTransform(smoothY, [-1, 1], [-10, 10]);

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
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(nx);
    mouseY.set(ny);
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
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0B0E10] pt-28 pb-20 sm:min-h-screen sm:pt-24 sm:pb-16"
    >
      {/* Layer 1: Dark Garage Background */}
      <motion.div
        style={{ x: bgX, y: bgY, scale: 1.07 }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={heroStudioImg}
          alt="Car Winz Car Care Dark Garage Studio"
          className="h-full w-full object-cover object-center opacity-55"
        />
      </motion.div>

      {/* Layer 2: Animated Gold Light Streaks (transform/opacity only) */}
      <motion.div
        style={{ x: streaksX }}
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <motion.div
          animate={{ x: ["-30%", "30%", "-30%"], opacity: [0.22, 0.45, 0.22] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 left-1/4 h-[140%] w-64 rotate-[24deg] bg-gradient-to-r from-transparent via-[#FFC629]/15 to-transparent"
        />
        <motion.div
          animate={{ x: ["25%", "-25%", "25%"], opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 right-1/4 h-[140%] w-40 rotate-[24deg] bg-gradient-to-r from-transparent via-[#FFD95A]/12 to-transparent"
        />
      </motion.div>

      {/* Layer 3 & 4: 2.5D Car Cutout + Wet-Floor Reflection + Headlight Flash (Desktop only) */}
      <motion.div
        style={{ x: carX, y: carY }}
        className="pointer-events-none absolute right-[-4%] bottom-[8%] z-[2] hidden w-[62%] max-w-4xl will-change-transform md:block"
        aria-hidden="true"
      >
        <motion.div
          initial={{ x: "26%", opacity: 0 }}
          animate={ready ? { x: "0%", opacity: 1 } : { x: "26%", opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Main Car Cutout */}
          <img
            src={heroCarImg}
            alt=""
            className="relative z-10 w-full object-contain mix-blend-screen brightness-110 contrast-110"
          />

          {/* Single Headlight Flash Pulse when car settles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={
              ready
                ? { opacity: [0, 0.95, 0], scale: [0.7, 1.25, 1.4] }
                : { opacity: 0 }
            }
            transition={{ duration: 0.55, delay: 0.85, ease: "easeOut" }}
            className="absolute top-[52%] left-[19%] z-20 h-16 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#FFF7D6] via-[#FFC629]/55 to-transparent blur-md"
          />

          {/* Wet-Floor Reflection (Flipped, Masked, 25% opacity) */}
          <img
            src={heroCarImg}
            alt=""
            className="pointer-events-none -mt-6 w-full origin-top -scale-y-100 object-contain opacity-25 mix-blend-screen"
            style={{
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 65%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 65%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Studio Vignette & Readability Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(circle at 75% 45%, rgba(255,198,41,0.12), transparent 50%), linear-gradient(90deg, rgba(11,14,16,0.97) 0%, rgba(11,14,16,0.82) 48%, rgba(11,14,16,0.22) 100%)",
        }}
      />

      {/* Layer 5: Water Mist Particles */}
      <div className="pointer-events-none absolute inset-0 z-[4]">
        <FloatingParticles />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, delay: isMobile ? 0 : 1.0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B6F23A]/35 bg-[#0B0E10]/80 px-4 py-1.5 text-xs font-semibold text-[#B6F23A] backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#B6F23A]" />
            Pick &amp; Drop Available in Natham
          </motion.div>

          {/* Split-Text Headline Reveal (immediate on mobile, after car settles on desktop) */}
          <h1 className="font-display text-3xl leading-[1.1] font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            {HEADLINE_WORDS.map((word, idx) => {
              const isGold = word === "Luxury," || word === "Shine";
              return (
                <span key={idx} className="mr-2 inline-block overflow-hidden sm:mr-3">
                  <motion.span
                    initial={{ y: "110%", opacity: 0 }}
                    animate={ready ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                    transition={{
                      duration: isMobile ? 0.45 : 0.6,
                      delay: isMobile ? idx * 0.03 : 1.05 + idx * 0.055,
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
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{
              duration: 0.5,
              delay: isMobile ? 0.15 : 1.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 text-base font-medium text-slate-200 sm:text-lg"
          >
            {BUSINESS_INFO.subtitle} —{" "}
            <span className="text-[#FFC629]">{BUSINESS_INFO.city}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{
              duration: 0.5,
              delay: isMobile ? 0.2 : 1.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-2 max-w-xl text-sm text-slate-300"
          >
            Near JPM Lodge, Natham. Studio-grade snow foam wash, swirl-free
            detailing, and computerized 3D wheel alignment.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{
              duration: 0.5,
              delay: isMobile ? 0.25 : 1.65,
              ease: [0.22, 1, 0.36, 1],
            }}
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
