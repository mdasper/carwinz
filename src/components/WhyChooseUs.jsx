import { motion } from "framer-motion";
import {
  BadgeIndianRupee,
  CarFront,
  Clock,
  Cpu,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { WHY_CHOOSE_US } from "../data";
import { HeadingReveal } from "./MotionReveal";

const ICON_MAP = {
  UserCheck,
  Sparkles,
  Cpu,
  BadgeIndianRupee,
  Clock,
  CarFront,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-gradient-to-b from-[#14181A] to-[#1A2023] py-24">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
            The Car Winz Standard
          </span>
          <div className="mt-2 flex justify-center">
            <HeadingReveal>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Why Car Owners <span className="text-[#FFC629]">Choose Us</span>
              </h2>
            </HeadingReveal>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Sparkles;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFC629]/30 bg-[#FFC629]/10 text-[#FFC629]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
