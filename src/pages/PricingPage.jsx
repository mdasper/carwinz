import { Check, Minus, Sparkles } from "lucide-react";
import PageHeader from "../components/PageHeader";
import PricingSection from "../components/PricingSection";
import { ValuePackageAnimatedBanner } from "../components/TabAnimatedBanners";
import { SmoothHoverCard } from "../components/MotionReveal";
import { PRICING_COMPARISON, buildWhatsAppUrl } from "../data";

function CellValue({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="mx-auto h-4 w-4 text-slate-300" />;
  }
  return <span className="text-xs font-semibold text-[#D99B00]">{value}</span>;
}

const ADDONS = [
  {
    name: "Headlight Restoration",
    desc: "Removes yellowing & oxidation haze for brighter night visibility.",
  },
  {
    name: "Engine Bay Dressing",
    desc: "Safe low-moisture degrease + satin non-greasy plastic protection.",
  },
  {
    name: "Windshield Rain Repellent",
    desc: "Hydrophobic glass treatment that beads monsoon rain at highway speeds.",
  },
  {
    name: "Tar & Bug Removal",
    desc: "Gentle citrus-based solvent lift for lower doors and front bumpers.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        badge="Upfront Sedan & SUV Rates"
        title="Transparent"
        highlight="Packages & Pricing"
        subtitle="Choose your vehicle category below for instant Sedan or SUV pricing. Every package uses genuine studio-grade washes, waxes, and microfiber care."
        current="Pricing"
      />

      <PricingSection />

      <ValuePackageAnimatedBanner />

      {/* Detailed Feature Comparison Matrix */}
      <section className="w-full bg-white py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-8">
            <span className="text-xs font-bold tracking-[0.24em] text-[#D99B00] uppercase">
              Side-by-Side Comparison
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Compare <span className="text-[#D99B00]">Wash Packages</span>
            </h2>
          </div>

          <div className="glass-card overflow-x-auto rounded-3xl">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-bold tracking-wider text-[#0F172A] uppercase">
                  <th className="px-6 py-4">Included Feature</th>
                  <th className="px-6 py-4 text-center">Normal Water Wash</th>
                  <th className="px-6 py-4 text-center">Full Cleaning + Wash</th>
                  <th className="px-6 py-4 text-center">Signature Wash</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PRICING_COMPARISON.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-700">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CellValue value={row.normal} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CellValue value={row.full} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <CellValue value={row.signature} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Extra Section: Popular Add-On Treatments */}
      <section className="w-full border-t border-slate-200 bg-[#F8FAFC] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.24em] text-[#D99B00] uppercase">
              Custom Upgrades
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Popular <span className="text-[#D99B00]">Add-On Treatments</span>
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADDONS.map((addon, idx) => (
              <SmoothHoverCard key={addon.name} delay={idx * 0.08}>
                <div className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <Sparkles className="h-5 w-5 text-[#D99B00]" />
                    <h3 className="font-display mt-3 text-lg font-bold text-[#0F172A]">
                      {addon.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{addon.desc}</p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Car Winz Car Care! Please share the price for add-on: ${addon.name}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-block text-xs font-bold tracking-wider text-[#D99B00] uppercase hover:underline"
                  >
                    Ask Price on WhatsApp →
                  </a>
                </div>
              </SmoothHoverCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
