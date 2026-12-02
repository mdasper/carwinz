import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { BUSINESS_INFO, GALLERY_ITEMS } from "../data";
import MagneticButton from "./MagneticButton";

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function GallerySection() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="bg-[#1A2023] py-24">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
              Studio Showcase
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              Inside Our <span className="text-[#FFC629]">Detailing Bay</span>
            </h2>
          </div>

          <MagneticButton
            as="a"
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#FFC629]/45 bg-[#14181A]/80 px-5 py-2.5 text-xs font-bold text-white transition hover:border-[#FFC629] hover:text-[#FFC629]"
          >
            <InstagramIcon className="h-4 w-4 text-[#FFC629]" />
            Follow us on Instagram {BUSINESS_INFO.instagramHandle}
          </MagneticButton>
        </div>

        {/* Masonry-style Bento Grid */}
        <div className="grid auto-rows-[220px] grid-cols-1 gap-5 md:grid-cols-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`glass-card image-shine group relative overflow-hidden rounded-3xl text-left ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14181A]/90 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
              <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between">
                <div>
                  <span className="text-[11px] font-bold tracking-widest text-[#FFC629] uppercase">
                    {item.category}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFC629]/90 text-[#14181A] opacity-0 transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl overflow-hidden rounded-3xl border border-[#FFC629]/40 bg-[#14181A]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#FFC629] hover:text-[#14181A]"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[75vh] w-full object-contain"
              />
              <div className="p-5">
                <span className="text-xs font-bold tracking-widest text-[#FFC629] uppercase">
                  {selected.category}
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {selected.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
