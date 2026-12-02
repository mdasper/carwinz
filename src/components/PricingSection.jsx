import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Crown, Info, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, PRICING_PLANS, buildWhatsAppUrl } from "../data";
import MagneticButton from "./MagneticButton";

export default function PricingSection() {
  const [vehicleType, setVehicleType] = useState("sedan"); // sedan | suv

  return (
    <section
      id="pricing"
      className="relative bg-gradient-to-b from-[#14181A] via-[#191F22] to-[#14181A] py-24"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
            Transparent Rates
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Luxury Care, <span className="text-[#FFC629]">Honest Pricing</span>
          </h2>

          {/* Sedan / SUV Toggle */}
          <div className="mt-7 inline-flex items-center rounded-full border border-[#FFC629]/35 bg-[#1F2528] p-1.5">
            {["sedan", "suv"].map((type) => {
              const active = vehicleType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setVehicleType(type)}
                  className={`relative rounded-full px-6 py-2 text-xs font-bold tracking-wider uppercase transition ${
                    active ? "text-[#14181A]" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="vehicleToggle"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFD95A] to-[#FFC629]"
                    />
                  )}
                  <span className="relative z-10">
                    {type === "sedan" ? "Hatchback / Sedan" : "SUV / MPV"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-7 lg:grid-cols-3">
          {PRICING_PLANS.map((plan, idx) => {
            const price =
              vehicleType === "sedan" ? plan.sedanPrice : plan.suvPrice;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-card relative flex flex-col rounded-3xl p-7 ${
                  plan.popular
                    ? "border-2 border-[#FFC629] shadow-[0_0_45px_rgba(255,198,41,0.22)]"
                    : ""
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[11px] font-extrabold tracking-wider uppercase ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#FFD95A] to-[#FFC629] text-[#14181A] shadow-md"
                        : "border border-[#FFC629]/40 bg-[#1F2528] text-[#FFC629]"
                    }`}
                  >
                    {plan.popular && <Crown className="h-3 w-3" />}
                    {plan.badge}
                  </span>
                )}

                <h3 className="font-display text-2xl font-bold text-white">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm text-slate-400">{plan.description}</p>

                {/* Animated Price */}
                <div className="my-6 border-y border-white/10 py-5">
                  {plan.isQuote ? (
                    <div>
                      <span className="font-display text-3xl font-extrabold text-[#FFC629]">
                        Call for Quote
                      </span>
                      <p className="mt-1 text-xs text-slate-400">
                        Custom pricing based on package & car condition
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-2">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`${plan.id}-${vehicleType}`}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.25 }}
                          className="font-display text-4xl font-black text-[#FFC629]"
                        >
                          ₹{price}
                        </motion.span>
                      </AnimatePresence>
                      <span className="text-xs font-medium text-slate-400 uppercase">
                        / {vehicleType === "sedan" ? "Sedan" : "SUV"}
                      </span>
                    </div>
                  )}
                </div>

                {/* Feature Checklist */}
                <ul className="mb-8 flex-1 space-y-3">
                  {plan.features.map((feat, fIdx) => (
                    <motion.li
                      key={feat}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + fIdx * 0.06 }}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFC629]/15 text-[#FFC629]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {feat}
                    </motion.li>
                  ))}
                </ul>

                {plan.isQuote ? (
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                      className="flex items-center justify-center gap-1.5 rounded-full border border-[#FFC629]/40 bg-[#1F2528] py-3 text-xs font-bold text-white uppercase transition hover:border-[#FFC629] hover:text-[#FFC629]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FFC629]" />
                      Call Now
                    </a>
                    <MagneticButton
                      as="a"
                      href={buildWhatsAppUrl(
                        `Hi Car Winz Car Care! Please share a quote for Foam/Signature Wash, Detailing, or Wheel Alignment (${vehicleType.toUpperCase()}).`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold flex items-center justify-center gap-1.5 rounded-full py-3 text-xs uppercase"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </MagneticButton>
                  </div>
                ) : (
                  <MagneticButton
                    as="a"
                    href={buildWhatsAppUrl(
                      `Hi Car Winz Car Care! I'd like to book "${
                        plan.name
                      }" for my ${vehicleType.toUpperCase()} (₹${price}).`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold tracking-wider uppercase transition ${
                      plan.popular
                        ? "btn-gold"
                        : "border border-[#FFC629]/45 bg-[#1F2528] text-[#FFC629] hover:bg-[#FFC629] hover:text-[#14181A]"
                    }`}
                  >
                    Book This
                  </MagneticButton>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Pricing Disclaimer */}
        <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
          <Info className="h-4 w-4 text-[#FFC629]" />
          Prices may vary by vehicle model. Call{" "}
          <a
            href={`tel:+${BUSINESS_INFO.phoneRaw}`}
            className="font-semibold text-[#FFC629] underline underline-offset-2"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>{" "}
          for an exact quote.
        </p>
      </div>
    </section>
  );
}
