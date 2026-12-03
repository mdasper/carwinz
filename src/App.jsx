import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";

const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const AlignmentPage = lazy(() => import("./pages/AlignmentPage"));
const BeforeAfterPage = lazy(() => import("./pages/BeforeAfterPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

gsap.registerPlugin(ScrollTrigger);

function ScrollToTop({ onResetScroll }) {
  const { pathname } = useLocation();
  useEffect(() => {
    onResetScroll();
  }, [pathname, onResetScroll]);
  return null;
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0%" }}
      className="fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-gradient-to-r from-[#E0A800] via-[#FFC629] to-[#FFD95A] shadow-[0_0_10px_#FFC629]"
    />
  );
}

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center bg-[#0B0E10]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#B6F23A] border-t-transparent" />
    </div>
  );
}

function AnimatedRoutes({ ready, onResetScroll }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" onExitComplete={onResetScroll}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<PageLoader />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage ready={ready} />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/alignment" element={<AlignmentPage />} />
            <Route path="/before-after" element={<BeforeAfterPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage ready={ready} />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef(null);

  const resetScrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
      lenisRef.current.resize();
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop onResetScroll={resetScrollToTop} />
        <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0B0E10] text-white">
          {loading && <Preloader onDone={() => setLoading(false)} />}
          <ScrollProgressBar />
          <div className="film-grain" aria-hidden="true" />

          <Navbar />

          <main className="w-full" data-loaded={!loading ? "true" : "false"}>
            <AnimatedRoutes ready={!loading} onResetScroll={resetScrollToTop} />
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
