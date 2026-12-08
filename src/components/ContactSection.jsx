import { useState } from "react";
import {
  Calendar,
  Car,
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from "lucide-react";
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl, isStudioOpenNow } from "../data";
import MagneticButton from "./MagneticButton";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    carModel: "",
    vehicleType: "Sedan",
    service: SERVICES[1].title,
    date: "",
    pickAndDrop: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Hello *${BUSINESS_INFO.name}*! I'd like to book a service:`,
      `• *Name:* ${form.name}`,
      `• *Phone:* ${form.phone}`,
      `• *Car Model:* ${form.carModel} (${form.vehicleType})`,
      `• *Service:* ${form.service}`,
      `• *Preferred Date:* ${form.date || "Flexible"}`,
      `• *Pick & Drop Needed:* ${form.pickAndDrop ? "Yes" : "No"}`,
    ];
    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="w-full bg-white py-20">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        {/* Top 3 Quick-Contact Cards */}
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          <div className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FFC629]/40 bg-[#FFC629]/15 text-[#D99B00]">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold tracking-widest text-[#D99B00] uppercase">
                Call Studio
              </span>
              <h3 className="font-display mt-0.5 text-lg font-bold text-[#0F172A]">
                {BUSINESS_INFO.phoneDisplay}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Direct booking & instant quote support
              </p>
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="mt-3 inline-block text-xs font-bold text-[#D99B00] underline underline-offset-4"
              >
                Tap to Call →
              </a>
            </div>
          </div>

          <div className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FFC629]/40 bg-[#FFC629]/15 text-[#D99B00]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold tracking-widest text-[#D99B00] uppercase">
                WhatsApp Desk
              </span>
              <h3 className="font-display mt-0.5 text-lg font-bold text-[#0F172A]">
                Instant Slot Booking
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Share your car model & preferred time
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-xs font-bold text-[#D99B00] underline underline-offset-4"
              >
                Chat on WhatsApp →
              </a>
            </div>
          </div>

          <div className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FFC629]/40 bg-[#FFC629]/15 text-[#D99B00]">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              {(() => {
                const open = isStudioOpenNow();
                return (
                  <span
                    className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase ${
                      open ? "text-emerald-600" : "text-amber-600"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        open ? "animate-pulse bg-emerald-500" : "bg-amber-500"
                      }`}
                    />
                    {open ? "Open Now" : "Closed • Opens 9:30 AM"}
                  </span>
                );
              })()}
              <h3 className="font-display mt-0.5 text-lg font-bold text-[#0F172A]">
                {BUSINESS_INFO.timings}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Mon – Sat • Sunday: {BUSINESS_INFO.sundayTiming}
              </p>
            </div>
          </div>
        </div>

        {/* Main Balanced 50/50 Grid: Booking Form + Full-Color Map */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: WhatsApp Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="glass-card flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-6"
          >
            <div>
              <span className="text-xs font-bold tracking-[0.22em] text-[#D99B00] uppercase">
                Reserve Your Bay
              </span>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Quick WhatsApp Booking
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Enter your car details below — sends a ready-to-confirm booking
                message straight to our WhatsApp.
              </p>

              <div className="mt-7 space-y-5">
                {/* Row 1: Name & Phone */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-700 uppercase">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Karthik"
                        className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pr-4 pl-10 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition focus:border-[#FFC629] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-700 uppercase">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pr-4 pl-10 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition focus:border-[#FFC629] focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Car Model & Car Type Segmented Pill */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-700 uppercase">
                      Car Model *
                    </label>
                    <div className="relative">
                      <Car className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={form.carModel}
                        onChange={(e) => setForm({ ...form, carModel: e.target.value })}
                        placeholder="e.g. Hyundai Creta"
                        className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pr-4 pl-10 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition focus:border-[#FFC629] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-700 uppercase">
                      Vehicle Segment
                    </label>
                    <div className="grid h-12 grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-[#F1F5F9] p-1">
                      {["Sedan", "SUV"].map((seg) => {
                        const active = form.vehicleType === seg;
                        return (
                          <button
                            key={seg}
                            type="button"
                            onClick={() => setForm({ ...form, vehicleType: seg })}
                            className={`rounded-lg text-xs font-bold tracking-wide transition ${
                              active
                                ? "bg-[#FFC629] text-[#0F172A] shadow-xs"
                                : "text-slate-600 hover:text-[#0F172A]"
                            }`}
                          >
                            {seg === "Sedan" ? "Hatch / Sedan" : "SUV / MPV"}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Row 3: Service & Preferred Date */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-700 uppercase">
                      Select Service
                    </label>
                    <div className="relative">
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-[#F8FAFC] pr-10 pl-4 text-sm text-[#0F172A] outline-none transition focus:border-[#FFC629] focus:bg-white"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#D99B00]" />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-slate-700 uppercase">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pr-4 pl-10 text-sm text-[#0F172A] outline-none transition focus:border-[#FFC629] focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Pick & Drop Toggle Switch */}
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, pickAndDrop: !prev.pickAndDrop }))
                  }
                  className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                    form.pickAndDrop
                      ? "border-[#FFC629] bg-[#FFC629]/10"
                      : "border-slate-200 bg-[#F8FAFC] hover:border-slate-300"
                  }`}
                >
                  <div>
                    <span className="block text-sm font-bold text-[#0F172A]">
                      Doorstep Pick-and-Drop Needed?
                    </span>
                    <span className="text-xs text-slate-500">
                      Available across Natham &amp; nearby areas
                    </span>
                  </div>
                  <span
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                      form.pickAndDrop ? "bg-[#FFC629]" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                        form.pickAndDrop ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>

            <MagneticButton
              type="submit"
              className="btn-gold mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm tracking-wider uppercase"
            >
              <Send className="h-4 w-4" />
              Send Booking to WhatsApp
            </MagneticButton>
          </form>

          {/* Right: Full-Color Google Map + Address Card */}
          <div className="glass-card flex flex-col justify-between overflow-hidden rounded-3xl p-4 sm:p-5 lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Car Winz Car Care Location Map"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                className="h-[360px] w-full border-0 lg:h-full lg:min-h-[430px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D99B00]" />
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    {BUSINESS_INFO.name}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsLink}
                target="_blank"
                rel="noreferrer"
                className="btn-lime-ghost inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs uppercase"
              >
                Open Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
