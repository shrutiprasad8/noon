"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLenisScroll } from "./LenisProvider";

export function FounderSpotlightSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollTo } = useLenisScroll();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 overflow-x-clip">
      <div className="noon-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-3 self-end">
            <p className="font-mono text-[14px] uppercase tracking-[0.1em] text-[#9b9b96] leading-relaxed">
              INÊS DUARTE — FOUNDING
              <br />
              PARTNER, LEAD STRATEGIST
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
              <motion.img
                style={{ y: imageY, scale: 1.08 }}
                src="/images/hero-portrait.jpg"
                alt="Inês Duarte, Founding Partner"
                className="h-full w-full object-cover object-top will-change-transform"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-5 lg:pl-6"
          >
            <span className="font-mono text-[14px] uppercase tracking-[0.12em] text-[#7c7c78] block">
              About
            </span>
            <p className="text-[18px] md:text-[20px] leading-[1.5] tracking-[-0.015em] text-[#e6e6e1]">
              We never aimed to be the biggest consultancy. Our choice is to
              stay small and independent — so that every client works directly
              with a partner.
            </p>
            <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#9b9b96]">
              This means no layers of managers, no endless back-and-forth. Just
              sharp minds, fast communication, and real accountability.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollTo("#team", -64)}
                className="noon-pill-outline inline-flex items-center h-11 px-7 text-[14px] font-medium cursor-pointer"
              >
                Team
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
