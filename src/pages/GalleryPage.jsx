import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Droplets, ShieldCheck, Sparkles, X, ZoomIn } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { StudioBayAnimatedBanner } from "../components/TabAnimatedBanners";
import { SmoothHoverCard } from "../components/MotionReveal";
import { BUSINESS_INFO, GALLERY_ITEMS } from "../data";
import MagneticButton from "../components/MagneticButton";

const CATEGORIES = ["All", "Foam Wash", "Detailing", "Wheel Alignment", "Interior Care"];

const STUDIO_SPECS = [
  {
    icon: Droplets,
    title: "High-Pressure Foam Bay",
    desc: "Dedicated wash bay with underbody lance, snow foam cannon, and filtered water supply.",
  },
  {
    icon: Sparkles,
    title: "Dust-Controlled Detailing Zone",
    desc: "Studio LED inspection bars designed to spot and correct even faint micro-swirls.",
  },
  {
    icon: Cpu,
    title: "3D Optical Alignment Lift",
    desc: "Heavy-duty hydraulic lift supporting hatchbacks, sedans, and full-size SUVs safely.",
  },
  {
    icon: ShieldCheck,
    title: "Final Quality Bay",
    desc: "Every vehicle goes through a final glass, tyre, and interior freshness sign-off.",
  },
];

export default function GalleryPage() {
  const [activeCat, setActiveCat] = useState("All");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const filtered =
    activeCat === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCat);

  return (
    <>
      <PageHeader
        badge="Studio Portfolio"
        title="Inside Car Winz"
        highlight="Detailing Bays"
        subtitle="Explore our wash bays, mirror-gloss paint correction, luxury cabin conditioning, and computerized 3D wheel alignment studio in Natham."
        current="Gallery"
      />

      <section className="w-full bg-white py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          {/* Category Filters + Instagram CTA */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase transition ${
                    activeCat === cat
                      ? "bg-[#FFC629] text-[#0F172A] shadow-xs"
                      : "border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#FFC629] hover:text-[#0F172A]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <MagneticButton
              as="a"
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-gold rounded-full px-6 py-2.5 text-xs tracking-wider uppercase"
            >
              Follow {BUSINESS_INFO.instagramHandle}
            </MagneticButton>
          </div>

          {/* Full-width Masonry Grid */}
          <div className="grid auto-rows-[260px] grid-cols-1 gap-5 md:grid-cols-4">
            {filtered.map((item) => (
              <motion.button
                key={item.id}
                layoutId={`gallery-card-${item.id}`}
                type="button"
                onClick={() => item.src && setSelected(item)}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`glass-card image-shine group relative overflow-hidden rounded-3xl text-left ${
                  activeCat === "All" ? item.span : "md:col-span-2"
                }`}
              >
                {item.src ? (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1F2528] via-[#181D20] to-[#14181A] p-6 text-center">
                    <span className="rounded-full border border-[#FFC629]/35 bg-[#FFC629]/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#FFC629] uppercase">
                      {item.category}
                    </span>
                    <p className="mt-3 text-xs text-slate-400">
                      Drop your real shop photo into <code className="text-[#FFC629]">src/assets/</code>
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#14181A]/90 via-transparent to-transparent" />
                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between">
                  <div>
                    <span className="text-[11px] font-bold tracking-widest text-[#FFC629] uppercase">
                      {item.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  {item.src && (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFC629] text-[#14181A] opacity-0 transition group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <StudioBayAnimatedBanner />

      {/* Extra Section: Studio Bays & Equipment */}
      <section className="w-full bg-white py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.24em] text-[#D99B00] uppercase">
              Facility Overview
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Our Studio <span className="text-[#D99B00]">Zones &amp; Equipment</span>
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_SPECS.map((spec, idx) => {
              const Icon = spec.icon;
              return (
                <SmoothHoverCard key={spec.title} delay={idx * 0.08}>
                  <div className="glass-card glass-card-hover h-full rounded-2xl p-6">
                    <Icon className="h-6 w-6 text-[#D99B00]" />
                    <h3 className="font-display mt-3 text-lg font-bold text-[#0F172A]">
                      {spec.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{spec.desc}</p>
                  </div>
                </SmoothHoverCard>
              );
            })}
          </div>
        </div>
      </section>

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
              layoutId={`gallery-card-${selected.id}`}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
                className="max-h-[78vh] w-full object-contain"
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
    </>
  );
}
