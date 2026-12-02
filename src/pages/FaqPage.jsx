import PageHeader from "../components/PageHeader";
import FaqSection from "../components/FaqSection";
import { SupportPulseAnimatedBanner } from "../components/TabAnimatedBanners";
import WhyChooseUs from "../components/WhyChooseUs";
import ReviewsSection from "../components/ReviewsSection";
import { BUSINESS_INFO } from "../data";

export default function FaqPage() {
  return (
    <>
      <PageHeader
        badge="Answers & Studio Standards"
        title="Frequently Asked"
        highlight="Questions"
        subtitle="Everything you need to know about our vehicle care standards, service durations, wheel alignment intervals, payment options, and doorstep pick-and-drop."
        current="FAQ"
      />

      <FaqSection />

      <SupportPulseAnimatedBanner />

      {/* Extra Section: About Car Winz Car Care */}
      <section className="w-full bg-[#181D20] py-20">
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="glass-card rounded-3xl p-8 sm:p-12">
            <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
              About Our Studio
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Redefining Luxury Car Care in{" "}
              <span className="text-[#FFC629]">Natham, Dindigul</span>
            </h2>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Located conveniently near JPM Lodge in Natham, {BUSINESS_INFO.name} was
              built with one clear mission: bringing metropolitan-grade detailing,
              pH-neutral snow foam washing, and computerized 3D wheel alignment to
              car owners across Natham and Dindigul — with honest pricing and
              personal attention to every vehicle.
            </p>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <ReviewsSection />
    </>
  );
}
