import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { BookCallButton } from "@/components/BookCallButton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SERVICES } from "@/data/site";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="min-h-screen bg-[#141414] text-[#f4f4f1]">
      <Navbar />
      <main className="pt-28 md:pt-36">
        <div className="noon-container pb-20 border-b border-white/12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[14px] md:text-[15px] text-[#8c8c88] hover:text-[#f4f4f1] mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> All Services
          </Link>

          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="aspect-square rounded-t-[28px] overflow-hidden border border-white/12">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-[14px] md:text-[15px] text-[#8c8c88]">
                <span className="font-mono text-[#c85a32]">
                  {service.number}
                </span>
                <span>·</span>
                <span>{service.cadence}</span>
                <span>·</span>
                <span>{service.duration}</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] font-normal tracking-[-0.04em] text-[#f4f4f1]">
                {service.title}
              </h1>

              <p className="text-[17px] md:text-[20px] leading-[1.65] text-[#b4b4ae]">
                {service.fullDescription}
              </p>

              <div className="rounded-2xl border border-white/12 bg-[#181816] p-7 space-y-4">
                <p className="text-[14px] font-mono uppercase tracking-[0.12em] text-[#8c8c88]">
                  What You Get
                </p>
                <ul className="space-y-3.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[16px] md:text-[18px] text-[#e6e6e1]"
                    >
                      <Check
                        size={18}
                        className="text-[#c85a32] shrink-0 mt-1"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <p className="text-[14px] font-mono uppercase tracking-[0.12em] text-[#8c8c88]">
                  Ideal For
                </p>
                <ul className="space-y-2 text-[16px] md:text-[18px] text-[#a3a39e]">
                  {service.idealFor.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-5">
                <BookCallButton size="lg" label="Book This Engagement" />
                <span className="text-[16px] md:text-[18px] text-[#b4b4ae]">
                  {service.investment}
                </span>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </div>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
