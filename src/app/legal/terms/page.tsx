import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = {
  title: "Terms & Conditions — Noon.Co",
};

export default function TermsPage() {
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
          Terms &amp; Conditions
        </h1>
        <ScrollReveal>
          <div className="space-y-6 text-[16px] md:text-[19px] leading-[1.8] text-[#a3a39e]">
            <p>
              All advisory engagements, strategic clarity sessions, and systems
              sprints conducted by Noon.Co are governed by a mutually signed
              Statement of Work detailing deliverables, timelines, and fees.
            </p>
            <p>
              Materials and frameworks shared during advisory sessions remain
              confidential to the client organization. Case metrics presented on
              this site reflect representative client outcomes.
            </p>
            <p>
              Questions? Reach us directly at{" "}
              <span className="text-[#c85a32]">hello@noon.co</span>.
            </p>
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
