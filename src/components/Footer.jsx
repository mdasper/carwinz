import { Link } from "react-router-dom";
import { Clock, MapPin, MessageCircle, Phone, Sparkles, Star } from "lucide-react";
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from "../data";

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Wheel Alignment", to: "/alignment" },
  { label: "Before / After", to: "/before-after" },
  { label: "Pricing", to: "/pricing" },
  { label: "Gallery", to: "/gallery" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  return (
    <>
      <footer className="relative w-full overflow-hidden border-t border-[#FFC629]/30 bg-gradient-to-b from-[#14181A] via-[#111517] to-[#0B0E10] pt-16 pb-28 md:pb-10">
        {/* Top subtle gold glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(255,198,41,0.12), transparent 70%)",
          }}
        />

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-4">
                <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[#FFC629] bg-[#6B7478] shadow-[0_0_24px_rgba(255,198,41,0.28)]">
                  <img
                    src={BUSINESS_INFO.logo}
                    alt="Car Winz Car Care Logo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {BUSINESS_INFO.name}
                  </h3>
                  <p className="text-xs font-bold tracking-[0.22em] text-[#FFC629] uppercase">
                    {BUSINESS_INFO.tagline}
                  </p>
                </div>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Natham’s premier automotive studio for snow foam washing,
                interior deep cleaning, showroom detailing, and computerized 3D
                wheel alignment.
              </p>

              {/* Rating Pill & Socials */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC629]/35 bg-[#1F2528] px-3.5 py-1.5 text-xs font-semibold text-white">
                  <Star className="h-3.5 w-3.5 fill-[#FFC629] text-[#FFC629]" />
                  <span>
                    {BUSINESS_INFO.rating}★ ({BUSINESS_INFO.reviewCount} on{" "}
                    {BUSINESS_INFO.ratingSource})
                  </span>
                </div>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC629]/35 bg-[#1F2528] px-3.5 py-1.5 text-xs font-semibold text-[#FFC629] transition hover:bg-[#FFC629] hover:text-[#14181A]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  {BUSINESS_INFO.instagramHandle}
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="lg:col-span-2">
              <h4 className="font-display text-sm font-bold tracking-wider text-white uppercase">
                Quick Links
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                {QUICK_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-[#FFC629]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-sm font-bold tracking-wider text-white uppercase">
                Our Services
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                {SERVICES.map((srv) => (
                  <li key={srv.id}>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#FFC629]"
                    >
                      <Sparkles className="h-3 w-3 text-[#FFC629]/70" />
                      {srv.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visit & Contact Column */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-sm font-bold tracking-wider text-white uppercase">
                Visit Studio
              </h4>
              <div className="mt-4 space-y-3.5 text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC629]" />
                  <div>
                    <p>{BUSINESS_INFO.address}</p>
                    <a
                      href={BUSINESS_INFO.googleMapsLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-[#FFC629] underline underline-offset-2"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC629]" />
                  <div>
                    <p>Mon – Sat: {BUSINESS_INFO.timings}</p>
                    <p className="text-xs text-slate-400">
                      Sunday: {BUSINESS_INFO.sundayTiming}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#FFC629]" />
                  <a
                    href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                    className="font-semibold text-white hover:text-[#FFC629]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs uppercase"
                >
                  <MessageCircle className="h-4 w-4" />
                  Book on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
              reserved.
            </p>
            <p className="text-slate-400">
              Near JPM Lodge, Natham • Dindigul, Tamil Nadu
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Desktop & Mobile) */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-20 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_25px_rgba(37,211,102,0.45)] transition hover:scale-110 md:bottom-6"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      {/* Sticky Mobile Call Now Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#FFC629]/25 bg-[#14181A]/95 p-2.5 backdrop-blur-lg md:hidden">
        <a
          href={`tel:+${BUSINESS_INFO.phoneRaw}`}
          className="flex items-center justify-center gap-2 rounded-full border border-[#FFC629]/45 bg-[#1F2528] py-2.5 text-xs font-bold text-white uppercase"
        >
          <Phone className="h-4 w-4 text-[#FFC629]" />
          Call Now
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="btn-gold flex items-center justify-center gap-2 rounded-full py-2.5 text-xs uppercase"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
