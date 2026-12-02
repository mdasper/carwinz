import { Link } from "react-router-dom";
import { ArrowRight, Droplets, Gauge, Images, IndianRupee, ShieldCheck, Sparkles } from "lucide-react";
import Hero from "../components/Hero";
import StatsStrip from "../components/StatsStrip";
import PickAndDropBanner from "../components/PickAndDropBanner";
import WhyChooseUs from "../components/WhyChooseUs";
import ReviewsSection from "../components/ReviewsSection";
import { SmoothFadeUp, SmoothHoverCard } from "../components/MotionReveal";

const EXPLORE_CARDS = [
  {
    title: "7 Specialized Car Services",
    desc: "Normal Water Wash, Full Cleaning, Snow Foam, Signature Wash, Full Detailing & Pick-and-Drop.",
    to: "/services",
    icon: Sparkles,
    cta: "Explore Services",
  },
  {
    title: "3D Laser Wheel Alignment",
    desc: "Computerized camber, caster & toe calibration for smoother steering and longer tyre life.",
    to: "/alignment",
    icon: Gauge,
    cta: "View Alignment",
  },
  {
    title: "Sedan & SUV Pricing",
    desc: "Transparent upfront rates starting at ₹500 with custom detailing & alignment quotes.",
    to: "/pricing",
    icon: IndianRupee,
    cta: "Check Pricing",
  },
  {
    title: "Transformations & Gallery",
    desc: "Interactive Before/After sliders and real studio bay showcase from Natham.",
    to: "/before-after",
    icon: Images,
    cta: "See Results",
  },
];

const STUDIO_STANDARDS = [
  {
    icon: Droplets,
    title: "pH-7.0 Snow Foam",
    detail: "Safe for ceramic coatings, PPF, and factory clear coats without stripping wax.",
  },
  {
    icon: ShieldCheck,
    title: "1200 GSM Microfiber",
    detail: "Separate color-coded plush towels for paint, glass, interiors, and alloys.",
  },
  {
    icon: Gauge,
    title: "3D Optical Sensors",
    detail: "0.02° alignment precision with digital before & after geometry reports.",
  },
  {
    icon: Sparkles,
    title: "Studio Light Check",
    detail: "Every car passes a 360° high-CRI inspection before key handover.",
  },
];

export default function HomePage({ ready = true }) {
  return (
    <>
      <Hero ready={ready} />
      <StatsStrip />

      {/* Full-width Studio Directory Strip */}
      <section className="w-full bg-[#14181A] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
                Explore Our Studio
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Everything Your Car{" "}
                <span className="text-[#FFC629]">Deserves</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-400">
              Navigate to any dedicated section below for full package checklists,
              3D wheel alignment specs, interactive before/after sliders, and instant WhatsApp booking.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <SmoothHoverCard key={card.to} delay={idx * 0.08} className="h-full">
                  <Link
                    to={card.to}
                    className="glass-card glass-card-hover group flex h-full flex-col justify-between rounded-3xl p-6"
                  >
                    <div>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFC629]/30 bg-[#FFC629]/10 text-[#FFC629] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {card.desc}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#FFC629] uppercase transition-transform group-hover:translate-x-1">
                      {card.cta}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </SmoothHoverCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Extra Section: Studio Equipment & Quality Standards */}
      <section className="w-full border-t border-white/5 bg-[#181D20] py-16">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
                Studio Standards
              </span>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                Built Around <span className="text-[#FFC629]">Paint-Safe Care</span>
              </h2>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_STANDARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <SmoothHoverCard key={item.title} delay={idx * 0.08}>
                  <div className="glass-card glass-card-hover h-full rounded-2xl p-5">
                    <Icon className="h-6 w-6 text-[#FFC629]" />
                    <h3 className="font-display mt-3 text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </SmoothHoverCard>
              );
            })}
          </div>
        </div>
      </section>

      <PickAndDropBanner />
      <WhyChooseUs />
      <ReviewsSection />
    </>
  );
}
