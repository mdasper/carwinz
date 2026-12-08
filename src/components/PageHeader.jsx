import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHeader({ badge, title, highlight, subtitle, current }) {
  return (
    <section className="relative flex min-h-[40vh] w-full items-center overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] pt-32 pb-16 sm:min-h-[44vh]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 85% 25%, rgba(255,198,41,0.16), transparent 48%)",
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Link to="/" className="hover:text-[#0F172A]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D99B00]" />
          <span className="font-semibold text-[#D99B00]">{current}</span>
        </nav>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block rounded-full border border-[#FFC629]/50 bg-[#FFC629]/15 px-4 py-1 text-[11px] font-bold tracking-[0.22em] text-[#9A6E00] uppercase"
        >
          {badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="font-display mt-3 text-3xl font-black text-[#0F172A] sm:text-5xl lg:text-6xl"
        >
          {title} <span className="text-[#D99B00]">{highlight}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
