import { Car, CheckCircle2, MapPin } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ContactSection from "../components/ContactSection";
import { RouteGuideAnimatedBanner } from "../components/TabAnimatedBanners";

const COVERAGE_AREAS = [
  "Natham Town & Bus Stand",
  "Near JPM Lodge & Main Road",
  "Dindigul – Natham Highway",
  "Nearby Residential Layouts",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Near JPM Lodge, Natham"
        title="Book Your"
        highlight="Studio Slot"
        subtitle="Visit Car Winz Car Care in Natham, Dindigul, or submit your car details below to send an instant booking request directly to our WhatsApp."
        current="Contact"
      />

      <ContactSection />

      <RouteGuideAnimatedBanner />

      {/* Extra Section: Coverage Areas & Arrival Guide */}
      <section className="w-full bg-[#14181A] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="glass-card rounded-3xl p-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#FFC629] uppercase">
                <MapPin className="h-4 w-4" />
                Pick & Drop Coverage
              </div>
              <h3 className="font-display mt-2 text-2xl font-bold text-white">
                Areas We Serve in & Around Natham
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {COVERAGE_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#181D20] p-3.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFC629]" />
                    {area}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#FFC629] uppercase">
                <Car className="h-4 w-4" />
                Smooth Arrival
              </div>
              <h3 className="font-display mt-2 text-2xl font-bold text-white">
                What to Expect When You Arrive
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                <li>• Wide driveway entry for hatchbacks, sedans, and full-size SUVs.</li>
                <li>• Quick 3-minute walkaround inspection & upfront price confirmation.</li>
                <li>• Shaded waiting area while your car is washed or aligned.</li>
                <li>• Pay easily via UPI (GPay, PhonePe, Paytm), card, or cash.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
