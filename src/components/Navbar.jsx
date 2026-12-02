import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO, buildWhatsAppUrl } from "../data";
import MagneticButton from "./MagneticButton";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Alignment", to: "/alignment" },
  { label: "Before / After", to: "/before-after" },
  { label: "Pricing", to: "/pricing" },
  { label: "Gallery", to: "/gallery" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#FFC629]/20 bg-[#14181A]/90 py-2.5 backdrop-blur-xl shadow-lg shadow-black/40"
          : "bg-gradient-to-b from-[#14181A]/95 to-transparent py-4"
      }`}
    >
      <div className="flex w-full items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <Link to="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#FFC629] bg-[#6B7478] shadow-[0_0_16px_rgba(255,198,41,0.3)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src={BUSINESS_INFO.logo}
              alt="Car Winz Car Care"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <span className="font-display block truncate text-sm font-extrabold tracking-wide text-white sm:text-lg">
              CAR WINZ <span className="text-[#FFC629]">CAR CARE</span>
            </span>
            <span className="block truncate text-[9px] font-semibold tracking-[0.18em] text-slate-300 uppercase sm:text-[10px] sm:tracking-[0.22em]">
              {BUSINESS_INFO.tagline} • {BUSINESS_INFO.city}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative py-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#FFC629]"
                    : "text-slate-200 hover:text-[#FFC629]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#FFC629]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:+${BUSINESS_INFO.phoneRaw}`}
            className="flex items-center gap-1.5 rounded-full border border-[#FFC629]/30 bg-[#1F2528]/80 px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-[#FFC629] hover:text-[#FFC629]"
          >
            <Phone className="h-3.5 w-3.5 text-[#FFC629]" />
            {BUSINESS_INFO.phoneDisplay}
          </a>
          <MagneticButton
            as="a"
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-gold rounded-full px-5 py-2.5 text-xs tracking-wide uppercase"
          >
            Book on WhatsApp
          </MagneticButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFC629]/30 bg-[#1F2528]/80 text-white lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-[#FFC629]/20 bg-[#14181A]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-white/5 py-2.5 text-sm font-semibold ${
                      isActive ? "text-[#FFC629]" : "text-slate-200"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="btn-gold mt-3 rounded-full py-3 text-center text-sm uppercase"
              >
                Book on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
