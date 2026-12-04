import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = {
  title: "Privacy Policy — Noon.Co",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#141414] text-[#f4f4f1]">
      <Navbar />
      <main className="noon-container pt-32 pb-24 max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm md:text-base text-[#8c8c88] hover:text-[#f4f4f1] mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <h1 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] font-normal tracking-[-0.04em] mb-8">
          Privacy Policy
        </h1>
        <ScrollReveal>
          <div className="space-y-6 text-[16px] md:text-[19px] leading-[1.8] text-[#a3a39e]">
            <p>
              Noon.Co respects your privacy. This static frontend showcase collects
              zero server-side personal data, sets no third-party tracking cookies,
              and stores form interactions locally in memory only.
            </p>
            <p>
              When deployed with a live inquiry endpoint, contact details provided
              via our consultation forms are used solely to schedule intro calls
              and respond to direct advisory requests.
            </p>
            <p>
              For questions regarding privacy or client confidentiality, contact{" "}
              <span className="text-[#c85a32]">hello@noon.co</span>.
            </p>
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
