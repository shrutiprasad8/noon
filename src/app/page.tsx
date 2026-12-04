import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ClientLogoStrip } from "@/components/ClientLogoStrip";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { CasesSection } from "@/components/CasesSection";
import { TestimonialsStatsSection } from "@/components/TestimonialsStatsSection";
import { FounderSpotlightSection } from "@/components/FounderSpotlightSection";
import { TeamSection } from "@/components/TeamSection";
import { ProcessSection } from "@/components/ProcessSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#141414] text-[#f4f4f1]">
      <Navbar />
      <main>
        <HeroSection />
        <ClientLogoStrip />
        <AboutSection />
        <ServicesSection />
        <CasesSection />
        <TestimonialsStatsSection />
        <FounderSpotlightSection />
        <TeamSection />
        <ProcessSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
