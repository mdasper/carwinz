import { AlertTriangle, CheckCircle2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import WheelAlignmentSection from "../components/WheelAlignmentSection";
import { LaserAlignmentAnimatedBanner } from "../components/TabAnimatedBanners";
import { SmoothHoverCard } from "../components/MotionReveal";
import { ALIGNMENT_SYMPTOMS, ALIGNMENT_TECH_SPECS, buildWhatsAppUrl } from "../data";
import MagneticButton from "../components/MagneticButton";

const ALIGNMENT_WORKFLOW = [
  {
    step: "01",
    title: "Tyre & Suspension Inspection",
    detail: "We check tyre tread depth, air pressure, ball joints, and tie-rod ends before calibration.",
  },
  {
    step: "02",
    title: "3D Target Sensor Mounting",
    detail: "Scratch-free wheel clamps with optical targets are mounted onto all 4 alloy/steel rims.",
  },
  {
    step: "03",
    title: "Precision Camber & Toe Adjustment",
    detail: "Technicians adjust factory spec angles on our hydraulic lift down to 0.01° accuracy.",
  },
  {
    step: "04",
    title: "Steering Lock & Test Report",
    detail: "Steering wheel is centered and you receive a clear before-and-after alignment printout.",
  },
];

export default function AlignmentPage() {
  return (
    <>
      <PageHeader
        badge="3D Computerized Precision"
        title="Wheel Alignment"
        highlight="& Geometry Care"
        subtitle="Laser-calibrated 4-wheel alignment for sedans, hatchbacks, and SUVs in Natham & Dindigul — improving fuel mileage, steering comfort, and tyre longevity."
        current="Wheel Alignment"
      />

      <WheelAlignmentSection />

      <LaserAlignmentAnimatedBanner />

      {/* Technical Camber / Caster / Toe Breakdown */}
      <section className="w-full bg-white py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.24em] text-[#D99B00] uppercase">
              How 3D Alignment Works
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              The 3 Angles We <span className="text-[#D99B00]">Calibrate</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {ALIGNMENT_TECH_SPECS.map((spec, idx) => (
              <SmoothHoverCard key={spec.title} delay={idx * 0.1}>
                <div className="glass-card glass-card-hover h-full rounded-3xl p-7">
                  <span className="text-xs font-bold tracking-widest text-[#D99B00] uppercase">
                    {spec.metric}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-bold text-[#0F172A]">
                    {spec.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {spec.detail}
                  </p>
                </div>
              </SmoothHoverCard>
            ))}
          </div>

          {/* Symptoms Checklist */}
          <div className="glass-card mt-12 rounded-3xl p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#D99B00] uppercase">
                  <AlertTriangle className="h-4 w-4" />
                  Warning Signs
                </div>
                <h3 className="font-display mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  When Does Your Car Need Alignment?
                </h3>
              </div>
              <MagneticButton
                as="a"
                href={buildWhatsAppUrl(
                  "Hi Car Winz Car Care! I'd like to book a 3D Wheel Alignment check for my car."
                )}
                target="_blank"
                rel="noreferrer"
                className="btn-gold shrink-0 rounded-full px-7 py-3.5 text-xs tracking-wider uppercase"
              >
                Schedule 45-Min Check
              </MagneticButton>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ALIGNMENT_SYMPTOMS.map((sym, idx) => (
                <div
                  key={sym}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-slate-700"
                >
                  <span className="font-display text-base font-black text-[#D99B00]">
                    0{idx + 1}
                  </span>
                  <span>{sym}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Extra Section: 4-Step Alignment Bay Workflow */}
      <section className="w-full border-t border-slate-200 bg-[#F8FAFC] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.24em] text-[#D99B00] uppercase">
              Bay Procedure
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              4-Step <span className="text-[#D99B00]">Alignment Workflow</span>
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ALIGNMENT_WORKFLOW.map((item, idx) => (
              <SmoothHoverCard key={item.step} delay={idx * 0.08}>
                <div className="glass-card glass-card-hover h-full rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-black text-[#D99B00]">
                      {item.step}
                    </span>
                    <CheckCircle2 className="h-5 w-5 text-[#D99B00]" />
                  </div>
                  <h3 className="font-display mt-3 text-lg font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
                </div>
              </SmoothHoverCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
