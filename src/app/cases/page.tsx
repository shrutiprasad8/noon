import { Navbar } from "@/components/Navbar";
import { CasesArchiveClient } from "@/components/CasesArchiveClient";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = {
  title: "Cases — Noon.Co",
  description:
    "Verified growth, operational, and fundraising outcomes across Seed to Series B teams.",
};

export default function CasesPage() {
  return (
    <div className="min-h-screen bg-[#141414] text-[#f4f4f1]">
      <Navbar />
      <main className="pt-28 md:pt-36">
        <section className="noon-container pb-16 md:pb-20">
          <p className="text-[14px] font-mono uppercase tracking-[0.12em] text-[#c85a32] mb-4">
            Selected Work
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <h1 className="lg:col-span-7 text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] font-normal tracking-[-0.04em] leading-[1.01]">
              <span className="text-[#f4f4f1]">Outcomes first. </span>
              <span className="text-[#7c7c78]">No vanity metrics.</span>
            </h1>
            <p className="lg:col-span-5 text-[17px] md:text-[20px] leading-[1.6] text-[#a3a39e]">
              Explore how we partner with founders to cut burn, overhaul
              pricing, launch new markets, and close institutional rounds.
            </p>
          </div>

          <ScrollReveal>
            <CasesArchiveClient />
          </ScrollReveal>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
