"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { CASE_STUDIES } from "@/data/site";
import { ClientLogoMark } from "./ClientLogoMark";

export function CasesSection() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section id="cases" className="py-20 md:py-28">
      <div className="noon-container">
        <div className="flex items-center justify-between gap-4 mb-12 md:mb-16">
          <h2 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] font-normal tracking-[-0.04em] text-[#f4f4f1]">
            Cases
          </h2>

          <Link
            href="/cases"
            className="noon-pill-outline inline-flex items-center h-11 px-6 text-[14px] font-medium shrink-0"
          >
            All cases
          </Link>
        </div>

        <div className="border-t border-white/15">
          {CASE_STUDIES.map((item, idx) => {
            const isHovered = hoveredSlug === item.slug;

            return (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="py-1.5 border-b border-white/15"
              >
                <Link
                  href={`/cases/${item.slug}`}
                  onMouseEnter={() => setHoveredSlug(item.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  className={`group relative grid grid-cols-1 md:grid-cols-12 items-center gap-3 md:gap-4 min-h-[108px] md:min-h-[124px] px-4 md:px-7 transition-colors duration-300 ${
                    isHovered
                      ? "bg-[#3f3c2c] border-y border-white/20"
                      : "bg-transparent border-y border-transparent"
                  }`}
                >
                  {/* Case outcome title */}
                  <div className="md:col-span-5 flex items-center">
                    <span
                      className={`text-[18px] md:text-[20px] font-normal tracking-[-0.015em] transition-transform duration-300 ${
                        isHovered
                          ? "text-white translate-x-2"
                          : "text-[#f4f4f1]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  {/* Client name toggles to signature rounded-tl olive badge with same logo on hover */}
                  <div className="md:col-span-3 flex items-center justify-start md:justify-center">
                    {isHovered ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="h-[86px] min-w-[148px] px-5 rounded-tl-[28px] bg-[#787254] flex items-center justify-center text-white shadow-lg"
                      >
                        <ClientLogoMark
                          shape={item.logoShape}
                          className="h-8 w-auto"
                        />
                      </motion.div>
                    ) : (
                      <span className="text-[15px] md:text-[16px] text-[#d6d6d1] transition-opacity">
                        {item.client}
                      </span>
                    )}
                  </div>

                  {/* Sector */}
                  <div
                    className={`md:col-span-2 font-mono text-[14px] tracking-[0.06em] uppercase transition-colors ${
                      isHovered ? "text-[#d4d2c7]" : "text-[#8c8c88]"
                    }`}
                  >
                    {item.category}
                  </div>

                  {/* Year */}
                  <div
                    className={`md:col-span-2 flex items-center justify-between md:justify-end text-[15px] md:text-[16px] font-mono transition-colors ${
                      isHovered ? "text-white" : "text-[#b4b4ae]"
                    }`}
                  >
                    <span>{item.year}</span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
