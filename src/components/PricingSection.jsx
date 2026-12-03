import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { Check, Crown, Info, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, PRICING_PLANS, buildWhatsAppUrl } from "../data";
import MagneticButton from "./MagneticButton";
import { HeadingReveal } from "./MotionReveal";

function OdometerPrice({ value }) {
  const digits = String(value).split("");
  return (
    <span className="font-display inline-flex items-baseline overflow-hidden text-4xl font-black text-[#FFC629]">
      <span>₹</span>
      {digits.map((char, idx) => (
        <span
          key={`${idx}-${digits.length}`}
          className="relative inline-block h-[1.15em] overflow-hidden leading-[1.15em]"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={char}
              initial={{ y: "-100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{
                duration: 0.32,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}

function PopularSpotlightCard({ children, className = "" }) {
  const cardRef = useRef(null);
  const spotX = useMotionValue(-300);
  const spotY = useMotionValue(-300);

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, rgba(255, 198, 41, 0.14), transparent 75%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    if (
      window.innerWidth < 1024 ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    spotX.set(-300);
    spotY.set(-300);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 rounded-3xl"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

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
          <div className="mt-2 flex justify-center">
            <HeadingReveal>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Luxury Care, <span className="text-[#FFC629]">Honest Pricing</span>
              </h2>
            </HeadingReveal>
          </div>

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

            const cardContent = (
              <>
                {plan.badge && (
                  <span
                    className={`absolute -top-3.5 right-6 z-10 inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[11px] font-extrabold tracking-wider uppercase ${
                      plan.popular
                        ? "bg-[#B6F23A] text-[#0B0E10] shadow-md"
                        : "border border-[#B6F23A]/45 bg-[#12171A] text-[#B6F23A]"
                    }`}
                  >
                    {plan.popular && <Crown className="h-3 w-3" />}
                    {plan.badge}
                  </span>
                )}

                <h3 className="relative z-10 font-display text-2xl font-bold text-white">
                  {plan.name}
                </h3>
                <p className="relative z-10 mt-2 text-sm text-slate-400">
                  {plan.description}
                </p>

                {/* Odometer Price */}
                <div className="relative z-10 my-6 border-y border-white/10 py-5">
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
                      <OdometerPrice value={price} />
                      <span className="text-xs font-medium text-slate-400 uppercase">
                        / {vehicleType === "sedan" ? "Sedan" : "SUV"}
                      </span>
                    </div>
                  )}
                </div>

                {/* Feature Checklist */}
                <ul className="relative z-10 mb-8 flex-1 space-y-3">
                  {plan.features.map((feat, fIdx) => (
                    <motion.li
                      key={feat}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + fIdx * 0.06 }}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B6F23A]/15 text-[#B6F23A]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {feat}
                    </motion.li>
                  ))}
                </ul>

                {plan.isQuote ? (
                  <div className="relative z-10 grid grid-cols-2 gap-3">
                    <a
                      href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                      className="btn-lime-ghost flex items-center justify-center gap-1.5 rounded-full py-3 text-xs uppercase"
                    >
                      <Phone className="h-3.5 w-3.5" />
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
                    className={`relative z-10 flex items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold tracking-wider uppercase transition ${
                      plan.popular
                        ? "btn-gold"
                        : "border border-[#FFC629]/45 bg-[#1F2528] text-[#FFC629] hover:bg-[#FFC629] hover:text-[#14181A]"
                    }`}
                  >
                    Book This
                  </MagneticButton>
                )}
              </>
            );

            if (plan.popular) {
              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <PopularSpotlightCard className="conic-gold-border relative flex h-full flex-col rounded-3xl p-7 shadow-[0_0_45px_rgba(255,198,41,0.14)]">
                    {cardContent}
                  </PopularSpotlightCard>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card glass-card-hover relative flex flex-col rounded-3xl p-7"
              >
                {cardContent}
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
