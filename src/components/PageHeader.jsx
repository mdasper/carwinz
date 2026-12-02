import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { FloatingParticles } from "./AmbientEffects";

export default function PageHeader({ badge, title, highlight, subtitle, current }) {
  return (
    <section className="relative flex min-h-[48vh] w-full items-center overflow-hidden border-b border-[#FFC629]/20 bg-gradient-to-b from-[#111517] via-[#181E21] to-[#14181A] pt-36 pb-24 sm:min-h-[54vh]">
      <FloatingParticles />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 30%, rgba(255,198,41,0.12), transparent 50%)",
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <Link to="/" className="hover:text-[#FFC629]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#FFC629]" />
          <span className="text-[#FFC629]">{current}</span>
        </nav>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block rounded-full border border-[#FFC629]/35 bg-[#FFC629]/10 px-4 py-1 text-[11px] font-bold tracking-[0.22em] text-[#FFC629] uppercase"
        >
          {badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="font-display mt-3 text-3xl font-black text-white sm:text-5xl lg:text-6xl"
        >
          {title} <span className="text-[#FFC629]">{highlight}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
