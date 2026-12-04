import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { BookCallButton } from "@/components/BookCallButton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SERVICES } from "@/data/site";

export const metadata = {
  title: "Services — Noon.Co",
  description:
    "Focused consulting sprints, operating systems, growth partnerships, and senior advisory on demand.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#141414] text-[#f4f4f1]">
      <Navbar />
      <main className="pt-28 md:pt-36">
        <section className="noon-container pb-16 md:pb-24 border-b border-white/12">
          <p className="text-[14px] font-mono uppercase tracking-[0.12em] text-[#c85a32] mb-4">
            Services
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 className="lg:col-span-7 text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] font-normal tracking-[-0.04em] leading-[1.01]">
              <span className="text-[#f4f4f1]">Focused scopes. </span>
              <span className="text-[#7c7c78]">Built to move metrics.</span>
            </h1>
            <p className="lg:col-span-5 text-[17px] md:text-[20px] leading-[1.6] text-[#a3a39e]">
              Every engagement is led directly by senior partners with fixed
              timelines, transparent pricing, and zero agency bloat.
            </p>
          </div>
        </section>

        <section className="noon-container py-16 md:py-24 space-y-20">
          {SERVICES.map((service, idx) => (
            <ScrollReveal key={service.slug} delay={idx * 0.05}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-white/12 pb-16">
              <div className="lg:col-span-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="group block relative aspect-square rounded-t-[28px] overflow-hidden border border-white/12"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-[14px] md:text-[15px] text-[#8c8c88]">
                  <span className="font-mono text-[#c85a32]">
                    {service.number}
                  </span>
                  <span>·</span>
                  <span>{service.duration}</span>
                  <span>·</span>
                  <span className="text-[#f4f4f1]">{service.investment}</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-normal tracking-[-0.03em] text-[#f4f4f1]">
                  {service.title}
                </h2>

                <p className="text-[16px] md:text-[18px] leading-[1.65] text-[#a3a39e] max-w-2xl">
                  {service.fullDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {service.deliverables.map((d) => (
                    <div
                      key={d}
                      className="flex items-start gap-2.5 text-[14px] md:text-[15px] text-[#d6d6d1]"
                    >
                      <Check
                        size={16}
                        className="text-[#c85a32] shrink-0 mt-1"
                      />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <BookCallButton size="lg" label="Book Intro Call" />
                  <Link
                    href={`/services/${service.slug}`}
                    className="noon-pill-outline inline-flex items-center gap-2 h-12 px-6 text-[15px] font-medium"
                  >
                    View Scope <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </section>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
