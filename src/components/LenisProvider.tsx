"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface LenisContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
}

const LenisContext = createContext<LenisContextValue>({
  scrollTo: () => {},
});

export function useLenisScroll() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-10%", "75%"]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;

    const handleScroll = ({ scroll }: { scroll: number }) => {
      setShowTop(scroll > 360);
    };
    lenis.on("scroll", handleScroll);

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = -72) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset });
      } else if (typeof target === "string") {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  return (
    <LenisContext.Provider value={{ scrollTo }}>
      {/* Sleek top scroll-progress hairline across all pages */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[#c85a32] z-[60] pointer-events-none"
      />

      {/* Ambient scroll-driven depth aura */}
      <motion.div
        style={{ top: glowY }}
        aria-hidden="true"
        className="fixed left-1/2 -translate-x-1/2 w-[72vw] h-[42vh] rounded-full bg-[#c85a32]/[0.035] blur-[120px] pointer-events-none z-0"
      />

      {/* Smooth fade-in on page navigation without transform so sticky works */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10"
      >
        {children}
      </motion.div>

      {/* Floating Back-to-Top pill appearing on scroll */}
      <motion.button
        type="button"
        aria-label="Scroll to top"
        initial={false}
        animate={{
          opacity: showTop ? 1 : 0,
          y: showTop ? 0 : 16,
          pointerEvents: showTop ? "auto" : "none",
        }}
        transition={{ duration: 0.25 }}
        onClick={() => scrollTo(0, 0)}
        className="fixed bottom-6 right-6 z-50 h-11 w-11 rounded-full bg-[#1b1b19]/90 backdrop-blur-md border border-white/20 text-[#f4f4f1] hover:border-[#c85a32] hover:text-[#c85a32] flex items-center justify-center shadow-xl cursor-pointer transition-colors"
      >
        <ArrowUp size={17} />
      </motion.button>
    </LenisContext.Provider>
  );
}
