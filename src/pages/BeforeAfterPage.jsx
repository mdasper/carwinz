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
      <section className="w-full bg-white py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.24em] text-[#D99B00] uppercase">
                Treatment Breakdown
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                How We Achieve <span className="text-[#D99B00]">Showroom Gloss</span>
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
                className="glass-card space-y-4 rounded-3xl p-7"
              >
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5">
                    <span className="block text-[11px] font-bold tracking-wider text-rose-700 uppercase">
                      Initial Condition
                    </span>
                    <p className="mt-1 text-slate-700">{item.caseStudy.challenge}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                    <span className="block text-[11px] font-bold tracking-wider text-[#D99B00] uppercase">
                      Car Winz Treatment
                    </span>
                    <p className="mt-1 text-slate-700">{item.caseStudy.solution}</p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
                    <span className="block text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
                      Final Result
                    </span>
                    <p className="mt-1 font-medium text-[#0F172A]">{item.caseStudy.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Section: Paint & Cabin Protection Tips */}
      <section className="w-full border-t border-slate-200 bg-[#F8FAFC] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.24em] text-[#D99B00] uppercase">
              Expert Advice
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Keep That Gloss <span className="text-[#D99B00]">Longer</span>
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROTECTION_TIPS.map((tip, idx) => (
              <SmoothHoverCard key={tip.title} delay={idx * 0.08}>
                <div className="glass-card glass-card-hover h-full rounded-2xl p-6">
                  <ShieldCheck className="h-6 w-6 text-[#D99B00]" />
                  <h3 className="font-display mt-3 text-lg font-bold text-[#0F172A]">
                    {tip.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{tip.detail}</p>
                </div>
              </SmoothHoverCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
