import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export function SmoothFadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SmoothHoverCard({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.48, delay, ease: LUXURY_EASE }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 280, damping: 22 } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeadingReveal({ children, className = "" }) {
  return (
    <div className={`relative inline-block overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.3 }}
        whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>

      {/* One-time gold shine pass (under 0.7s) */}
      <motion.span
        aria-hidden="true"
        initial={{ x: "-120%", opacity: 0 }}
        whileInView={{ x: "140%", opacity: [0, 0.65, 0] }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay: 0.12, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-y-0 left-0 w-24 skew-x-[-22deg] bg-gradient-to-r from-transparent via-[#FFD95A]/45 to-transparent"
      />
    </div>
  );
}

export function ImageReveal({ src, alt, className = "", imgClassName = "" }) {
  return (
    <motion.div
      initial={{ clipPath: "inset(8% 8% 8% 8%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: LUXURY_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: LUXURY_EASE }}
        className={imgClassName}
      />
    </motion.div>
  );
}
