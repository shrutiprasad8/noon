"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/site";

function ServiceCard({ service, idx }: { service: ServiceItem; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: idx * 0.08 }}
    >
      <Link href={`/services/${service.slug}`} className="group block">
        <div className="relative aspect-square rounded-t-[28px] rounded-b-none overflow-hidden bg-[#1b1b19] mb-5 border border-white/10">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300" />

          {/* Centered MORE oval pill that rises into view on hover */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
            <span className="px-7 py-2.5 rounded-full bg-white/12 backdrop-blur-sm border border-white/85 text-[14px] font-medium tracking-[0.05em] uppercase text-white shadow-lg opacity-0 translate-y-2 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-300 ease-out">
              MORE
            </span>
          </div>
        </div>

        <h3 className="text-[20px] leading-[1.25] tracking-[-0.02em] font-normal text-[#f4f4f1] group-hover:text-[#968f6d] transition-colors duration-300">
          {service.shortTitle[0]}
          <br />
          {service.shortTitle[1]}
        </h3>

        <p className="mt-2.5 text-[14px] md:text-[15px] leading-[1.55] text-[#8c8c88] group-hover:text-[#968f6d] transition-colors duration-300">
          {service.shortDescription}
        </p>
      </Link>
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="noon-container">
        <div className="flex items-center justify-between gap-4 mb-12 md:mb-14">
          <h2 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] font-normal tracking-[-0.04em] text-[#f4f4f1]">
            Services
          </h2>

          <Link
            href="/services"
            className="noon-pill-outline inline-flex items-center gap-2 h-11 px-6 text-[14px] font-medium shrink-0"
          >
            All services <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={service.slug} service={service} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
