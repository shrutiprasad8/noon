"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@heroui/react";
import { BookingModal } from "./BookingModal";

export function AboutSection() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <section id="about" className="py-24 md:py-36">
      <div className="noon-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left sticky column with heading positioned lower right above tagline */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 lg:self-start flex flex-col justify-end lg:min-h-[420px] pt-8 lg:pt-32 gap-5">
            <h2 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] tracking-[-0.04em] font-normal">
              <span className="text-[#f4f4f1] block">Business Is Hard.</span>
              <span className="text-[#7c7c78] block">Advice shouldn&apos;t be</span>
            </h2>

            <p className="text-[14px] font-mono uppercase tracking-[0.12em] text-[#7c7c78]">
              We help teams cut through noise
            </p>
          </div>

          {/* Right scrolling Manifesto column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 lg:pl-8 max-w-xl space-y-8 pb-8 lg:pb-24"
          >
            <div className="space-y-2">
              <span className="font-mono text-[14px] uppercase tracking-[0.12em] text-[#7c7c78] block">
                Manifesto
              </span>
              <span className="font-mono text-[14px] text-[#a3a39e] block">
                ✳
              </span>
            </div>

            <p className="text-[17px] md:text-[20px] leading-[1.55] tracking-[-0.015em] text-[#e8e8e4]">
              We know what it feels like to run a company and drown in noise.
              That&apos;s why we strip consulting down to what matters: clear
              decisions, simple systems, and ongoing support.
            </p>

            <p className="text-[17px] md:text-[20px] leading-[1.55] tracking-[-0.015em] text-[#c4c4be]">
              No vanity metrics. No endless slides. Just sharp tools and clear
              direction — so you can move forward with confidence.
            </p>

            <div className="pt-4 space-y-5">
              <Button
                onPress={() => setBookingOpen(true)}
                className="noon-pill-primary h-11 px-7 text-[15px] font-medium"
              >
                Free 30-min call
              </Button>

              <div className="flex items-center gap-3 pt-1">
                <img
                  src="/images/hero-portrait.jpg"
                  alt="Ana Moreira"
                  className="h-10 w-10 rounded-full object-cover object-top border border-white/15"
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
          </motion.div>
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
