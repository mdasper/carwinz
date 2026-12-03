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
import logoImg from "./assets/logo.webp";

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

function FoamWipeOverlay({ routeKey }) {
  return (
    <motion.div
      key={`wipe-${routeKey}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 0.52, times: [0, 0.25, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0 z-[75] overflow-hidden"
      aria-hidden="true"
    >
      {/* Gold-to-charcoal diagonal shutter */}
      <motion.div
        initial={{ x: "-125%", skewX: -14 }}
        animate={{ x: ["-125%", "0%", "125%"] }}
        transition={{ duration: 0.52, times: [0, 0.48, 1], ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-y-0 -left-1/4 w-[150%] bg-gradient-to-r from-[#0B0E10] via-[#FFC629]/35 to-[#12171A] backdrop-blur-md"
      />

      {/* Center logo flash */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{ opacity: [0, 1, 0], scale: [0.72, 1, 1.08] }}
        transition={{ duration: 0.48, times: [0, 0.45, 1], ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[#FFC629] bg-[#6B7478] shadow-[0_0_32px_rgba(255,198,41,0.65)]">
          <img src={logoImg} alt="" className="h-full w-full object-cover" />
        </div>
      </motion.div>
    </motion.div>
  );
}

function AnimatedRoutes({ ready, onResetScroll }) {
  const location = useLocation();
  const isFirstMount = useRef(true);
  const [wipeCount, setWipeCount] = useState(0);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    setWipeCount((c) => c + 1);
  }, [location.pathname]);

  return (
    <>
      {wipeCount > 0 && <FoamWipeOverlay routeKey={wipeCount} />}

      <AnimatePresence mode="wait" onExitComplete={onResetScroll}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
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
    </>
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
