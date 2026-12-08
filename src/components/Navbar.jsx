import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { BUSINESS_INFO, buildWhatsAppUrl } from "../data";
import MagneticButton from "./MagneticButton";

const PRIMARY_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Alignment", to: "/alignment" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

const MORE_LINKS = [
  { label: "Before / After", to: "/before-after" },
  { label: "Gallery", to: "/gallery" },
  { label: "FAQ", to: "/faq" },
];

const ALL_MOBILE_LINKS = [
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
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 80);

    if (mobileOpen) {
      setHidden(false);
      return;
    }

    if (latest > 120 && latest > prev + 4) {
      setHidden(true);
    } else if (latest < prev - 4 || latest <= 80) {
      setHidden(false);
    }
  });

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-105%" : "0%" }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 w-full transition-[padding,background-color,backdrop-filter,border-color] duration-300 ${
        scrolled
          ? "border-b border-slate-200 bg-white/95 py-2 backdrop-blur-xl shadow-sm"
          : "border-b border-slate-100 bg-white/85 py-3.5 backdrop-blur-md"
      }`}
    >
      <div className="flex w-full items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <Link to="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#FFC629] bg-[#6B7478] shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src={BUSINESS_INFO.logo}
              alt="Car Winz Car Care"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <span className="font-display block truncate text-sm font-extrabold tracking-wide text-[#0F172A] sm:text-lg">
              CAR WINZ <span className="text-[#D99B00]">CAR CARE</span>
            </span>
            <span className="block truncate text-[9px] font-semibold tracking-[0.18em] text-slate-500 uppercase sm:text-[10px] sm:tracking-[0.22em]">
              {BUSINESS_INFO.tagline} • {BUSINESS_INFO.city}
            </span>
          </div>
        </Link>

        {/* Desktop Links (5 Primary + More Dropdown) */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative py-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#D99B00]"
                    : "text-slate-700 hover:text-[#0F172A]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#FFC629]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* More Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className="inline-flex items-center gap-1 py-1 text-sm font-semibold text-slate-700 transition-colors hover:text-[#0F172A]"
            >
              More
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  moreOpen ? "rotate-180 text-[#D99B00]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full right-0 mt-2 w-44 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl"
                >
                  {MORE_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMoreOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                          isActive
                            ? "bg-[#FFC629]/20 text-[#0F172A]"
                            : "text-slate-700 hover:bg-slate-50 hover:text-[#D99B00]"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:+${BUSINESS_INFO.phoneRaw}`}
            className="btn-lime-ghost flex items-center gap-1.5 rounded-full px-4 py-2 text-xs"
          >
            <Phone className="h-3.5 w-3.5 text-[#D99B00]" />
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
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] shadow-xs lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-slate-200 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-5">
              {ALL_MOBILE_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-slate-100 py-2.5 text-sm font-semibold ${
                      isActive ? "text-[#D99B00]" : "text-slate-700"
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
    </motion.header>
  );
}
