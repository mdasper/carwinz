import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export function SmoothFadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SmoothHoverCard({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay, ease: LUXURY_EASE }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 280, damping: 22 } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
