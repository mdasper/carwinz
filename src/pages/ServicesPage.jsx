import { Calendar, Check, Clock, MessageCircle, Shield, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import ProcessSection from "../components/ProcessSection";
import { FoamWashAnimatedBanner } from "../components/TabAnimatedBanners";
import { HeadingReveal, ImageReveal, SmoothHoverCard } from "../components/MotionReveal";
import { SERVICES, buildWhatsAppUrl } from "../data";
import MagneticButton from "../components/MagneticButton";

const CARE_SCHEDULE = [
  {
    interval: "Every 7–10 Days",
    service: "Normal Water Wash or Snow Foam Wash",
    tip: "Removes corrosive bird droppings, tree sap, and highway dust before they etch clear coat.",
  },
  {
    interval: "Every 30 Days",
    service: "Full Cleaning + Water Wash",
    tip: "Keeps AC vents, floor mats, and leather/fabric seats fresh, hygienic, and allergen-free.",
  },
  {
    interval: "Every 5,000–7,000 km",
    service: "Computerized 3D Wheel Alignment",
    tip: "Prevents uneven tyre wear and maintains crisp straight-line steering stability.",
  },
  {
    interval: "Every 4–6 Months",
    service: "Signature Wash or Full Detailing",
    tip: "Restores deep wet-look gloss and replenishes hydrophobic UV paint protection.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="Luxury Auto Studio Treatments"
        title="Our Premium"
        highlight="Car Care Services"
        subtitle="From quick high-pressure water washes to multi-stage paint correction and 3D laser wheel alignment — every treatment uses pH-neutral products and scratch-free microfiber workflows."
        current="Services"
      />

      {/* Full-width Detailed Service Cards */}
      <section className="w-full bg-[#14181A] py-20">
        <div className="w-full space-y-10 px-4 sm:px-8 lg:px-12">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className={`glass-card overflow-hidden rounded-3xl ${
                service.highlight
                  ? "border-2 border-[#FFC629]/70 shadow-[0_0_40px_rgba(255,198,41,0.16)]"
                  : ""
              }`}
            >
              <div className="grid items-stretch lg:grid-cols-12">
                <div
                  className={`relative min-h-[260px] overflow-hidden lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <ImageReveal
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14181A]/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-[#FFC629] px-3.5 py-1 text-xs font-extrabold tracking-wider text-[#14181A] uppercase">
                    {service.tag}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1F2528] px-3 py-1 text-[#FFD95A]">
                        <Clock className="h-3.5 w-3.5" />
                        Duration: {service.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1F2528] px-3 py-1">
                        <Shield className="h-3.5 w-3.5 text-[#FFC629]" />
                        {service.recommendedFor}
                      </span>
                    </div>

                    <h2 className="font-display mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {service.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#FFC629]" />
                      <span>
                        <strong className="text-slate-200">Products & Tools:</strong>{" "}
                        {service.productsUsed}
                      </span>
                    </div>

                    <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {service.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-[#14181A]/70 p-3 text-xs text-slate-200 sm:text-sm"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFC629]/15 text-[#FFC629]">
                            <Check className="h-3 w-3" />
                          </span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <MagneticButton
                      as="a"
                      href={buildWhatsAppUrl(
                        `Hi Car Winz Car Care! I'd like to book: ${service.title}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs tracking-wider uppercase"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Book {service.title}
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <FoamWashAnimatedBanner />

      {/* Extra Section: Recommended Care Schedule */}
      <section className="w-full bg-[#181D20] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
              Maintenance Guide
            </span>
            <div className="mt-2">
              <HeadingReveal>
                <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  Recommended <span className="text-[#FFC629]">Care Schedule</span>
                </h2>
              </HeadingReveal>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_SCHEDULE.map((item, idx) => (
              <SmoothHoverCard key={item.interval} delay={idx * 0.08}>
                <div className="glass-card glass-card-hover h-full rounded-2xl p-6">
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#FFC629] uppercase">
                    <Calendar className="h-4 w-4" />
                    {item.interval}
                  </div>
                  <h3 className="font-display mt-3 text-lg font-bold text-white">
                    {item.service}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.tip}
                  </p>
                </div>
              </SmoothHoverCard>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
    </>
  );
}
