import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Droplets, Gauge, Sparkles } from "lucide-react";
import Hero from "../components/Hero";
import StatsStrip from "../components/StatsStrip";
import BeforeAfterSection from "../components/BeforeAfterSection";
import PickAndDropBanner from "../components/PickAndDropBanner";
import ReviewsSection from "../components/ReviewsSection";
import { SmoothHoverCard, HeadingReveal } from "../components/MotionReveal";
import { SERVICES } from "../data";
import detailingImg from "../assets/detailing-polish.jpg";

const FEATURED_SERVICES = SERVICES.slice(0, 4);

const STORY_HIGHLIGHTS = [
  { icon: Droplets, label: "pH-7.0 Snow Foam" },
  { icon: Gauge, label: "3D Laser Alignment" },
  { icon: Sparkles, label: "1200 GSM Microfiber" },
];

export default function HomePage({ ready = true }) {
  return (
    <>
      <Hero ready={ready} />
      <StatsStrip />

      {/* Visual Story Split: Less text, immediate visual clarity */}
      <section className="w-full bg-white py-20">
        <div className="grid w-full items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <div className="glass-card overflow-hidden rounded-3xl p-2.5">
              <img
                src={detailingImg}
                alt="Car Winz Precision Polish"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-bold tracking-[0.22em] text-[#D99B00] uppercase">
              Why Car Winz
            </span>
            <div className="mt-2">
              <HeadingReveal>
                <h2 className="font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                  Natham’s Studio for{" "}
                  <span className="text-[#D99B00]">Spotless Cars</span>
                </h2>
              </HeadingReveal>
            </div>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              No harsh brushes or rushed wiping — just safe snow foam, deep
              cabin care, and precision 3D wheel alignment.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {STORY_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-[#0F172A]"
                  >
                    <Icon className="h-4 w-4 text-[#D99B00]" />
                    {item.label}
                  </span>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs tracking-wider uppercase"
              >
                See All 7 Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] underline decoration-[#FFC629] decoration-2 underline-offset-4 hover:text-[#D99B00]"
              >
                <CheckCircle2 className="h-4 w-4 text-[#D99B00]" />
                View Sedan &amp; SUV Rates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Scannable Visual Service Cards */}
      <section className="w-full border-y border-slate-200 bg-[#F8FAFC] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.22em] text-[#D99B00] uppercase">
                Care Options
              </span>
              <HeadingReveal>
                <h2 className="font-display mt-1 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                  Choose Your <span className="text-[#D99B00]">Treatment</span>
                </h2>
              </HeadingReveal>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#D99B00] uppercase hover:underline"
            >
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SERVICES.map((srv, idx) => (
              <SmoothHoverCard key={srv.id} delay={idx * 0.06} className="h-full">
                <Link
                  to="/services"
                  className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold text-[#0F172A] uppercase shadow-xs">
                      {srv.duration}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0F172A]">
                        {srv.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {srv.recommendedFor}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#D99B00]">
                      View Details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </SmoothHoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Before / After Visual Proof */}
      <BeforeAfterSection />

      <PickAndDropBanner />
      <ReviewsSection />
    </>
  );
}
