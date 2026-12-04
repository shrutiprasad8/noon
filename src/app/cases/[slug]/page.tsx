import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { BookCallButton } from "@/components/BookCallButton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CASE_STUDIES } from "@/data/site";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = CASE_STUDIES.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <div className="min-h-screen bg-[#141414] text-[#f4f4f1]">
      <Navbar />
      <main className="pt-28 md:pt-36">
        <article className="noon-container pb-20 border-b border-white/12">
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 text-[14px] md:text-[15px] text-[#8c8c88] hover:text-[#f4f4f1] mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> All Cases
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-[14px] md:text-[15px] text-[#8c8c88] mb-5">
            <span className="text-[#c85a32]">{item.client}</span>
            <span>·</span>
            <span>{item.category}</span>
            <span>·</span>
            <span>{item.sector}</span>
            <span>·</span>
            <span className="font-mono">{item.year}</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] font-normal tracking-[-0.04em] leading-[1.01] max-w-5xl">
            {item.title}
          </h1>

          <p className="mt-6 text-[18px] md:text-[20px] leading-[1.6] text-[#a3a39e] max-w-3xl">
            {item.summary}
          </p>

          {/* Outcomes strip */}
          <ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 my-14 py-9 border-y border-white/12">
              {item.outcomes.map((o) => (
                <div key={o.label}>
                  <p className="text-4xl md:text-5xl font-normal tracking-[-0.03em] text-[#f4f4f1]">
                    {o.value}
                  </p>
                  <p className="text-[14px] md:text-[15px] text-[#8c8c88] mt-2">
                    {o.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[14px] font-mono uppercase tracking-[0.12em] text-[#7c7c78]">
                The Challenge
              </p>
              <p className="text-[16px] md:text-[19px] leading-[1.7] text-[#d6d6d1]">
                {item.challenge}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-[14px] font-mono uppercase tracking-[0.12em] text-[#7c7c78]">
                How We Solved It
              </p>
              <ul className="space-y-4">
                {item.approach.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-[16px] md:text-[19px] leading-[1.65] text-[#a3a39e]"
                  >
                    <Check
                      size={18}
                      className="text-[#c85a32] shrink-0 mt-1.5"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6">
                <BookCallButton size="lg" label="Discuss a Similar Challenge" />
              </div>
            </div>
          </div>
          </ScrollReveal>
        </article>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
