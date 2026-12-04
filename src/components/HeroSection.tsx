"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BookingModal } from "./BookingModal";

export function HeroSection() {
  const [overviewOpen, setOverviewOpen] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      ref={heroRef}
      className="relative bg-[#141414] pt-0 pb-10 md:pb-14 overflow-x-clip"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px] lg:min-h-[700px]">
        {/* Left editorial portrait with soft right & bottom vignette matching reference */}
        <div className="lg:col-span-6 relative min-h-[440px] sm:min-h-[540px] lg:min-h-[680px] overflow-hidden">
          <motion.img
            style={{ y: portraitY, scale: portraitScale }}
            src="/images/hero-portrait.jpg"
            alt="Ana Moreira, Strategy Consultant at Noon Consulting"
            className="absolute inset-0 h-full w-full object-cover object-top will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/15 to-black/25" />
          <div className="hidden lg:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#141414] to-transparent" />

          <div className="absolute left-5 md:left-10 top-1/2 -translate-y-4 z-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/85 leading-[1.45]">
              SINCE 2021 / BASED IN
              <br />
              LISBON
            </p>
          </div>
        </div>

        {/* Right dark editorial info column */}
        <div className="lg:col-span-6 flex flex-col justify-between px-5 md:px-10 lg:px-10 pt-10 lg:pt-32 pb-16 lg:pb-32">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="text-[18px] md:text-[20px] leading-[1.42] tracking-[-0.015em] text-[#f4f4f1] max-w-[440px] font-normal"
          >
            Not theory, not endless slides. Just sharp decisions, clear
            systems, and the support you need to move forward
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-14 lg:mt-0 flex flex-wrap items-end justify-between gap-8"
          >
            {/* Left trust proof block */}
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#a3a39e] leading-[1.4]">
                HANDS-ON STRATEGY FOR
                <br />
                ENTREPRENEURS
              </p>

              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  {[
                    "/images/team-nadia.jpg",
                    "/images/team-catalina.jpg",
                    "/images/team-clara.jpg",
                  ].map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`Founder client ${idx + 1}`}
                      className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-[#141414]"
                    />
                  ))}
                </div>
                <ArrowUpRight size={17} className="text-[#f4f4f1]" />
              </div>

              <p className="text-[14px] md:text-[15px] text-[#e6e6e1]">
                50+ founders trust us
              </p>
            </div>

            {/* Right interactive preview thumbnail card */}
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#a3a39e]">
                INDEPENDENT &amp; BOUTIQUE
              </p>
              <button
                type="button"
                onClick={() => setOverviewOpen(true)}
                className="group block text-left focus:outline-none cursor-pointer"
              >
                <div className="relative w-44 h-24 rounded-tl-[24px] rounded-xl overflow-hidden border border-white/15 group-hover:border-white/45 transition-colors">
                  <img
                    src="/images/service-advisory.jpg"
                    alt="Advisory on demand preview"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <ArrowUpRight
                    size={15}
                    className="absolute top-2.5 right-2.5 text-white/90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                  <span className="absolute inset-x-3 bottom-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white/95 text-center">
                    ADVISORY ON DEMAND
                  </span>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Giant overlapping headline */}
      <div className="noon-container relative z-20 -mt-10 sm:-mt-16 lg:-mt-20">
        <motion.h1
          style={{ y: headlineY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11.2vw] sm:text-[10.8vw] lg:text-[9.6vw] xl:text-[138px] font-normal leading-[0.92] tracking-[-0.045em] text-[#f5f5f2] select-none whitespace-nowrap will-change-transform"
        >
          Practical Consulting
        </motion.h1>
      </div>

      <BookingModal
        isOpen={overviewOpen}
        onOpenChange={setOverviewOpen}
        mode="overview"
      />
    </section>
  );
}
