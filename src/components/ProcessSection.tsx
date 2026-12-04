"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@heroui/react";
import { PROCESS_STEPS } from "@/data/site";
import { BookingModal } from "./BookingModal";

export function ProcessSection() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <section id="process" className="py-24 md:py-32">
      <div className="noon-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left sticky column */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 lg:self-start flex flex-col justify-between lg:min-h-[460px]">
            <h2 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] tracking-[-0.04em] font-normal">
              <span className="text-[#f4f4f1] block">Simple steps,</span>
              <span className="text-[#7c7c78] block">no extra layers</span>
            </h2>

            <p className="mt-10 lg:mt-0 font-mono text-[14px] uppercase tracking-[0.12em] text-[#7c7c78]">
              How it works
            </p>
          </div>

          {/* Right numbered steps */}
          <div className="lg:col-span-6 lg:pl-8 space-y-12 md:space-y-16 pb-4">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="border-t border-white/12 pt-7 space-y-4"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 font-mono text-[14px] text-[#e6e6e1]">
                  {step.number}
                </span>

                <h3 className="text-2xl md:text-[30px] font-normal tracking-[-0.025em] text-[#f4f4f1]">
                  {step.title}
                </h3>

                <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#a3a39e] max-w-md">
                  {step.description}
                </p>

                {step.hasCta && (
                  <div className="pt-2 space-y-4">
                    <Button
                      onPress={() => setBookingOpen(true)}
                      className="noon-pill-primary h-11 px-7 text-[15px] font-medium"
                    >
                      Free 30-min call
                    </Button>

                    <div className="flex items-center gap-3">
                      <img
                        src="/images/hero-portrait.jpg"
                        alt="Ana Moreira"
                        className="h-9 w-9 rounded-full object-cover object-top border border-white/15"
                      />
                      <div>
                        <p className="text-[14px] font-medium text-[#f4f4f1]">
                          with Ana Moreira,
                        </p>
                        <p className="text-[14px] text-[#7c7c78]">
                          Strategy Consultant
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={bookingOpen}
        onOpenChange={setBookingOpen}
        mode="booking"
      />
    </section>
  );
}
