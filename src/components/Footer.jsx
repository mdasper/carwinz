import { Link } from "react-router-dom";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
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

function WhatsAppLogo({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.29.602 4.527 1.745 6.498L3 29l6.652-1.714A12.95 12.95 0 0 0 16.004 29C23.176 29 29 23.176 29 16.004S23.176 3 16.004 3zm0 23.625a10.56 10.56 0 0 1-5.388-1.474l-.386-.23-3.947 1.017 1.053-3.848-.252-.396a10.578 10.578 0 0 1-1.63-5.69C5.454 10.18 10.18 5.454 16.004 5.454c5.822 0 10.546 4.726 10.546 10.55 0 5.822-4.724 10.621-10.546 10.621zm5.788-7.9c-.317-.159-1.878-.927-2.168-1.033-.29-.106-.502-.159-.714.159-.211.317-.819 1.033-1.004 1.245-.185.211-.37.238-.687.079-.317-.159-1.339-.494-2.551-1.574-.943-.841-1.58-1.88-1.765-2.198-.185-.317-.02-.489.139-.647.143-.142.317-.37.476-.555.159-.185.211-.317.317-.529.106-.211.053-.396-.026-.555-.079-.159-.714-1.72-.978-2.355-.257-.618-.519-.535-.714-.545l-.608-.01c-.211 0-.555.079-.845.396-.29.317-1.109 1.084-1.109 2.643s1.136 3.066 1.295 3.277c.159.211 2.235 3.413 5.415 4.786.757.327 1.347.522 1.808.668.76.242 1.451.208 1.997.126.609-.091 1.878-.768 2.142-1.509.264-.74.264-1.375.185-1.509-.079-.132-.29-.211-.608-.37z" />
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

              {/* Socials */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="btn-lime-ghost inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs"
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
                      className="transition-colors hover:text-[#B6F23A]"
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
                      className="transition-colors hover:text-[#B6F23A]"
                    >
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
                    <p className="flex items-center gap-2">
                      <span>Mon – Sat: {BUSINESS_INFO.timings}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#B6F23A]/15 px-2 py-0.5 text-[10px] font-bold text-[#B6F23A]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B6F23A]" />
                        Open
                      </span>
                    </p>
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

      {/* Floating WhatsApp Button (Desktop & Mobile) with 8s lime ring pulse */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="wa-lime-pulse fixed right-5 bottom-20 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_25px_rgba(37,211,102,0.45)] transition hover:scale-110 md:bottom-6"
      >
        <WhatsAppLogo className="h-8 w-8" />
      </a>

      {/* Sticky Mobile Call Now Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#FFC629]/25 bg-[#14181A]/95 p-2.5 backdrop-blur-lg md:hidden">
        <a
          href={`tel:+${BUSINESS_INFO.phoneRaw}`}
          className="btn-lime-ghost flex items-center justify-center gap-2 rounded-full py-2.5 text-xs uppercase"
        >
          <Phone className="h-4 w-4" />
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
