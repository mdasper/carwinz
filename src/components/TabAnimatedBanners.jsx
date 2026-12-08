import { motion } from "framer-motion";
import { Clock, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl, isStudioOpenNow } from "../data";
import MagneticButton from "./MagneticButton";

function BannerShell({ badge, title, highlight, subtitle, ctaText, waMessage, rightVisual }) {
  return (
    <section className="relative w-full overflow-hidden border-y border-slate-200 bg-[#F8FAFC] py-16">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-[#FFC629]/50 bg-[#FFC629]/15 px-3.5 py-1 text-xs font-bold tracking-widest text-[#9A6E00] uppercase">
                {badge}
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold text-[#0F172A] sm:text-3xl lg:text-4xl">
                {title} <span className="text-[#D99B00]">{highlight}</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {subtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                  className="btn-lime-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs uppercase"
                >
                  <Phone className="h-4 w-4 text-[#D99B00]" />
                  Call Now
                </a>
                <MagneticButton
                  as="a"
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs tracking-wider uppercase"
                >
                  <MessageCircle className="h-4 w-4" />
                  {ctaText}
                </MagneticButton>
              </div>
            </div>

            {/* Right Interactive Animated Visual */}
            <div className="lg:col-span-6">{rightVisual}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* 1. Services Tab: 4-Stage Wash Progress Visualizer */
export function FoamWashAnimatedBanner() {
  const stages = [
    { name: "Underbody Jet Rinse", pct: "140 Bar" },
    { name: "pH-7.0 Snow Foam", pct: "5 Min Soak" },
    { name: "Two-Bucket Wash", pct: "Scratch-Free" },
    { name: "1200 GSM Blow Dry", pct: "Spotless" },
  ];

  return (
    <BannerShell
      badge="pH-Neutral Snow Foam"
      title="Gentle on clear coat,"
      highlight="tough on road grime."
      subtitle="Every car goes through a 4-stage pH-neutral wash workflow that lifts mud and dust safely without swirl marks."
      ctaText="Book Foam Wash"
      waMessage="Hi Car Winz Car Care! I'd like to book a Snow Foam Wash."
      rightVisual={
        <div className="grid grid-cols-2 gap-3.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          {stages.map((st, idx) => (
            <motion.div
              key={st.name}
              animate={{
                borderColor: ["#E2E8F0", "#FFC629", "#E2E8F0"],
              }}
              transition={{ duration: 4, repeat: Infinity, delay: idx * 1 }}
              className="rounded-xl border bg-white p-4 shadow-xs"
            >
              <span className="font-mono text-[10px] font-bold text-[#D99B00] uppercase">
                Stage 0{idx + 1} • {st.pct}
              </span>
              <p className="mt-1 text-sm font-bold text-[#0F172A]">{st.name}</p>
            </motion.div>
          ))}
        </div>
      }
    />
  );
}

/* 2. Alignment Tab: Live 4-Wheel Telemetry HUD */
export function LaserAlignmentAnimatedBanner() {
  const wheels = [
    { pos: "Front Left", val: "0.00°", status: "Aligned" },
    { pos: "Front Right", val: "0.00°", status: "Aligned" },
    { pos: "Rear Left", val: "+0.02°", status: "Optimal" },
    { pos: "Rear Right", val: "+0.02°", status: "Optimal" },
  ];

  return (
    <BannerShell
      badge="3D Optical Calibration"
      title="Every 0.01° counts for"
      highlight="smoother, safer drives."
      subtitle="Protect expensive tyres from uneven wear and eliminate steering pull with our 45-minute computerized alignment."
      ctaText="Book 3D Alignment"
      waMessage="Hi Car Winz Car Care! I'd like to book Computerized Wheel Alignment."
      rightVisual={
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <div className="mb-3 flex items-center justify-between font-mono text-xs text-slate-500">
            <span>3D OPTICAL TELEMETRY</span>
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="font-bold text-emerald-600"
            >
              ● LASER LOCKED
            </motion.span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {wheels.map((w) => (
              <div
                key={w.pos}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs"
              >
                <div>
                  <p className="text-[11px] text-slate-500">{w.pos}</p>
                  <p className="font-mono text-base font-extrabold text-[#D99B00]">
                    {w.val}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  {w.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}

/* 3. Before / After Tab: Paint Gloss Meter */
export function PolishShineAnimatedBanner() {
  return (
    <BannerShell
      badge="Mirror Paint Correction"
      title="Erase swirl marks and"
      highlight="restore liquid gloss."
      subtitle="Multi-stage machine polishing and hydrophobic wax protection bring back deep showroom clarity."
      ctaText="Book Detailing"
      waMessage="Hi Car Winz Car Care! I'd like to book Full Car Detailing."
      rightVisual={
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-slate-700 uppercase">
              Paint Clarity &amp; Gloss Index
            </span>
            <Sparkles className="h-5 w-5 text-[#D99B00]" />
          </div>

          {[
            { label: "Swirl & Haze Removal", pct: "96%" },
            { label: "Mirror Depth Reflection", pct: "99%" },
            { label: "Hydrophobic Water Beading", pct: "98%" },
          ].map((metric, idx) => (
            <div key={metric.label}>
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="text-slate-600">{metric.label}</span>
                <span className="font-mono font-bold text-[#D99B00]">
                  {metric.pct}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  initial={{ width: "20%" }}
                  whileInView={{ width: metric.pct }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: idx * 0.12 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#E0A800] via-[#FFC629] to-[#FFD95A]"
                />
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

/* 4. Pricing Tab: Quick Rate Highlights */
export function ValuePackageAnimatedBanner() {
  const rates = [
    { name: "Normal Water Wash", sedan: "₹500", suv: "₹800" },
    { name: "Full Cleaning + Wash", sedan: "₹1,800", suv: "₹2,300" },
    { name: "Detailing & Alignment", sedan: "Custom", suv: "Quote" },
  ];

  return (
    <BannerShell
      badge="Zero Hidden Charges"
      title="Upfront Sedan & SUV rates,"
      highlight="studio-grade quality."
      subtitle="Bundle your Interior Deep Clean + Exterior Water Wash or combine Wheel Alignment for complete peace of mind."
      ctaText="Get Exact Quote"
      waMessage="Hi Car Winz Car Care! Please share your best combo quote for my car."
      rightVisual={
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          {rates.map((r, idx) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs"
            >
              <span className="text-sm font-bold text-[#0F172A]">{r.name}</span>
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="rounded bg-[#FFC629]/20 px-2.5 py-1 font-bold text-[#9A6E00]">
                  {r.sedan}
                </span>
                <span className="rounded bg-slate-100 px-2.5 py-1 font-bold text-slate-700">
                  {r.suv}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      }
    />
  );
}

/* 5. Gallery Tab: Live Studio Bay Status Board */
export function StudioBayAnimatedBanner() {
  const bays = [
    { bay: "Bay 01", work: "Snow Foam & Underbody Wash" },
    { bay: "Bay 02", work: "Rotary Paint Correction" },
    { bay: "Bay 03", work: "3D Laser Wheel Alignment" },
    { bay: "Bay 04", work: "Interior Conditioning & QC" },
  ];

  return (
    <BannerShell
      badge="Follow @carwinzcarcare"
      title="See daily transformations"
      highlight="straight from our bays."
      subtitle="Every vehicle undergoes a final studio-light inspection before delivery. Follow us on Instagram for fresh reels."
      ctaText="Book Studio Visit"
      waMessage="Hi Car Winz Car Care! I saw your gallery and want to book a service."
      rightVisual={
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:grid-cols-2">
          {bays.map((b, idx) => (
            <div
              key={b.bay}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs"
            >
              <motion.span
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.35 }}
                className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#FFC629]"
              />
              <div>
                <p className="font-mono text-[10px] font-bold text-[#D99B00] uppercase">
                  {b.bay}
                </p>
                <p className="text-xs font-semibold text-[#0F172A]">{b.work}</p>
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

/* 6. FAQ Tab: Instant WhatsApp Concierge Chat Preview */
export function SupportPulseAnimatedBanner() {
  return (
    <BannerShell
      badge="Quick Assistance"
      title="Have a specific question"
      highlight="about your car?"
      subtitle="Message our team directly on WhatsApp for custom quotes, Sunday slot availability, or Pick-and-Drop confirmation."
      ctaText="Ask on WhatsApp"
      waMessage="Hi Car Winz Car Care! I have a question about a service for my car."
      rightVisual={
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700 shadow-xs"
          >
            Hi! Is a slot available today for Full Cleaning + Wheel Alignment?
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[#FFC629]/50 bg-[#FFC629]/15 px-4 py-3 text-xs text-[#0F172A]"
          >
            <span className="mb-1 block font-bold text-[#9A6E00]">
              Car Winz Car Care
            </span>
            Yes! Drive in near JPM Lodge, Natham, or share your location for
            Pick &amp; Drop.
          </motion.div>
        </div>
      }
    />
  );
}

/* 7. Contact Tab: Live Studio Hours & Location Card */
export function RouteGuideAnimatedBanner() {
  const open = isStudioOpenNow();

  return (
    <BannerShell
      badge="Easy To Reach"
      title="Located right near"
      highlight="JPM Lodge, Natham."
      subtitle="Spacious car entry & exit with comfortable waiting space. Drive in anytime between 9:30 AM and 7:30 PM."
      ctaText="Get Directions"
      waMessage="Hi Car Winz Car Care! Please share your live Google Maps location pin."
      rightVisual={
        <div className="space-y-3.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-[#D99B00]" />
            <div>
              <p className="text-sm font-bold text-[#0F172A]">Near JPM Lodge</p>
              <p className="text-xs text-slate-500">Natham, Dindigul, Tamil Nadu</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-[#D99B00]" />
            <div>
              <p className="text-sm font-bold text-[#0F172A]">{BUSINESS_INFO.timings}</p>
              <p className="text-xs text-slate-500">Monday to Saturday</p>
            </div>
          </div>
          <div
            className={`flex items-center gap-2 pt-1 text-xs font-semibold ${
              open ? "text-emerald-600" : "text-amber-600"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                open ? "animate-pulse bg-emerald-500" : "bg-amber-500"
              }`}
            />
            {open ? "Open Now" : "Closed • Opens 9:30 AM"} • Walk-ins &amp; Pre-booked Slots Welcome
          </div>
        </div>
      }
    />
  );
}
