import { ShieldCheck } from "lucide-react";
import PageHeader from "../components/PageHeader";
import BeforeAfterSection from "../components/BeforeAfterSection";
import { PolishShineAnimatedBanner } from "../components/TabAnimatedBanners";
import { SmoothHoverCard } from "../components/MotionReveal";
import { BEFORE_AFTER_ITEMS, buildWhatsAppUrl } from "../data";
import MagneticButton from "../components/MagneticButton";

const PROTECTION_TIPS = [
  {
    title: "Never Dry-Wipe Dust",
    detail: "Wiping dry dust with a cloth drags grit across clear coat, creating permanent swirl marks.",
  },
  {
    title: "Rinse Hard Water Promptly",
    detail: "Borewell water left drying in direct sunlight leaves mineral rings that require machine polishing.",
  },
  {
    title: "Condition Cabin Plastics",
    detail: "Tamil Nadu summer heat fades dashboards quickly — matte UV dressing keeps leather and trim supple.",
  },
  {
    title: "Wax Every 90 Days",
    detail: "A fresh hydrophobic wax or sealant layer makes mud and rain slide off effortlessly.",
  },
];

export default function BeforeAfterPage() {
  return (
    <>
      <PageHeader
        badge="Real Studio Transformations"
        title="Before &"
        highlight="After Results"
        subtitle="Inspect our exterior snow foam, interior leather conditioning, and detailing transformations up close using the interactive comparison sliders."
        current="Before / After"
      />

      <BeforeAfterSection />

      <PolishShineAnimatedBanner />

      {/* Detailed Restoration Breakdowns */}
      <section className="w-full bg-[#181D20] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
                Treatment Breakdown
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                How We Achieve <span className="text-[#FFC629]">Showroom Gloss</span>
              </h2>
            </div>
            <MagneticButton
              as="a"
              href={buildWhatsAppUrl(
                "Hi Car Winz Car Care! I'd like to book a Full Cleaning / Detailing session."
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-gold rounded-full px-6 py-3 text-xs tracking-wider uppercase"
            >
              Book Transformation
            </MagneticButton>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {BEFORE_AFTER_ITEMS.map((item) => (
              <div
                key={item.id}
                className="glass-card rounded-3xl p-7 space-y-4"
              >
                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="rounded-xl border border-white/10 bg-[#14181A]/70 p-3.5">
                    <span className="block text-[11px] font-bold tracking-wider text-rose-400 uppercase">
                      Initial Condition
                    </span>
                    <p className="mt-1 text-slate-300">{item.caseStudy.challenge}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#14181A]/70 p-3.5">
                    <span className="block text-[11px] font-bold tracking-wider text-[#FFC629] uppercase">
                      Car Winz Treatment
                    </span>
                    <p className="mt-1 text-slate-300">{item.caseStudy.solution}</p>
                  </div>
                  <div className="rounded-xl border border-[#FFC629]/30 bg-[#FFC629]/10 p-3.5">
                    <span className="block text-[11px] font-bold tracking-wider text-[#FFD95A] uppercase">
                      Final Result
                    </span>
                    <p className="mt-1 font-medium text-white">{item.caseStudy.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Section: Paint & Cabin Protection Tips */}
      <section className="w-full border-t border-white/5 bg-[#14181A] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
              Expert Advice
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Keep That Gloss <span className="text-[#FFC629]">Longer</span>
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROTECTION_TIPS.map((tip, idx) => (
              <SmoothHoverCard key={tip.title} delay={idx * 0.08}>
                <div className="glass-card glass-card-hover h-full rounded-2xl p-6">
                  <ShieldCheck className="h-6 w-6 text-[#FFC629]" />
                  <h3 className="font-display mt-3 text-lg font-bold text-white">
                    {tip.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">{tip.detail}</p>
                </div>
              </SmoothHoverCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
