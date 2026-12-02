import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Car,
  CloudRain,
  Crown,
  Droplets,
  Gauge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SERVICES, buildWhatsAppUrl } from "../data";
import TiltCard from "./TiltCard";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Droplets,
  Sparkles,
  CloudRain,
  Crown,
  ShieldCheck,
  Gauge,
  Car,
};

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#14181A] to-[#1A2023] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mb-10 w-full px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
              Studio Treatments
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              Crafted for{" "}
              <span className="text-[#FFC629]">Every Car</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Scroll through our 7 specialized car-only services — from rapid
            high-pressure washes to showroom detailing and 3D laser alignment.
          </p>
        </div>
      </div>

      {/* Horizontal Track on Desktop / Responsive Grid on Mobile */}
      <div
        ref={trackRef}
        className="grid grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:flex lg:w-max lg:flex-nowrap lg:gap-7 lg:px-12"
      >
        {SERVICES.map((service) => {
          const IconComponent = ICON_MAP[service.icon] || Sparkles;
          return (
            <TiltCard
              key={service.id}
              className="lg:w-[360px] lg:shrink-0"
              maxTilt={7}
            >
              <article
                className={`glass-card glass-card-hover image-shine group flex h-full flex-col overflow-hidden rounded-3xl ${
                  service.highlight
                    ? "border-[#FFC629]/70 shadow-[0_0_35px_rgba(255,198,41,0.18)]"
                    : ""
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14181A] via-[#14181A]/20 to-transparent" />
                  <span
                    className={`absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider uppercase ${
                      service.highlight
                        ? "bg-[#FFC629] text-[#14181A]"
                        : "border border-[#FFC629]/40 bg-[#14181A]/80 text-[#FFD95A] backdrop-blur-md"
                    }`}
                  >
                    {service.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FFC629]/30 bg-[#FFC629]/10 text-[#FFC629]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      {service.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>

                  <a
                    href={buildWhatsAppUrl(
                      `Hi Car Winz Car Care! I'd like to book: ${service.title}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center justify-center rounded-xl border border-[#FFC629]/35 bg-[#1F2528] py-2.5 text-xs font-bold tracking-wider text-[#FFC629] uppercase transition hover:bg-[#FFC629] hover:text-[#14181A]"
                  >
                    Book {service.title}
                  </a>
                </div>
              </article>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
