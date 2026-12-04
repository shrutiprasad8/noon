"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { STATS, TESTIMONIALS } from "@/data/site";
import { ClientLogoMark } from "./ClientLogoMark";

function CountUpStat({
  target,
  suffix,
  label,
  delay,
}: {
  target: number;
  suffix: string;
  label: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.25,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay }}
      className="border-t border-white/10 pt-5"
    >
      <p className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.0] font-normal tracking-[-0.04em] text-[#f4f4f1] tabular-nums">
        {display}
        {suffix}
      </p>
      <p className="mt-3 text-[14px] md:text-[15px] leading-[1.5] text-[#8c8c88] max-w-[220px]">
        {label}
      </p>
    </motion.div>
  );
}

export function TestimonialsStatsSection() {
  const [index, setIndex] = useState(0);
  const [stepPx, setStepPx] = useState(520);
  const cardRef = useRef<HTMLElement | null>(null);
  const maxIndex = TESTIMONIALS.length - 1;

  useEffect(() => {
    const updateStep = () => {
      if (cardRef.current) {
        setStepPx(cardRef.current.offsetWidth + 20);
      }
    };
    updateStep();
    window.addEventListener("resize", updateStep);
    return () => window.removeEventListener("resize", updateStep);
  }, []);

  const handlePrev = () => {
    setIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section className="py-16 md:py-24 overflow-x-clip">
      <div className="noon-container space-y-20 md:space-y-24">
        {/* Horizontal sliding testimonials carousel with peeking edges */}
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: -(index * stepPx) }}
              transition={{ type: "spring", stiffness: 220, damping: 28 }}
              className="flex gap-5 will-change-transform"
            >
              {TESTIMONIALS.map((t, idx) => (
                <article
                  key={t.id}
                  ref={idx === 0 ? cardRef : undefined}
                  className="shrink-0 w-[86%] sm:w-[68%] lg:w-[46%] flex flex-col justify-between min-h-[280px] md:min-h-[320px] rounded-2xl border border-white/15 bg-[#161614] p-7 md:p-9"
                >
                  <p className="text-[17px] md:text-[20px] leading-[1.55] tracking-[-0.015em] text-[#e8e8e4]">
                    {t.quote}
                  </p>

                  <div className="mt-12 pt-4 flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="h-10 w-10 rounded-full object-cover object-top border border-white/15"
                      />
                      <div>
                        <p className="text-[14px] font-mono tracking-[0.04em] text-[#f4f4f1]">
                          {t.name}
                        </p>
                        <p className="text-[14px] font-mono tracking-[0.04em] text-[#7c7c78]">
                          {t.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center text-[#9b9b96]">
                      <ClientLogoMark shape={t.logoShape} className="h-6 w-auto" />
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </div>

          {/* Left floating circular arrow */}
          {index > 0 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-[#3d3c34]/90 hover:bg-[#565347] border border-white/20 text-[#f4f4f1] flex items-center justify-center backdrop-blur-md transition-colors shadow-lg cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
          )}

          {/* Right floating circular arrow */}
          {index < maxIndex - 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-[#3d3c34]/90 hover:bg-[#565347] border border-white/20 text-[#f4f4f1] flex items-center justify-center backdrop-blur-md transition-colors shadow-lg cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>

        {/* 4-Column Key Metrics with Scroll-Triggered Count-Up */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 pt-4">
          {STATS.map((stat, idx) => (
            <CountUpStat
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              delay={idx * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
