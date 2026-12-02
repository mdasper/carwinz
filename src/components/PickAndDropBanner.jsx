import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "../data";
import MagneticButton from "./MagneticButton";

export default function PickAndDropBanner() {
  return (
    <section className="relative w-full overflow-hidden border-y border-[#FFC629]/25 bg-gradient-to-r from-[#14181A] via-[#22282C] to-[#14181A] py-16">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#FFC629]/15 px-3.5 py-1 text-xs font-bold tracking-widest text-[#FFC629] uppercase">
                Doorstep Pick & Drop
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                Too busy? We pick up your car and drop it back{" "}
                <span className="text-[#FFC629]">sparkling clean.</span>
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Available across Natham & nearby areas. Safe, insured handling
                from your home or office straight to our detailing bay.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFC629]/45 bg-[#14181A]/80 px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition hover:border-[#FFC629] hover:text-[#FFC629]"
              >
                <Phone className="h-4 w-4 text-[#FFC629]" />
                Call Now
              </a>
              <MagneticButton
                as="a"
                href={buildWhatsAppUrl(
                  "Hi Car Winz Car Care! I'd like to schedule a Pick-and-Drop car wash service."
                )}
                target="_blank"
                rel="noreferrer"
                className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs tracking-wider uppercase"
              >
                <MessageCircle className="h-4 w-4" />
                Request Pick & Drop
              </MagneticButton>
            </div>
          </div>

          {/* Animated Road & Driving Car Track */}
          <div className="relative mt-10 h-14 overflow-hidden rounded-xl border border-white/10 bg-[#101416]">
            {/* Dashed Road Line */}
            <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 border-t-2 border-dashed border-[#FFC629]/40" />

            {/* Moving Car */}
            <motion.div
              animate={{ x: ["-15%", "112%"] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 -translate-y-1/2"
            >
              <svg
                width="96"
                height="36"
                viewBox="0 0 96 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Headlight Beam */}
                <polygon
                  points="88,18 96,12 96,26"
                  fill="rgba(255, 217, 90, 0.35)"
                />
                {/* Car Body */}
                <path
                  d="M10 22 L18 11 C20 8 24 7 30 7 L56 7 C62 7 66 9 72 15 L84 17 C88 18 90 21 90 25 L86 27 L10 27 Z"
                  fill="#FFC629"
                />
                {/* Windows */}
                <path
                  d="M24 10 L54 10 L63 16 L20 16 Z"
                  fill="#14181A"
                />
                {/* Wheels */}
                <circle cx="26" cy="27" r="6.5" fill="#14181A" stroke="#FFD95A" strokeWidth="2" />
                <circle cx="72" cy="27" r="6.5" fill="#14181A" stroke="#FFD95A" strokeWidth="2" />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
